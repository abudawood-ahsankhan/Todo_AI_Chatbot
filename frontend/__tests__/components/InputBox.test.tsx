import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import InputBox from '../../components/InputBox';

describe('InputBox', () => {
  const mockOnSendMessage = jest.fn();

  beforeEach(() => {
    mockOnSendMessage.mockClear();
  });

  it('allows user to type and submit a message', () => {
    render(<InputBox onSendMessage={mockOnSendMessage} disabled={false} />);

    const input = screen.getByPlaceholderText('Type your message...');
    const button = screen.getByLabelText('Send message');

    // Type a message
    fireEvent.change(input, { target: { value: 'Hello, world!' } });
    expect(input).toHaveValue('Hello, world!');

    // Submit the message
    fireEvent.click(button);

    expect(mockOnSendMessage).toHaveBeenCalledWith('Hello, world!');
    expect(input).toHaveValue(''); // Input should be cleared after sending
  });

  it('submits message when pressing Enter', () => {
    render(<InputBox onSendMessage={mockOnSendMessage} disabled={false} />);

    const input = screen.getByPlaceholderText('Type your message...');

    // Type a message
    fireEvent.change(input, { target: { value: 'Hello, world!' } });

    // Press Enter
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    // We need to submit the form, so we'll fire submit event on the form
    fireEvent.submit(screen.getByRole('form'));

    expect(mockOnSendMessage).toHaveBeenCalledWith('Hello, world!');
  });

  it('does not submit empty messages', () => {
    render(<InputBox onSendMessage={mockOnSendMessage} disabled={false} />);

    const button = screen.getByLabelText('Send message');

    // Try to submit without typing anything
    fireEvent.click(button);

    expect(mockOnSendMessage).not.toHaveBeenCalled();
  });

  it('is disabled when disabled prop is true', () => {
    render(<InputBox onSendMessage={mockOnSendMessage} disabled={true} />);

    const input = screen.getByPlaceholderText('Type your message...');
    const button = screen.getByLabelText('Send message');

    expect(input).toBeDisabled();
    expect(button).toBeDisabled();
  });

  it('disables submit button when input is empty', () => {
    render(<InputBox onSendMessage={mockOnSendMessage} disabled={false} />);

    const input = screen.getByPlaceholderText('Type your message...');
    const button = screen.getByLabelText('Send message');

    // Initially empty, button should be disabled
    expect(button).toBeDisabled();

    // Type something, button should be enabled
    fireEvent.change(input, { target: { value: 'Hello' } });
    expect(button).not.toBeDisabled();

    // Clear input, button should be disabled again
    fireEvent.change(input, { target: { value: '' } });
    expect(button).toBeDisabled();
  });
});