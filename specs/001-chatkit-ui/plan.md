# Implementation Plan: ChatKit UI – Todo AI Chatbot

**Branch**: `001-chatkit-ui` | **Date**: 2026-02-02 | **Spec**: [link](./spec.md)
**Input**: Feature specification from `/specs/001-chatkit-ui/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementation of a stateless, natural-language Todo Chatbot UI using OpenAI ChatKit that communicates with the backend API. The UI will display messages, manage task-related updates, and follow stateless architecture principles. The frontend will be built with React/Next.js and integrate with the backend via API endpoints to handle conversation persistence and task management through MCP tool calls.

## Technical Context

**Language/Version**: TypeScript/JavaScript with React 18, Next.js 14
**Primary Dependencies**: OpenAI ChatKit, React, Next.js, axios/fetch for API calls
**Storage**: Browser localStorage for temporary UI state only, backend database for persistent data
**Testing**: Jest for unit tests, React Testing Library for component tests, Playwright for end-to-end tests
**Target Platform**: Web browsers (Chrome, Firefox, Safari, Edge) supporting modern JavaScript
**Project Type**: Web application (frontend) communicating with backend API
**Performance Goals**: Page load under 2 seconds, API response time under 3 seconds, smooth UI interactions
**Constraints**: Must comply with statelessness principle (no chat history in memory), responsive design for mobile/desktop, secure API communication

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Compliance Verification

1. **Statelessness (Non-Negotiable)**: ✅ COMPLIANT
   - Frontend will hold only temporary UI state (input value, loading indicator, conversation_id)
   - No message history persistence in memory
   - Full conversation state fetched from backend per request

2. **Tool-First AI Interaction**: ✅ COMPLIANT
   - Frontend communicates with backend via API endpoints
   - MCP tool calls handled through defined API contracts
   - No direct database access from frontend

3. **Test-First (NON-NEGOTIABLE)**: ✅ COMPLIANT
   - Unit tests for components and utility functions
   - Integration tests for API communication
   - End-to-end tests for user flows

4. **Integration Testing**: ✅ COMPLIANT
   - API contract tests for communication with backend
   - Integration tests for MCP tool call handling
   - End-to-end tests for complete user journeys

5. **Observability and Versioning**: ✅ COMPLIANT
   - Proper error logging and monitoring
   - Semantic versioning for frontend releases

6. **Simplicity**: ✅ COMPLIANT
   - Minimal UI with focus on core chat functionality
   - Component-based architecture for maintainability
   - YAGNI principle applied to avoid over-engineering

### Gate Status: PASSED - Proceed to Phase 0 Research

## Project Structure

### Documentation (this feature)

```text
specs/001-chatkit-ui/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (frontend implementation)

```text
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

### Testing Structure

```text
frontend/
├── __tests__/
│   ├── components/
│   │   ├── ChatWindow.test.tsx
│   │   ├── InputBox.test.tsx
│   │   ├── TaskList.test.tsx
│   │   └── ErrorBanner.test.tsx
│   ├── utils/
│   │   ├── api.test.ts
│   │   └── helpers.test.ts
│   └── e2e/
│       └── chat-flow.spec.ts  # End-to-end tests with Playwright
```

**Structure Decision**: Web application frontend with React/Next.js architecture following the requirements in the spec. Components are separated for maintainability and testability. API utilities handle communication with backend services.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | N/A | All constitutional requirements met |

## Post-Design Constitution Check

After completing Phase 1 design, re-evaluating compliance:

1. **Statelessness (Non-Negotiable)**: ✅ STILL COMPLIANT
   - Data model confirms only temporary UI state stored locally
   - Conversation state maintained by backend
   - No persistent chat history in browser

2. **Tool-First AI Interaction**: ✅ STILL COMPLIANT
   - API contract specifies communication through backend endpoints
   - MCP tool calls handled via defined contracts
   - No direct data access from frontend

3. **Test-First (NON-NEGOTIABLE)**: ✅ STILL COMPLIANT
   - Testing strategy defined in quickstart guide
   - Unit, integration, and E2E tests planned

4. **Integration Testing**: ✅ STILL COMPLIANT
   - API contract tests specified
   - Integration points clearly defined

5. **Observability and Versioning**: ✅ STILL COMPLIANT
   - Debugging capabilities included in quickstart
   - Semantic versioning approach maintained

6. **Simplicity**: ✅ STILL COMPLIANT
   - Minimal data models and API contracts
   - Component-based architecture maintains simplicity

### Final Gate Status: PASSED - Ready for Task Generation
