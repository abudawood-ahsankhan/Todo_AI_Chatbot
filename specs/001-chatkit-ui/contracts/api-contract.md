# API Contract: ChatKit UI – Todo AI Chatbot

## Overview
This document specifies the API contract between the frontend ChatKit UI and the backend Todo AI Chatbot service.

## Base URL
```
https://api.todo-ai-chatbot.com/v1
```

## Authentication
All requests must include appropriate authentication headers as determined by the backend implementation.

## Endpoints

### Send Message
**POST** `/api/{user_id}/chat`

Send a message to the AI chatbot and receive a response along with any MCP tool calls.

#### Parameters
- **Path Parameter**:
  - `user_id` (string, required): Unique identifier for the user

#### Request Body
```json
{
  "conversation_id": 123,
  "message": "User's message content"
}
```

- `conversation_id` (integer, optional): Existing conversation ID; if omitted, a new conversation is created
- `message` (string, required): The user's message content

#### Response
```json
{
  "conversation_id": 123,
  "response": "AI assistant response text",
  "tool_calls": [
    {
      "type": "create_task",
      "id": "task-id-123",
      "params": {
        "title": "Task title",
        "status": "pending"
      }
    },
    {
      "type": "complete_task",
      "id": "task-id-123",
      "params": {}
    }
  ]
}
```

- `conversation_id` (integer): The conversation ID for session tracking
- `response` (string): The AI assistant's response to the user message
- `tool_calls` (array): Array of MCP tool calls invoked by the AI

#### HTTP Status Codes
- `200`: Success - Message processed and response returned
- `400`: Bad Request - Invalid request parameters
- `401`: Unauthorized - Authentication failed
- `404`: Not Found - User ID not found
- `500`: Internal Server Error - Backend processing error

#### Example Request
```http
POST /api/user-123/chat HTTP/1.1
Content-Type: application/json
Authorization: Bearer <token>

{
  "conversation_id": 456,
  "message": "Create a task to buy groceries"
}
```

#### Example Response
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "conversation_id": 456,
  "response": "I've created a task to buy groceries for you.",
  "tool_calls": [
    {
      "type": "create_task",
      "id": "task-789",
      "params": {
        "title": "buy groceries",
        "status": "pending"
      }
    }
  ]
}
```

## MCP Tool Call Types

### create_task
Creates a new task in the user's task list.
- `id`: Generated task identifier
- `params.title`: The title of the new task
- `params.status`: Initial status (typically "pending")

### complete_task
Marks an existing task as completed.
- `id`: The identifier of the task to complete
- `params`: Additional parameters if needed

### delete_task
Removes a task from the user's task list.
- `id`: The identifier of the task to delete
- `params`: Additional parameters if needed

### update_task
Modifies an existing task's properties.
- `id`: The identifier of the task to update
- `params`: Properties to update (e.g., title, status)

## Error Responses

All error responses follow this structure:
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {}
  }
}
```

### Common Error Codes
- `INVALID_REQUEST`: Request parameters are invalid
- `AUTHENTICATION_FAILED`: Authentication token is invalid or expired
- `RESOURCE_NOT_FOUND`: Referenced resource does not exist
- `RATE_LIMIT_EXCEEDED`: Too many requests in a given time period
- `BACKEND_UNAVAILABLE`: Service temporarily unavailable

## Headers
- `Content-Type`: application/json for requests
- `Accept`: application/json for responses
- `Authorization`: Bearer token for authentication
- `User-Agent`: Client identifier
- `X-Request-ID`: Unique request identifier for tracing