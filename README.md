# FIFA Stadium Operations Control Center

A FIFA-style stadium decision-support dashboard for crowd flow, gates, incidents, CCTV simulation, parking, staffing, maintenance, emergencies, analytics and offline/online AI assistance.

## Local validation

```bash
npm ci
npm run check
npm run dev
```

`npm run check` runs lint, unit tests and the production build.

## Secure AI configuration

The browser never stores Gemini or Vertex AI secrets. Configure a separate backend and set only its public URL:

```bash
cp .env.example .env
# VITE_API_BASE_URL=https://your-secure-backend.example.com
```

The backend endpoint is expected at `POST /api/ai/copilot`. When unavailable, the app automatically uses its offline stadium operations engine.

## Docker / Cloud Run

```bash
docker build -t fifa-stadium-control .
docker run --rm -p 8080:8080 fifa-stadium-control
```

Cloud Run listens on port `8080`. The Nginx configuration includes SPA routing, immutable asset caching, health checks and common security headers.

## Production notes

- Never place API keys in `VITE_*` variables.
- AI advice is decision support; physical safety actions require command authorization.
- Simulation data is bounded to limit memory growth.
- Heavy routes and visualization libraries are code-split for faster initial loading.
