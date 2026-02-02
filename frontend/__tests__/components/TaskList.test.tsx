import React from 'react';
import { render, screen } from '@testing-library/react';
import TaskList from '../../components/TaskList';
import { Task } from '../../types/task';

describe('TaskList', () => {
  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Complete project',
      status: 'pending',
      createdAt: new Date(),
      userId: 'user-123',
    },
    {
      id: '2',
      title: 'Review code',
      status: 'completed',
      createdAt: new Date(),
      completedAt: new Date(),
      userId: 'user-123',
    },
  ];

  it('renders tasks with correct status indicators', () => {
    render(<TaskList tasks={mockTasks} />);

    // Check that both tasks are rendered
    expect(screen.getByText('Complete project')).toBeInTheDocument();
    expect(screen.getByText('Review code')).toBeInTheDocument();

    // Check pending task has pending indicator
    const pendingTask = screen.getByText('Complete project').closest('li');
    expect(pendingTask).toContainHTML('⏳');

    // Check completed task has completed indicator
    const completedTask = screen.getByText('Review code').closest('li');
    expect(completedTask).toContainHTML('✅');
  });

  it('applies correct styling for completed tasks', () => {
    render(<TaskList tasks={mockTasks} />);

    const completedTask = screen.getByText('Review code');
    expect(completedTask).toHaveClass('line-through');
  });

  it('displays message when no tasks exist', () => {
    render(<TaskList tasks={[]} />);

    expect(screen.getByText('No tasks yet. Chat with the bot to create tasks!')).toBeInTheDocument();
  });

  it('displays all tasks when tasks exist', () => {
    render(<TaskList tasks={mockTasks} />);

    expect(screen.getByText('Complete project')).toBeInTheDocument();
    expect(screen.getByText('Review code')).toBeInTheDocument();
    expect(screen.queryByText('No tasks yet')).not.toBeInTheDocument();
  });
});