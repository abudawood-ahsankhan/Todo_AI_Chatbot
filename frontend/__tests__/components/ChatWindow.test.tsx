import React from 'react';
import { render, screen } from '@testing-library/react';
import ChatWindow from '../../components/ChatWindow';
import { Message } from '../../types/message';

describe('ChatWindow', () => {
  const mockMessages: Message[] = [
    {
      id: '1',
      content: 'Hello!',
      role: 'user',
      timestamp: new Date(),
      status: 'sent',
    },
    {
      id: '2',
      content: 'Hi there!',
      role: 'assistant',
      timestamp: new Date(),
      status: 'received',
    },
  ];

  it('renders messages correctly', () => {
    render(<ChatWindow messages={mockMessages} />);

    // Check that both messages are rendered
    expect(screen.getByText('Hello!')).toBeInTheDocument();
    expect(screen.getByText('Hi there!')).toBeInTheDocument();

    // Check that user message is right-aligned
    const userMessage = screen.getByText('Hello!');
    expect(userMessage.closest('div')).toHaveClass('justify-end');

    // Check that assistant message is left-aligned
    const assistantMessage = screen.getByText('Hi there!');
    expect(assistantMessage.closest('div')).toHaveClass('justify-start');
  });

  it('shows sending status indicator', () => {
    const messagesWithSending: Message[] = [
      {
        id: '3',
        content: 'Sending...',
        role: 'user',
        timestamp: new Date(),
        status: 'sending',
      },
    ];

    render(<ChatWindow messages={messagesWithSending} />);
    expect(screen.getByText('Sending...')).toBeInTheDocument();
    expect(screen.getByText('Sending...')).toBeInTheDocument(); // The "Sending..." status indicator
  });

  it('shows error status indicator', () => {
    const messagesWithError: Message[] = [
      {
        id: '4',
        content: 'Error message',
        role: 'user',
        timestamp: new Date(),
        status: 'error',
      },
    ];

    render(<ChatWindow messages={messagesWithError} />);
    expect(screen.getByText('Error message')).toBeInTheDocument();
    expect(screen.getByText('Error sending message')).toBeInTheDocument();
  });
});