# Pyrex Backend (FastAPI)

FastAPI + SQLAlchemy + SQLite backend powering **Pyrex**, a gamified Python learning platform.

## Architecture

- `main.py` — FastAPI application, CORS setup, auth/curriculum/lesson endpoints
- `models.py` — SQLAlchemy ORM models (`User`, `Module`, `Lesson`, `UserProgress`)
- `schemas.py` — Pydantic v2 request/response schemas
- `auth.py` — `bcrypt` password hashing and `HS256` JWT helpers
- `database.py` — SQLite engine and session dependency (`get_db`)
- `sandbox.py` — AST-validated isolated subprocess runner for beginner Python code
- `seed.py` — Idempotent 4-chapter Python RPG curriculum seeder

## Local Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Run tests:

```bash
pytest -v
```
