import { NextRequest } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params; // Await the params promise
    const { message, conversation_id } = await request.json();

    // Define types for our response
    type ToolCall = {
      type: string;
      id: string;
      params: Record<string, any>;
    };

    // Mock response based on the user's message
    let responseMessage = "I'm your AI assistant. How can I help you?";
    let toolCalls: ToolCall[] = [];

    // Simple rule-based responses for demo purposes
    if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi')) {
      responseMessage = `Hello ${userId}! How can I assist you with your tasks today?`;
    } else if (message.toLowerCase().includes('create') && message.toLowerCase().includes('task')) {
      // Extract task title from message
      const taskMatch = message.match(/create.*?task.*?(?:to|for)?\s+(.+)/i);
      const taskTitle = taskMatch ? taskMatch[1] : 'a new task';

      responseMessage = `I've created a task to "${taskTitle}" for you, ${userId}.`;

      toolCalls = [{
        type: 'create_task',
        id: `task-${Date.now()}`,
        params: {
          title: taskTitle,
          status: 'pending',
          userId: userId
        }
      }];
    } else if (message.toLowerCase().includes('complete') && message.toLowerCase().includes('task')) {
      // Extract task ID or title to complete
      const taskMatch = message.match(/complete.*?task.*?(?:id\s+|#)?(\w+)/i);
      const taskId = taskMatch ? taskMatch[1] : 'some-task-id';

      responseMessage = `I've marked the task as completed, ${userId}.`;

      toolCalls = [{
        type: 'complete_task',
        id: taskId,
        params: {
          userId: userId
        }
      }];
    } else if (message.toLowerCase().includes('list') || message.toLowerCase().includes('show') || message.toLowerCase().includes('view')) {
      responseMessage = `Here are your tasks, ${userId}. You currently have 2 tasks: 'Buy groceries' (pending) and 'Finish report' (completed).`;
    } else {
      responseMessage = `I received your message: "${message}", ${userId}. How else can I assist you?`;
    }

    // Mock response with conversation ID
    const response = {
      conversation_id: conversation_id || Math.floor(Math.random() * 10000),
      response: responseMessage,
      tool_calls: toolCalls
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error processing chat request:', error);

    return new Response(
      JSON.stringify({
        error: {
          code: 'PROCESSING_ERROR',
          message: 'Failed to process your request',
        },
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}