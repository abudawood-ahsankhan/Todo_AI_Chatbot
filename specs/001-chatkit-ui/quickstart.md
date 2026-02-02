# Quickstart Guide: ChatKit UI – Todo AI Chatbot

## Overview
This guide will help you set up and run the ChatKit UI for the Todo AI Chatbot frontend application.

## Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager
- Access to the backend API service
- (For production) OpenAI domain key for ChatKit

## Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd frontend
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Configuration
Create a `.env.local` file in the project root:

```env
# Backend API configuration
NEXT_PUBLIC_API_BASE_URL=https://api.todo-ai-chatbot.com/v1

# OpenAI ChatKit configuration (required for production)
NEXT_PUBLIC_OPENAI_DOMAIN_KEY=your-domain-key-here

# Optional: Development settings
NEXT_PUBLIC_DEBUG_MODE=true
```

For local development, the domain key is not required.

### 4. Running the Application

#### Development Mode
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

#### Production Build
```bash
npm run build
npm run start
# or
yarn build
yarn start
```

## Project Structure
```
frontend/
├── pages/
│   └── index.tsx        # Main chat interface page
├── components/
│   ├── ChatWindow.tsx   # Displays conversation messages
│   ├── InputBox.tsx     # Text input for user messages
│   ├── TaskList.tsx     # Shows tasks with status indicators
│   └── ErrorBanner.tsx  # Displays friendly error messages
├── utils/
│   ├── api.ts           # API helper functions for backend communication
│   └── helpers.ts       # Utility functions for formatting, etc.
├── styles/
│   └── globals.css      # Global styles and responsive design
├── public/
│   └── vercel.svg       # Static assets
├── package.json         # Dependencies and scripts
└── next.config.js       # Next.js configuration
```

## Key Features

### Chat Window
- Displays messages from both user and AI assistant
- Messages are aligned differently (user: right, AI: left)
- Auto-scrolls to show new messages
- Loading indicators during API requests

### Input Box
- Text input for user messages
- Submit button and Enter key support
- Disabled during API requests to prevent duplicates
- Clear feedback when sending messages

### Task List
- Shows tasks with status indicators (⏳ for pending, ✅ for completed)
- Updates dynamically when MCP tool calls are processed
- Visual feedback for task state changes

### Error Handling
- Friendly error banners for API/network issues
- Automatic dismissal after 5 seconds
- Non-technical error messages for users

## API Integration

The frontend communicates with the backend via the `/api/{user_id}/chat` endpoint:
- Sends user messages and conversation context
- Receives AI responses and MCP tool calls
- Maintains conversation state through conversation_id

## Testing

### Running Tests
```bash
# Run all tests
npm test
# or
yarn test

# Run unit tests only
npm run test:unit
# or
yarn run test:unit

# Run end-to-end tests
npm run test:e2e
# or
yarn run test:e2e
```

### Test Structure
- Component tests in `__tests__/components/`
- Utility function tests in `__tests__/utils/`
- End-to-end tests in `__tests__/e2e/`

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Other Platforms
The application can be deployed to any platform that supports Next.js applications:
- Netlify
- AWS Amplify
- Google Cloud Run
- Custom server

### Production Setup
1. Add your domain to OpenAI's domain allowlist
2. Set the `NEXT_PUBLIC_OPENAI_DOMAIN_KEY` environment variable
3. Ensure SSL/HTTPS is configured
4. Set up custom domain if needed

## Troubleshooting

### Common Issues
- **API Connection Errors**: Check backend URL and authentication
- **ChatKit Domain Issues**: Verify domain key is set for production
- **State Persistence**: Remember the UI is stateless per design - refresh will clear chat history

### Debugging
Enable debug mode by setting `NEXT_PUBLIC_DEBUG_MODE=true` to see additional console logs.

## Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make your changes
3. Add tests if applicable
4. Run tests: `npm test`
5. Commit and push: `git commit -m "feat: add my feature" && git push origin feature/my-feature`
6. Create a pull request

## Support
For issues or questions, contact the development team or refer to the project documentation.