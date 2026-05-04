# Frontend Setup and Instructions

This is a React-based frontend for the Internal Knowledge Assistant.

## Prerequisites

- Node.js (v16+)
- npm

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Development Server

```bash
npm run dev
```

The frontend will automatically open at `http://localhost:5173`

## Building for Production

```bash
npm run build
```

## Features

- **Authentication**: Login and signup with token-based auth
- **Real-time Chat**: Stream responses from the AI backend
- **Role-based Access**: Admins can upload documents
- **Modern UI**: Orange, white, and black color scheme
- **Message History**: Chat messages displayed one after another
- **Responsive Design**: Works on mobile, tablet, and desktop

## Backend Requirements

Ensure your FastAPI backend is running at `http://127.0.0.1:8000`

## Color Scheme

- Primary Orange: `#FF8C42`
- Background Black: `#1a1a1a`
- Text Color: `#FFFFFF` (White)
- Secondary Gray: `#2a2a2a`, `#3a3a3a`
