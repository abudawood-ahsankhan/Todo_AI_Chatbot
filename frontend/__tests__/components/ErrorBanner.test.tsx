import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ErrorBanner from '../../components/ErrorBanner';

describe('ErrorBanner', () => {
  const mockOnDismiss = jest.fn();

  beforeEach(() => {
    mockOnDismiss.mockClear();
  });

  it('does not render when not visible', () => {
    render(<ErrorBanner message="Test error" isVisible={false} onDismiss={mockOnDismiss} />);

    expect(screen.queryByText('Test error')).not.toBeInTheDocument();
  });

  it('renders error message when visible', () => {
    render(<ErrorBanner message="Test error" isVisible={true} onDismiss={mockOnDismiss} />);

    expect(screen.getByText('Test error')).toBeInTheDocument();
  });

  it('calls onDismiss when close button is clicked', () => {
    render(<ErrorBanner message="Test error" isVisible={true} onDismiss={mockOnDismiss} />);

    const closeButton = screen.getByLabelText('Dismiss error');
    fireEvent.click(closeButton);

    expect(mockOnDismiss).toHaveBeenCalledTimes(1);
  });

  it('automatically dismisses after 5 seconds', async () => {
    jest.useFakeTimers();

    render(<ErrorBanner message="Test error" isVisible={true} onDismiss={mockOnDismiss} />);

    // Advance timers by 5 seconds
    jest.advanceTimersByTime(5000);

    await waitFor(() => {
      expect(mockOnDismiss).toHaveBeenCalledTimes(1);
    });

    jest.useRealTimers();
  });

  it('does not auto-dismiss when not visible', () => {
    jest.useFakeTimers();

    render(<ErrorBanner message="Test error" isVisible={false} onDismiss={mockOnDismiss} />);

    // Advance timers by 5 seconds
    jest.advanceTimersByTime(5000);

    expect(mockOnDismiss).not.toHaveBeenCalled();

    jest.useRealTimers();
  });
});