import { Message } from '../types/message';
import { Task } from '../types/task';

// Define the response type for the chat API
interface ChatResponse {
  conversation_id: number;
  response: string;
  tool_calls: Array<{
    type: string;
    id: string;
    params: Record<string, any>;
  }>;
}

// Define the response type for error handling
interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
}

// Helper to get the API base URL from environment
const getApiBaseUrl = (): string => {
  if (typeof window !== 'undefined') {
    // Client-side: use relative paths or NEXT_PUBLIC env var
    return process.env.NEXT_PUBLIC_API_BASE_URL || '';
  }
  // Server-side: use environment variable
  return process.env.API_BASE_URL || '';
};

/**
 * Sends a message to the backend API and returns the response
 * @param userId The user ID
 * @param message The message to send
 * @param conversationId Optional conversation ID (if null, starts a new conversation)
 * @returns Promise with the API response
 */
export const sendMessage = async (
  userId: string,
  message: string,
  conversationId: number | null = null
): Promise<ChatResponse> => {
  try {
    const requestBody: { conversation_id?: number; message: string } = {
      message
    };

    if (conversationId !== null) {
      requestBody.conversation_id = conversationId;
    }

    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/api/${userId}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Add any required authentication headers here
        // 'Authorization': `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      // Attempt to parse error response
      const errorData: ErrorResponse = await response.json().catch(() => ({
        error: {
          code: `HTTP_${response.status}`,
          message: response.statusText,
        }
      }));

      throw new Error(errorData.error.message || `HTTP error! status: ${response.status}`);
    }

    const data: ChatResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

/**
 * Process tool calls from the API response
 * @param toolCalls Array of tool calls to process
 * @param currentTasks Current tasks in the state
 * @returns Updated tasks array
 */
export const processToolCalls = (
  toolCalls: Array<{ type: string; id: string; params: Record<string, any> }>,
  currentTasks: Task[]
): Task[] => {
  let updatedTasks = [...currentTasks];

  for (const toolCall of toolCalls) {
    switch (toolCall.type) {
      case 'create_task':
        // Add a new task
        const newTask: Task = {
          id: toolCall.id,
          title: toolCall.params.title || 'Untitled task',
          status: toolCall.params.status || 'pending',
          createdAt: new Date(),
          userId: toolCall.params.userId || 'default-user', // This should come from context
        };
        updatedTasks = [...updatedTasks, newTask];
        break;

      case 'complete_task':
        // Mark a task as completed
        updatedTasks = updatedTasks.map(task =>
          task.id === toolCall.id
            ? { ...task, status: 'completed', completedAt: new Date() }
            : task
        );
        break;

      case 'delete_task':
        // Remove a task
        updatedTasks = updatedTasks.filter(task => task.id !== toolCall.id);
        break;

      case 'update_task':
        // Update a task
        updatedTasks = updatedTasks.map(task =>
          task.id === toolCall.id
            ? { ...task, ...toolCall.params }
            : task
        );
        break;

      default:
        console.warn(`Unknown tool call type: ${toolCall.type}`);
        break;
    }
  }

  return updatedTasks;
};