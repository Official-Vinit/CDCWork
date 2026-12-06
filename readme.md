# CDC KPRIET Placement Portal

React/Vite frontend and Express/MongoDB API for the CDC management system.

## Run locally

1. Install Node.js 22 or newer and MongoDB access.
2. Install backend dependencies with `npm ci` in `backend/` and configure `backend/.env` from `backend/.env.example`.
3. Install frontend dependencies with `npm ci` in `frontend/`. The frontend uses `/api` by default; Vite forwards it to `http://localhost:3002`.
4. Start the API with `npm start` in `backend/` and the UI with `npm run dev` in `frontend/`.

## Build and run with Docker

Docker Compose builds a production Nginx frontend and Node API image. The API uses the ignored `backend/.env` file at runtime; provide it before starting Compose. Do not put API secrets in frontend variables or image build arguments.

```sh
docker compose up --build -d
```

Open `http://localhost:8080`. Set `HTTP_PORT` in the shell or a root `.env` file to change the host port. Uploaded files are persisted in the `backend_uploads` volume. The frontend forwards `/api` and `/uploads` to the API service, and serves client-side routes through the SPA fallback.

To build just the images, run `docker compose build`. Compose tags them as `cdcwork-frontend:latest` and `cdcwork-backend:latest` by default. To publish to a registry, set `FRONTEND_IMAGE` and `BACKEND_IMAGE` to fully qualified registry image names, sign in with `docker login`, then run `docker compose push`.

The frontend's optional `VITE_API_BASE_URL` build argument defaults to `/api`. Set it only when the public API is hosted on a different origin.
