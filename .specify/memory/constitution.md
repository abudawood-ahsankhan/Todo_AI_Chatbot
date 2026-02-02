<!-- SYNC IMPACT REPORT:
Version change: N/A (initial version) → 1.0.0
List of modified principles: N/A (new constitution)
Added sections: All sections (new constitution)
Removed sections: N/A
Templates requiring updates: ⚠ pending - .specify/templates/plan-template.md, .specify/templates/spec-template.md, .specify/templates/tasks-template.md
Follow-up TODOs: None
-->

# Todo AI Chatbot (Phase III) Constitution

## Core Principles

### Statelessness (Non-Negotiable)
The backend server MUST NOT store any conversational or task state in memory. Every request must be handled independently. All persistent state MUST be stored in the database.

### Tool-First AI Interaction
The agent MUST interact with the system exclusively through MCP tools. Direct database access by the agent is prohibited. All data operations must go through defined API endpoints or MCP server interfaces.

### Test-First (NON-NEGOTIABLE)
TDD mandatory: Tests written → User approved → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced.

### Integration Testing
Focus areas requiring integration tests: New library contract tests, Contract changes, Inter-service communication, Shared schemas.

### Observability and Versioning
Text I/O ensures debuggability; Structured logging required; MAJOR.MINOR.BUILD format for versioning; All changes must be observable and traceable.

### Simplicity
Start simple, YAGNI (You Aren't Gonna Need It) principles; Complexity must be justified with clear business value.

## Scope
The following are intentionally excluded: Real-time streaming responses, In-memory caching, Background jobs, Reminder notifications, Task prioritization or deadlines (future phases).

## Constitutional Enforcement
Any implementation that: Breaks statelessness, Bypasses MCP tools, Allows direct DB access by the agent, Stores chat state in memory, Violates this constitution and is considered non-compliant.

## Governance
Amendment Policy: This constitution may only be amended when: A new project phase explicitly requires it, Changes are reflected in updated specifications, All system components are updated accordingly.

**Version**: 1.0.0 | **Ratified**: 2026-02-02 | **Last Amended**: 2026-02-02