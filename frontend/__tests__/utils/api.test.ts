import { sendMessage, processToolCalls } from '../../utils/api';
import { Task } from '../../types/task';

// Mock fetch for testing
global.fetch = jest.fn();

describe('API Utilities', () => {
  beforeEach(() => {
    (global.fetch as jest.MockedFunction<typeof fetch>).mockClear();
  });

  describe('sendMessage', () => {
    it('should send a message to the backend API', async () => {
      const mockResponse = {
        conversation_id: 123,
        response: 'Hello from AI',
        tool_calls: [],
      };

      (global.fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await sendMessage('user-123', 'Hello', null);

      expect(fetch).toHaveBeenCalledWith('/api/user-123/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: 'Hello' }),
      });
      expect(result).toEqual(mockResponse);
    });

    it('should handle errors from the backend', async () => {
      (global.fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
        json: async () => ({
          error: {
            code: 'INTERNAL_ERROR',
            message: 'Something went wrong',
          },
        }),
      } as Response);

      await expect(sendMessage('user-123', 'Hello', null)).rejects.toThrow('Something went wrong');
    });
  });

  describe('processToolCalls', () => {
    it('should create a new task when tool call is create_task', () => {
      const currentTasks: Task[] = [];
      const toolCalls = [
        {
          type: 'create_task',
          id: 'task-1',
          params: {
            title: 'New task',
            status: 'pending',
            userId: 'user-123',
          },
        },
      ];

      const result = processToolCalls(toolCalls, currentTasks);

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        id: 'task-1',
        title: 'New task',
        status: 'pending',
        userId: 'user-123',
        createdAt: expect.any(Date),
      });
    });

    it('should complete a task when tool call is complete_task', () => {
      const currentTasks: Task[] = [
        {
          id: 'task-1',
          title: 'Existing task',
          status: 'pending',
          createdAt: new Date(),
          userId: 'user-123',
        },
      ];
      const toolCalls = [
        {
          type: 'complete_task',
          id: 'task-1',
          params: {},
        },
      ];

      const result = processToolCalls(toolCalls, currentTasks);

      expect(result).toHaveLength(1);
      expect(result[0].status).toBe('completed');
      expect(result[0].completedAt).toBeDefined();
    });

    it('should delete a task when tool call is delete_task', () => {
      const currentTasks: Task[] = [
        {
          id: 'task-1',
          title: 'Task to delete',
          status: 'pending',
          createdAt: new Date(),
          userId: 'user-123',
        },
        {
          id: 'task-2',
          title: 'Keep this task',
          status: 'pending',
          createdAt: new Date(),
          userId: 'user-123',
        },
      ];
      const toolCalls = [
        {
          type: 'delete_task',
          id: 'task-1',
          params: {},
        },
      ];

      const result = processToolCalls(toolCalls, currentTasks);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('task-2');
    });

    it('should update a task when tool call is update_task', () => {
      const currentTasks: Task[] = [
        {
          id: 'task-1',
          title: 'Old title',
          status: 'pending',
          createdAt: new Date(),
          userId: 'user-123',
        },
      ];
      const toolCalls = [
        {
          type: 'update_task',
          id: 'task-1',
          params: {
            title: 'New title',
          },
        },
      ];

      const result = processToolCalls(toolCalls, currentTasks);

      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('New title');
    });
  });
});