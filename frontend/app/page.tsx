'use client';

import React, { useState, useEffect } from 'react';
import ChatWindow from '../components/ChatWindow';
import InputBox from '../components/InputBox';
import TaskList from '../components/TaskList';
import ErrorBanner from '../components/ErrorBanner';
import { Message } from '../types/message';
import { Task } from '../types/task';
import { sendMessage, processToolCalls } from '../utils/api';

export default function Home() {
  // State for messages, tasks, and UI states
  const [messages, setMessages] = useState<Message[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<number | null>(null);

  // Dismiss error after user action
  const dismissError = () => {
    setError(null);
  };

  // Handle sending a message
  const handleSendMessage = async (messageText: string) => {
    if (loading) return;

    // Create a new user message
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      content: messageText,
      role: 'user',
      timestamp: new Date(),
      status: 'sending',
    };

    // Add the user message to the state
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      // Send the message to the backend
      const response = await sendMessage(
        'user-123', // This should come from user context in a real app
        messageText,
        conversationId
      );

      // Update the user message status to 'sent'
      setMessages(prev =>
        prev.map(msg =>
          msg.id === userMessage.id ? { ...msg, status: 'sent' } : msg
        )
      );

      // Add the AI response message
      const aiMessage: Message = {
        id: `msg-${Date.now()}-ai`,
        content: response.response,
        role: 'assistant',
        timestamp: new Date(),
        status: 'received',
      };

      setMessages(prev => [...prev, aiMessage]);

      // Process any tool calls from the response
      if (response.tool_calls && response.tool_calls.length > 0) {
        const updatedTasks = processToolCalls(response.tool_calls, tasks);
        setTasks(updatedTasks);
      }

      // Update conversation ID if it was returned
      if (response.conversation_id) {
        setConversationId(response.conversation_id);
      }

      setLoading(false);
    } catch (err) {
      // Update the user message status to 'error'
      setMessages(prev =>
        prev.map(msg =>
          msg.id === userMessage.id ? { ...msg, status: 'error' } : msg
        )
      );

      // Show error message
      setError(err instanceof Error ? err.message : 'An error occurred while sending the message');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      {/* Error Banner */}
      {error && (
        <ErrorBanner
          message={error}
          isVisible={!!error}
          onDismiss={dismissError}
        />
      )}

      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <header className="bg-white shadow-sm p-4">
          <h1 className="text-2xl font-bold text-gray-800">Todo AI Chatbot</h1>
          <p className="text-gray-600">Natural language todo management</p>
        </header>

        <div className="flex-1 flex flex-col md:flex-row gap-4 p-4">
          {/* Left column: Chat window and input */}
          <div className="flex-1 flex flex-col bg-white rounded-lg shadow">
            <ChatWindow messages={messages} />
            <InputBox onSendMessage={handleSendMessage} disabled={loading} />
          </div>

          {/* Right column: Task list */}
          <div className="md:w-1/3">
            <TaskList tasks={tasks} />
          </div>
        </div>
      </div>
    </div>
  );
}
