---
id: 001
title: Create Spec for ChatKit UI
stage: spec
date: 2026-02-02
surface: agent
model: claude-sonnet-4-5-20250929
feature: chatkit-ui
branch: 001-chatkit-ui
user: user
command: /sp.specify
labels: [frontend, chatkit, todo, ui, specification]
links:
  spec: specs/001-chatkit-ui/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/001-chatkit-ui/spec.md
 - specs/001-chatkit-ui/checklists/requirements.md
tests:
---
## Prompt

Specify: Frontend (ChatKit UI) – Todo AI Chatbot
1. Overview

Objective: Build a user-friendly, natural-language Todo Chatbot interface using OpenAI ChatKit that communicates with the backend via API.

Responsibilities of frontend:

Collect user messages.

Display AI responses.

Show task-related information.

Integrate with stateless backend.

Pass proper user_id and conversation ID.

Handle errors gracefully.

Work in hosted deployment (Vercel, GitHub Pages, or custom domain).

2. Frontend Architecture
User (Browser / Mobile)
      │
      ▼
ChatKit UI (React / Next.js)
      │  POST /api/{user_id}/chat
      ▼
Backend (FastAPI + OpenAI Agents)
      │
      ▼
Database (Neon PostgreSQL)


Key principles:

Stateless UI: All session/conversation state comes from backend responses.

Friendly, responsive interface.

Task display updated dynamically after MCP tool calls.

Error messages are clear and non-technical.

3. Components
3.1 ChatWindow

Displays conversation messages.

Shows messages from both:

User (right-aligned)

AI Assistant (left-aligned)

Scrolls automatically on new messages.

3.2 InputBox

Text input for user message.

Submit button / Enter key triggers message send.

Disabled during pending API request.

3.3 TaskList (optional UI component)

Displays tasks retrieved from backend.

Status icons:

Pending → ⏳

Completed → ✅

Allows selection for update/delete actions (if implemented).

3.4 ErrorBanner

Shows API errors (e.g., network issues or backend errors).

Disappears automatically after 5 seconds or on next action.

4. API Integration
4.1 Endpoint

POST /api/{user_id}/chat

Sends message to backend and receives AI response + tool calls.

4.2 Request Body
Field    Type    Required    Description
conversation_id    integer    No    Existing conversation ID (creates new if omitted)
message    string    Yes    User's natural language message
4.3 Response Body
Field    Type    Description
conversation_id    integer    For storing session context in frontend
response    string    AI assistant response text
tool_calls    array    Array of MCP tool calls invoked
4.4 Behavior Rules

After sending a message:

Disable input box.

Show loading indicator.

Await backend response.

Render AI response in chat window.

Re-enable input box.

Update TaskList UI if MCP tool call affects tasks.

Scroll chat window to bottom after each new message.

Handle errors:

Show ErrorBanner

Do not crash UI

5. Deployment Requirements
5.1 Domain Allowlist

For hosted ChatKit (required for production):

Deploy frontend to production URL:

Vercel: https://your-app.vercel.app

GitHub Pages: https://username.github.io/repo-name

Custom domain: https://yourdomain.com

Add domain to OpenAI domain allowlist:
OpenAI Domain Allowlist

Copy domain key to environment variable:

NEXT_PUBLIC_OPENAI_DOMAIN_KEY=your-domain-key-here

5.2 Local Development

localhost works without domain key.

Recommended to use Next.js dev server.

6. UX / Design Guidelines

Minimalist design – focus on chat interaction.

Friendly assistant tone.

Dynamic task feedback:

Task added → confirmation message + TaskList updated

Task completed → confirmation message + strike-through task

Task deleted → confirmation + remove from list

Task updated → confirmation + update task title

Responsive design: works on desktop and mobile.

7. State Management Rules

Frontend holds only temporary UI state:

Current input value

Loading indicator

Conversation_id

No message history persistence in memory.

Full conversation state must be fetched from backend per request.

8. Error Handling Rules

Backend unavailable → show friendly error message.

Invalid response from backend → show "Something went wrong, try again."

Network errors → retry optional, but never block UI.

9. Recommended Folder Structure
/frontend
  ├─ /components
  │    ├─ ChatWindow.tsx
  │    ├─ InputBox.tsx
  │    ├─ TaskList.tsx
  │    └─ ErrorBanner.tsx
  ├─ /pages
  │    ├─ index.tsx
  └─ /utils
       ├─ api.ts
       └─ helpers.ts

10. Testing Guidelines

Test sending/receiving messages.

Test task creation, completion, deletion, update.

Test stateless behavior by refreshing page → conversation reloads from backend.

Test error scenarios: invalid conversation_id, network error.

## Response snapshot

Created the feature specification for the ChatKit UI – Todo AI Chatbot. The specification includes three user stories with priorities:
1. Send and Receive Messages (P1) - Core functionality
2. View and Manage Tasks (P2) - Visual task management
3. Handle Errors Gracefully (P3) - Robust error handling

The spec defines 10 functional requirements, identifies key entities (Message, Task, Conversation), and sets 5 measurable success criteria. A quality checklist was also created to validate the specification completeness.

## Outcome

- ✅ Impact: Created comprehensive spec for ChatKit UI frontend with user stories, requirements, and success criteria
- 🧪 Tests: No tests required for spec creation
- 📁 Files: Created specs/001-chatkit-ui/spec.md and specs/001-chatkit-ui/checklists/requirements.md
- 🔁 Next prompts: Ready for /sp.plan to create implementation plan
- 🧠 Reflection: Specification follows SDD principles with clear user value focus and measurable outcomes

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A