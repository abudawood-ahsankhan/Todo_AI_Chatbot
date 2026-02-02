# Research: ChatKit UI – Todo AI Chatbot

## Technology Decisions

### Decision: Frontend Framework Choice
- **Choice**: Next.js 14 with React 18
- **Rationale**: Next.js provides excellent SSR/SSG capabilities, built-in routing, and optimization features that are ideal for a chat application. It also has strong TypeScript support and a rich ecosystem.
- **Alternatives considered**:
  - Create React App: Simpler but lacks advanced optimizations
  - Vite + React: Faster builds but less mature ecosystem for complex apps
  - Pure React: Would require more manual configuration

### Decision: Chat UI Library
- **Choice**: OpenAI ChatKit
- **Rationale**: Specifically designed for chat applications, provides pre-built UI components, handles message rendering, typing indicators, and other chat-specific functionality. Integrates well with OpenAI's ecosystem.
- **Alternatives considered**:
  - Custom React components: More control but more development time
  - React Chat Elements: Less polished than ChatKit
  - Gifted Chat: Popular but not specifically designed for AI assistants

### Decision: State Management
- **Choice**: React useState/useReducer for UI state + browser localStorage for temporary persistence
- **Rationale**: For a stateless application that fetches data from the backend, React's built-in state management is sufficient for UI state. Only temporary UI state is kept in memory as required by the constitution.
- **Alternatives considered**:
  - Redux/Zustand: Overkill for simple UI state management
  - Context API: Possible but not needed for this application scope

### Decision: API Communication
- **Choice**: Fetch API with custom utility functions
- **Rationale**: Modern browsers have excellent Fetch API support, lightweight, no additional dependencies. Axios could be used if more advanced features are needed later.
- **Alternatives considered**:
  - Axios: More features but adds bundle size
  - SWR/React Query: Good for caching but violates stateless principle
  - GraphQL: Overkill for simple REST API interactions

### Decision: Styling Approach
- **Choice**: CSS Modules with global styles for resets and responsive design
- **Rationale**: Provides scoped styles without conflicts, supports responsive design well, and integrates cleanly with Next.js.
- **Alternatives considered**:
  - Tailwind CSS: Popular but adds complexity for simple styling needs
  - Styled-components: CSS-in-JS approach but adds bundle size
  - Emotion: Similar to styled-components

### Decision: Testing Framework
- **Choice**: Jest + React Testing Library + Playwright for E2E
- **Rationale**: Jest is the standard for JavaScript testing, React Testing Library is the preferred way to test React components, and Playwright provides reliable E2E testing.
- **Alternatives considered**:
  - Cypress: Good alternative but Playwright has better cross-browser support
  - Vitest: Faster but less mature ecosystem
  - Enzyme: Legacy library, React Testing Library is preferred

## Architecture Considerations

### Stateless UI Implementation
- The UI will store only temporary state as required by the constitution:
  - Current input value
  - Loading states
  - Conversation ID
- Full conversation history will be fetched from the backend on initial load or refresh
- No message history will persist in browser storage beyond temporary UI states

### MCP Tool Call Handling
- The frontend will listen for tool_call responses from the backend
- When tool calls are detected, the UI will update the TaskList component accordingly
- Visual feedback will be provided for different types of tool calls (add, complete, delete, update)

### Error Handling Strategy
- Network errors will be caught and displayed via the ErrorBanner component
- Invalid responses from the backend will be handled gracefully
- The UI will never crash due to backend issues
- Friendly, non-technical messages will be shown to users

## API Integration Details

### Backend Communication
- All API calls will be made to the backend at `/api/{user_id}/chat`
- Request body will include `conversation_id` (optional) and `message` (required)
- Response will include `conversation_id`, `response`, and `tool_calls`
- The frontend will handle both the AI response and any tool calls that affect the UI

### Deployment Configuration
- For production deployment, NEXT_PUBLIC_OPENAI_DOMAIN_KEY will be set
- The domain will be registered with OpenAI's domain allowlist
- Local development will work without the domain key