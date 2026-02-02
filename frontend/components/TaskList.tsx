'use client';

import React from 'react';
import { Task } from '../types/task';

interface TaskListProps {
  tasks: Task[];
}

const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  return (
    <div className="p-4 border rounded-lg bg-gray-50">
      <h3 className="text-lg font-semibold mb-2">Tasks</h3>
      {tasks.length === 0 ? (
        <p className="text-gray-500 italic">No tasks yet. Chat with the bot to create tasks!</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`flex items-center p-2 rounded ${
                task.status === 'completed' ? 'bg-green-100 line-through' : 'bg-white'
              }`}
            >
              <span className={`mr-2 ${task.status === 'completed' ? 'text-green-600' : 'text-yellow-600'}`}>
                {task.status === 'pending' ? '⏳' : '✅'}
              </span>
              <span>{task.title}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;