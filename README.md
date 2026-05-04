# Internal Knowledge Assistant (Frontend)

A lightweight React + Vite frontend for an internal knowledge assistant powered by a FastAPI backend, FAISS retrieval, and Groq LLM streaming.

## Overview

This project provides a clean chat-based UI for authenticated users to ask questions, upload documents (admin only), and browse a generated project report.

The frontend includes:

- Login/signup UI
- Streaming chat conversation
- Admin document upload flow
- Report viewer on `/docs`
- Modern dark theme and responsive layout

## Features

- Role-based login with admin/user views
- Live streaming answer display
- Document upload for building knowledge base
- Embedded project report viewer
- Clean UI and task-focused design

## Tech Stack

- React 18
- Vite
- React Router
- FastAPI backend (separate service)
- FAISS vector search
- Groq LLM API
- SQLite for user storage

## Setup Instructions

### Backend

From the project root:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the UI in your browser at the Vite address shown in the terminal, typically:

```bash
http://127.0.0.1:5173
```

## Report Viewer

Once logged in, the `Project Report` button appears in the bottom-left corner of the UI. It opens the report page served from `frontend/public/project_report.html`.

## Screenshots (Chronological Order)

These screenshots are shown in time order from first to last, documenting the frontend flow and project UI.

1. First screenshot (earliest):

   ![Screenshot 1](frontend/public/Screenshot%20from%202026-05-05%2000-15-38.png)

2. Second screenshot:

   ![Screenshot 2](frontend/public/Screenshot%20from%202026-05-05%2000-19-34.png)

3. Third screenshot:

   ![Screenshot 3](frontend/public/Screenshot%20from%202026-05-05%2000-19-49.png)

4. Fourth screenshot (latest):

   ![Screenshot 4](frontend/public/Screenshot%20from%202026-05-05%2000-20-01.png)

## Notes

- Make sure the backend is running before interacting with the chat UI.
- The report viewer is only available after authentication.
- If the screenshots do not display, verify that the files exist under `frontend/public/` and that the paths are correct.

---

Happy building! If you want, I can also add a short `frontend/README.md` with only the frontend run steps and report instructions.