# Gamma-Assistant (Internal Knowledge Assistant)

A full-stack internal knowledge assistant combining a React/Vite frontend with a FastAPI backend, FAISS retrieval, Sentence Transformer embeddings, and Groq LLM-powered answer streaming.

## Project Summary

This project is a complete knowledge assistant for internal use. Users can sign up, log in, ask questions, and receive grounded answers from uploaded documents. Admin users can upload PDF documents into the knowledge base, and the system builds a searchable vector store that powers semantic retrieval.

The backend handles authentication, document ingestion, retrieval, reranking, and answer generation, while the frontend provides the user interface for chat, uploads, and report viewing.

## Full Stack Architecture

### Backend

The backend is built with FastAPI and includes:

- **Authentication**: SQLite-based user storage, password hashing, and token session management.
- **Document Ingestion**: PDF upload, text extraction, chunking, embedding generation, and FAISS index creation.
- **Vector Search**: Query embedding and FAISS similarity search over document chunks.
- **Reranking**: Optional reranking to select the most relevant text snippets.
- **RAG Prompting**: Prompt assembly using retrieved context and conversation memory.
- **LLM Streaming**: Streaming answer generation from Groq's LLM API back to the frontend.
- **Guardrails**: Basic checks for empty queries, prompt injection phrases, and PII-like patterns.

Key backend files:

- `app/main.py` — FastAPI application entry and route definitions.
- `app/auth.py` — User management, token creation, and authentication.
- `app/ingestion.py` — Document parsing, chunking, embeddings, and FAISS storage.
- `app/retrieval.py` — FAISS loading, search, and reranking logic.
- `app/rag.py` — RAG pipeline, prompt building, and streaming responses.
- `app/guardrails.py` — Safety and input validation logic.
- `app/memory.py` — In-memory conversation memory.

### Frontend

The frontend is built with React and Vite. It provides:

- Login and signup screens
- Chat interface with streaming AI responses
- Admin-only document upload flow
- Embedded project report viewer
- Modern dark UI with responsive layout

Key frontend files:

- `frontend/src/App.jsx` — Routing, auth state, and main layout.
- `frontend/src/components/Auth.jsx` — Login/signup forms.
- `frontend/src/components/Chat.jsx` — Chat UI, streaming, and upload management.
- `frontend/src/Doc.jsx` — Report viewer component.
- `frontend/public/project_report.html` — Embedded project report page.

## How It Works

1. **Authentication**: Users sign up or log in using the frontend, and the backend validates credentials and issues a token.
2. **Upload**: Admin users upload PDF documents, which the backend ingests and indexes in FAISS.
3. **Query**: Users ask questions in the chat interface.
4. **Retrieve**: The backend embeds the query, retrieves relevant document chunks via FAISS, and optionally reranks them.
5. **Generate**: A prompt is built from the retrieved context and sent to Groq's LLM API.
6. **Stream**: The answer is streamed back to the frontend and displayed progressively.

## Tech Stack

- FastAPI
- Python
- React 18
- Vite
- FAISS
- Sentence Transformers
- Groq LLM API
- SQLite
- HTML/CSS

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

After logging in, the `Project Report` button appears in the bottom-left corner of the chat UI. It opens the report page served from `frontend/public/project_report.html`.

## Screenshots (Chronological Order)

1. **Login / Signup**

   ![Screenshot 1](frontend/public/Screenshot%20from%202026-05-05%2000-15-38.png)

2. **Chat Interface**

   ![Screenshot 2](frontend/public/Screenshot%20from%202026-05-05%2000-19-34.png)

3. **Project Report Access**

   ![Screenshot 3](frontend/public/Screenshot%20from%202026-05-05%2000-19-49.png)

4. **Report View**

   ![Screenshot 4](frontend/public/Screenshot%20from%202026-05-05%2000-20-01.png)

## Notes

- Make sure the backend is running before using the chat UI.
- The report viewer is only available after successful authentication.
- This project is designed for local/demo use and is not production hardened.

---

If you want, I can also create a short `frontend/README.md` focused on the React app only.
