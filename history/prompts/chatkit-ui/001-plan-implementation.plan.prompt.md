---
id: 001
title: Plan ChatKit UI Implementation
stage: plan
date: 2026-02-02
surface: agent
model: claude-sonnet-4-5-20250929
feature: chatkit-ui
branch: 001-chatkit-ui
user: user
command: /sp.plan
labels: [frontend, chatkit, todo, planning, architecture]
links:
  spec: specs/001-chatkit-ui/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/001-chatkit-ui/plan.md
 - specs/001-chatkit-ui/research.md
 - specs/001-chatkit-ui/data-model.md
 - specs/001-chatkit-ui/contracts/api-contract.md
 - specs/001-chatkit-ui/quickstart.md
 - CLAUDE.md
tests:
---
## Prompt

sp.plan – Frontend (ChatKit UI) Todo AI Chatbot
1. Objective

Implement a stateless, natural-language Todo Chatbot UI using OpenAI ChatKit that communicates with the backend API, displays messages, and manages task-related updates.

2. Components & Tasks
Component    Task    Description    Priority    Status
ChatWindow    Render chat messages    Display user and assistant messages with proper alignment and scroll    High    Pending
InputBox    Capture input    Text input with Enter/Submit, disable while waiting for response    High    Pending
TaskList    Dynamic task display    Show task list, update after MCP tool calls (add, update, complete, delete)    Medium    Pending
ErrorBanner    Error handling    Show friendly errors on network/API fail/chat    Send user message → receive AI response + tool calls    High    Pending
State Management    Conversation state    Store conversation_id, temporary input, loading state (no chat history in memory)    High    Pending
UX Design    Friendly assistant    Dynamic confirmations, visual feedback for task actions    Medium    Pending
Domain Setup    Hosted ChatKit    Configure domain allowlist & environment variable    High    Pending
Responsiveness    Mobile & desktop    Ensure proper layout on small & large screens    Medium    Pending
Testing    End-to-end    Message send/receive, task CRUD, stateless refresh    High    Pending
3. Implementation Steps

Setup Project

Initialize Next.js / React project.

Install OpenAI ChatKit SDK.

Setup environment variable: NEXT_PUBLIC_OPENAI_DOMAIN_KEY.

Build Core UI

ChatWindow → render conversation messages.

InputBox → capture user message and trigger send.

ErrorBanner → placeholder for errors.

TaskList → optional component for showing tasks.

API Integration

Create /utils/api.ts helper to POST messages to /api/{user_id}/chat.

Parse response and tool_calls.

Update ChatWindow and TaskList accordingly.

State Management

Store temporary input state.

Track conversation_id per session.

No chat history stored in memory — always rely on backend responses.

Task Updates

Detect MCP tool calls from response JSON.

Update TaskList dynamically:

Add task → append

Complete task → strike-through

Delete task → remove

Update task → modify title

UX Enhancements

Loading spinner while waiting for backend.

Auto-scroll ChatWindow on new messages.

Friendly assistant tone in confirmations.

Testing

Unit test components individually.

End-to-end test API integration and tool handling.

Refresh page → conversation reloads from backend (stateless compliance).

Error scenarios: invalid conversation_id, network failure.

Deployment

Deploy frontend (Vercel/GitHub Pages/Custom domain).

Add domain to OpenAI allowlist.

Set NEXT_PUBLIC_OPENAI_DOMAIN_KEY.

Verify hosted ChatKit works.

4. Priority & Timeline
Week    Tasks
Day 1    Project setup + ChatWindow + InputBox
Day 2    API Integration + State Management + TaskList
Day 3    UX enhancements + Error handling + Responsiveness
Day 4    Testing + Debugging + Domain configuration + Deployment
5. Success Criteria

Chat messages display correctly.

User input sent → AI response received.

MCP tool actions reflected in TaskList UI.

Stateless behavior confirmed (page refresh works).

Error handling shows friendly messages.

ChatKit domain key properly configured for hosted deployment.ure    Medium    Pending
API Integration    POST /api/{user_id}

## Response snapshot

Completed the implementation plan for the ChatKit UI – Todo AI Chatbot. Created the following artifacts:

1. Implementation plan (plan.md) with technical context, constitution check, and project structure
2. Research document (research.md) with technology decisions and architecture considerations
3. Data model (data-model.md) defining Message, Task, and Conversation entities
4. API contract (contracts/api-contract.md) specifying the communication interface
5. Quickstart guide (quickstart.md) for setup and deployment
6. Updated agent context in CLAUDE.md

All constitutional requirements verified as compliant, especially the statelessness principle and tool-first interaction pattern.

## Outcome

- ✅ Impact: Comprehensive architecture plan created with all required artifacts
- 🧪 Tests: N/A (planning phase)
- 📁 Files: Created 6 files across spec, research, data model, contracts, and quickstart
- 🔁 Next prompts: Ready for /sp.tasks to generate implementation tasks
- 🧠 Reflection: Plan addresses all constitutional requirements while enabling the required functionality

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A