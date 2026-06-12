# RwandaLearn Hub

Monorepo with frontend and backend for the RwandaLearn Hub e-learning platform.

Quick start (backend):

```bash
cd backend
cp .env.example .env
# edit .env if needed
npm install
npm run dev
```

Quick start (frontend):

```bash
cd frontend
npm install
npm run dev
```

The backend exposes an auth API at `/api/auth` with endpoints:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (requires `Authorization: Bearer <token>`)

Canvas designs are in `.kombai/canvas/rwandalearn-hub.canvas` in the workspace.
