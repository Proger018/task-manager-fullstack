# Task Manager (React + Flask API)

Ein kleines Full‑Stack‑Projekt für die Ausbildung: React Frontend + Flask REST API.
Aufgaben können erstellt, gefiltert, aktualisiert und gelöscht werden.

## Features

- CRUD für Tasks
- Filter nach Status und Priorität
- React UI (Vite)
- Flask REST API + SQLite
- Seed‑Daten via CLI

## Tech‑Stack

- Frontend: React, Vite, Axios
- Backend: Python, Flask, Flask‑SQLAlchemy, Flask‑CORS
- DB: SQLite

## Setup (Linux)

### 1) Backend starten

```bash
cd task-manager/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# DB + Beispieldaten
flask init-db
flask seed-db

python app.py
```

Backend läuft unter: http://127.0.0.1:5000

### 2) Frontend starten

In einem zweiten Terminal:

```bash
cd task-manager/frontend
npm install
npm run dev
```

Frontend läuft unter: http://127.0.0.1:5173

## API

- GET `/api/tasks?status=pending&priority=high`
- POST `/api/tasks`
- PUT `/api/tasks/<id>`
- DELETE `/api/tasks/<id>`

Beispiel `POST` Body:

```json
{ "title": "Portfolio finalisieren", "description": "README & Screenshots", "status": "pending", "priority": "high" }
```

## Projektstruktur

```text
task-manager/
├── backend/
└── frontend/
```

## Nächste Schritte (optional)

- Auth (JWT)
- Due dates + Sortierung
- Tests (pytest + React Testing Library)
- Docker Compose (frontend + backend)
