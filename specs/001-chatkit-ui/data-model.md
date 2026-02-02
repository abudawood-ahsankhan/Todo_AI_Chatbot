# Data Model: ChatKit UI – Todo AI Chatbot

## Entity Definitions

### Message
- **Description**: Represents a single communication in the chat between user and AI
- **Fields**:
  - id: string (unique identifier)
  - content: string (the text content of the message)
  - role: "user" | "assistant" (sender identification)
  - timestamp: Date (when the message was created)
  - status: "sending" | "sent" | "received" | "error" (message transmission state)

### Task
- **Description**: Represents a todo item with status and metadata
- **Fields**:
  - id: string (unique identifier)
  - title: string (the task description)
  - status: "pending" | "completed" (current status of the task)
  - createdAt: Date (when the task was created)
  - completedAt?: Date (timestamp when task was completed, optional)
  - userId: string (reference to the user who owns the task)

### Conversation
- **Description**: Represents a session of messages between user and AI
- **Fields**:
  - id: number (unique identifier for the conversation)
  - userId: string (reference to the user)
  - createdAt: Date (when the conversation started)
  - updatedAt: Date (last activity in the conversation)
  - title?: string (optional title generated from conversation)

## State Transitions

### Task State Transitions
- **Initial State**: pending
- **Transition**: pending → completed (when task is marked complete)
- **Trigger**: User action through chat or direct UI interaction
- **Validation**: Task must exist and be in pending state

### Message Status Transitions
- **Initial State**: sending
- **Transitions**:
  - sending → sent (when successfully sent to backend)
  - sending → error (when network/API error occurs)
  - sent → received (when response received from backend)
- **Triggers**: API communication events

## Validation Rules

### Message Validation
- Content must not be empty or only whitespace
- Role must be either "user" or "assistant"
- Timestamp must be within reasonable range (not in future, not older than allowed limit)

### Task Validation
- Title must be 1-255 characters
- Status must be one of allowed values
- Cannot transition from completed back to pending without explicit user action

### Conversation Validation
- Must have valid userId
- Cannot have future createdAt timestamp
- Title (if provided) must be 1-100 characters

## Relationships

### Message → Conversation
- Each message belongs to exactly one conversation (foreign key: conversationId)
- One conversation can have many messages
- Messages are ordered chronologically within a conversation

### Task → User
- Each task belongs to exactly one user (foreign key: userId)
- One user can have many tasks
- Tasks are filtered by userId in UI

## API Contract Requirements

### Client-Side Models
The frontend will need to maintain these data structures for UI rendering:

```typescript
interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  status: 'sending' | 'sent' | 'received' | 'error';
}

interface Task {
  id: string;
  title: string;
  status: 'pending' | 'completed';
  createdAt: Date;
  completedAt?: Date;
  userId: string;
}

interface ConversationState {
  id?: number;
  messages: Message[];
  tasks: Task[];
  loading: boolean;
  error?: string;
}
```

## UI State Management

### Temporary UI States (stored in component state)
- Current input text
- Loading indicators
- Error messages
- Active conversation ID

### Data Flow
1. User interacts with UI
2. Temporary state updates in React components
3. API call made to backend
4. Response received and processed
5. UI updated based on response
6. Temporary states cleared/reset as appropriate