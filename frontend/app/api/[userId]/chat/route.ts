import { NextRequest } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const { message, conversation_id } = await request.json();

    // Mock response based on the user's message
    let responseMessage = "I'm your AI assistant. How can I help you?";
    let toolCalls = [];

    // Simple rule-based responses for demo purposes
    if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi')) {
      responseMessage = "Hello! How can I assist you with your tasks today?";
    } else if (message.toLowerCase().includes('create') && message.toLowerCase().includes('task')) {
      // Extract task title from message
      const taskMatch = message.match(/create.*?task.*?(?:to|for)?\s+(.+)/i);
      const taskTitle = taskMatch ? taskMatch[1] : 'a new task';

      responseMessage = `I've created a task to "${taskTitle}" for you.`;

      toolCalls = [{
        type: 'create_task',
        id: `task-${Date.now()}`,
        params: {
          title: taskTitle,
          status: 'pending'
        }
      }];
    } else if (message.toLowerCase().includes('complete') && message.toLowerCase().includes('task')) {
      // Extract task ID or title to complete
      const taskMatch = message.match(/complete.*?task.*?(?:id\s+|#)?(\w+)/i);
      const taskId = taskMatch ? taskMatch[1] : 'some-task-id';

      responseMessage = `I've marked the task as completed.`;

      toolCalls = [{
        type: 'complete_task',
        id: taskId,
        params: {}
      }];
    } else if (message.toLowerCase().includes('list') || message.toLowerCase().includes('show') || message.toLowerCase().includes('view')) {
      responseMessage = "Here are your tasks. You currently have 2 tasks: 'Buy groceries' (pending) and 'Finish report' (completed).";
    } else {
      responseMessage = `I received your message: "${message}". How else can I assist you?`;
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