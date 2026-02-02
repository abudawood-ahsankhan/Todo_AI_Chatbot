# Todo AI Chatbot Frontend

This is the frontend implementation for the Todo AI Chatbot using Next.js and React.

## Features

- Natural language chat interface for managing todos
- Real-time task creation and management
- Responsive design for desktop and mobile
- Error handling and user feedback
- State management following constitutional requirements

## Tech Stack

- Next.js 14 with App Router
- React 18
- TypeScript
- Tailwind CSS for styling

## Architecture

The application follows a stateless architecture where:
- Only temporary UI state is stored in memory
- Full conversation state is fetched from the backend
- No persistent chat history is stored in the browser

## Components

- `ChatWindow`: Displays conversation messages
- `InputBox`: Handles user input
- `TaskList`: Shows tasks with status indicators
- `ErrorBanner`: Displays friendly error messages

## API Integration

The frontend communicates with the backend via the `/api/{user_id}/chat` endpoint:
- Sends user messages and conversation context
- Receives AI responses and MCP tool calls
- Maintains conversation state through conversation_id

## Development

To run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

## Environment Variables

- `NEXT_PUBLIC_API_BASE_URL`: Base URL for the backend API
- `NEXT_PUBLIC_API_TOKEN`: Authentication token for API requests (if required)

## Testing

Unit tests for components and utilities can be run with:

```bash
npm test
```
