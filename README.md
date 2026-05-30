# AI Conversational Form Builder

## Overview

AI Conversational Form Builder is a full-stack application that generates dynamic web forms using natural language prompts.

The application consists of:

* React Frontend
* Node.js + Express Backend
* JSON Schema-based Form Generation
* Multi-turn Conversations
* Dynamic Form Rendering
* Schema Diff Panel
* Export Functionality

---

## Features

### Backend

* Health Check Endpoint
* Form Generation API
* Multi-turn Conversation Support
* Version Tracking
* Clarification Questions for Ambiguous Prompts

### Frontend

* Split Pane Layout
* Chat Interface
* Live Form Rendering
* Schema Diff Panel
* Export JSON
* Copy Schema
* Copy CURL Command

---

## API Endpoints

### Health Check

GET /health

Response:

```json
{
  "status": "healthy"
}
```

### Generate Form

POST /api/form/generate

Request:

```json
{
  "prompt": "Create signup form"
}
```

Response:

```json
{
  "formId": "...",
  "conversationId": "...",
  "version": 1,
  "schema": {}
}
```

---

## Project Structure

```text
backend/
frontend/
docker-compose.yml
README.md
```

---

## Run Backend

```bash
cd backend
npm install
npm start
```

---

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Docker

```bash
docker-compose up --build
```

---

## Technologies Used

* React
* Express.js
* Node.js
* Axios
* UUID
* AJV
* Docker

```
```
