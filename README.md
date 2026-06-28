# Fireflies.ai Clone — Meeting Intelligence Platform

This project is a full-stack meeting transcription and notes platform built as part of an SDE Full Stack assignment. It recreates the core workflows of Fireflies.ai using Next.js, FastAPI, and SQLite.

---

## Project Overview

This application replicates the core Fireflies.ai experience: a searchable library of past meetings, an interactive transcript viewer with timestamped speaker segments, an AI-generated summary panel with action item management, and full CRUD operations for meetings and their content.

The stack uses **Next.js 13 (App Router)** on the frontend and **Python FastAPI + SQLite** on the backend, closely mirroring the requirements of the original assignment.

---

## Architecture

Frontend
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui

Backend
- FastAPI
- SQLAlchemy
- SQLite

Communication
- REST APIs

### Key Design Decisions

The frontend can run using seeded mock data or connect to the FastAPI backend using an environment variable.

---

## Folder Structure

```
app/
components/
backend/
hooks/
services/
lib/
types/

---

## Database Schema

```sql
-- Core meetings table
meetings (
  id          INTEGER PK,
  title       TEXT NOT NULL,
  date        DATETIME NOT NULL,
  duration    INTEGER NOT NULL,        -- seconds
  status      TEXT DEFAULT 'completed',
  audio_url   TEXT,
  preview     TEXT,
  created_at  DATETIME,
  updated_at  DATETIME
)

-- Individual speakers / attendees
participants (
  id           INTEGER PK,
  name         TEXT NOT NULL,
  email        TEXT UNIQUE,
  avatar_color TEXT,                   -- hex color for UI avatar
  created_at   DATETIME
)

-- Many-to-many: meetings <-> participants
meeting_participants (
  meeting_id     INTEGER FK → meetings.id,
  participant_id INTEGER FK → participants.id,
  PRIMARY KEY (meeting_id, participant_id)
)

-- Individual timestamped transcript segments
transcript_segments (
  id           INTEGER PK,
  meeting_id   INTEGER FK → meetings.id,
  speaker_name TEXT NOT NULL,
  start_time   REAL NOT NULL,         -- seconds from meeting start
  end_time     REAL NOT NULL,
  text         TEXT NOT NULL,
  sequence     INTEGER NOT NULL       -- display order
)

-- AI-generated summary (one per meeting)
summaries (
  id         INTEGER PK,
  meeting_id INTEGER FK → meetings.id UNIQUE,
  content    TEXT NOT NULL,
  created_at DATETIME,
  updated_at DATETIME
)

-- Chapter/topic markers with optional timestamp links
topics (
  id         INTEGER PK,
  meeting_id INTEGER FK → meetings.id,
  title      TEXT NOT NULL,
  start_time REAL,                    -- optional timestamp reference
  sequence   INTEGER NOT NULL
)

-- Trackable action items extracted from meetings
action_items (
  id         INTEGER PK,
  meeting_id INTEGER FK → meetings.id,
  text       TEXT NOT NULL,
  assignee   TEXT,
  due_date   DATETIME,
  completed  BOOLEAN DEFAULT 0,
  created_at DATETIME,
  updated_at DATETIME
)

-- Key-value store for app settings
settings (
  id         INTEGER PK,
  key        TEXT UNIQUE NOT NULL,
  value      TEXT,
  updated_at DATETIME
)
```

---

## Installation

### Prerequisites

- Node.js 18+
- Python 3.11+

### Frontend

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build
```

### Backend

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the API server (auto-seeds database on first run)
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | URL of the FastAPI backend |
| `NEXT_PUBLIC_USE_MOCK` | `true` | Set to `false` to use the real API backend |

Create a `.env.local` in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_USE_MOCK=false
```

---

## Seeded Sample Data

The backend auto-seeds 6 realistic meetings on first startup:

1. **Q3 Sprint Planning — Engineering** — 62 min team planning session
2. **Enterprise Sales Call — Acme Corp** — 45 min enterprise sales conversation
3. **Client Demo — TechStart Product Review** — 55 min product demonstration
4. **Product Roadmap Review — H2 2024** — 90 min strategic planning session
5. **Senior Engineer Hiring Interview — Backend Role** — 60 min technical interview
6. **Design System Workshop — Component Library** — 40 min design alignment session

Each meeting includes a full transcript (10-15 segments), AI summary, 4-6 topic markers, and 4-6 action items.

---

## Deployment

### Frontend (Vercel / Netlify)

 Ready for Vercel deployment:

```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod
```

Set `NEXT_PUBLIC_API_URL` in the platform's environment variables to point to your deployed backend.

### Backend (Render / Railway)

```bash
# Start command for deployment
uvicorn main:app --host 0.0.0.0 --port $PORT
```

The SQLite database file (`fireflies.db`) is created in the working directory on startup.

---

## Future Improvements

- **Real authentication** — Replace the placeholder user with Supabase or Auth.js email/password auth
- **Real audio** — Integrate Whisper or AssemblyAI for live transcription from uploaded audio files
- **Live bot** — WebSocket-based bot that joins Zoom/Meet calls via Recall.ai or similar
- **Comments & highlights** — Per-segment annotation system with color-coded highlights
- **Export to PDF** — Puppeteer-based PDF export for meeting summaries
- **Team collaboration** — Multi-user workspaces with shared meeting libraries
- **LLM chat** — "Ask a question about this meeting" powered by GPT-4o / Claude
- **Global full-text search** — PostgreSQL full-text search or Typesense for transcript search
- **Calendar auto-join** — Google Calendar webhook integration to auto-invite the bot
