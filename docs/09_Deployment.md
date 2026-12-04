# Cadence Deployment

Version: 1.0

---

# Requirements

| Component | Version |
| --- | --- |
| Node.js | 20+ |
| npm | 10+ |
| PostgreSQL | 14+ |
| Prisma | 6.x |

---

# Backend

```
cd backend
npm install
```

`backend/.env`

```
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

DATABASE_URL=postgresql://user:password@host:5432/cadence?sslmode=require

JWT_ACCESS_SECRET=<long random string>
JWT_REFRESH_SECRET=<different long random string>
```

Prepare the database:

```
npm run generate      # prisma generate
npm run push          # prisma db push
npm run db:seed       # seed master data
npm run dev           # nodemon src/server.js
```

The API listens on `http://localhost:5000`; health check `GET /health`.

`src/config/prisma.js` logs queries in development and reuses a single client in
production.

---

# Frontend

```
cd frontend
npm install
npm run dev           # http://localhost:5173
npm run build         # production bundle in dist/
npm run preview       # serve the built bundle
```

Optional `frontend/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

The current prototype persists records in `localStorage`; no backend is required
to explore the UI.

---

# Production Checklist

- Set `NODE_ENV=production`.
- Use strong, distinct JWT secrets and never commit `.env`.
- Restrict `CLIENT_URL` to the deployed frontend origin (used by CORS).
- Run `prisma migrate deploy` for versioned migrations.
- Serve `frontend/dist` behind a static host or reverse proxy.
- Terminate TLS at the proxy and forward `/api` to the Node process.
- Configure `config/mail.js` so registration OTPs are delivered by email instead
  of returned in the API response.
- Add rate limiting on `/api/auth/*`.
- Back up PostgreSQL and keep Prisma migrations in version control.

---

# Scripts

| Location | Script | Description |
| --- | --- | --- |
| backend | `npm run dev` | Start with nodemon |
| backend | `npm start` | Start with node |
| backend | `npm run generate` | Prisma client |
| backend | `npm run push` | Push schema |
| backend | `npm run studio` | Prisma Studio |
| backend | `npm run db:seed` | Seed master data |
| frontend | `npm run dev` | Vite dev server |
| frontend | `npm run build` | Production build |
| frontend | `npm run lint` | ESLint |
| frontend | `npm run preview` | Preview build |
