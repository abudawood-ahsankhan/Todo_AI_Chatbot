'use client';

import React, { useEffect } from 'react';

interface ErrorBannerProps {
  message: string;
  isVisible: boolean;
  onDismiss: () => void;
}

const ErrorBanner: React.FC<ErrorBannerProps> = ({ message, isVisible, onDismiss }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onDismiss();
      }, 5000); // Auto-dismiss after 5 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible, onDismiss]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center">
        <span className="mr-2">⚠️</span>
        <span>{message}</span>
        <button
          onClick={onDismiss}
          className="ml-4 text-white hover:text-gray-200 focus:outline-none"
          aria-label="Dismiss error"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default ErrorBanner;