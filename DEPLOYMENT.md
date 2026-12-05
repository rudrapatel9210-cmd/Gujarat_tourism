# Deployment Guide — Gujarat Tourism Platform

This project is structured so a single Node.js web service can build and serve the Angular frontend alongside the Express + MongoDB Atlas REST API, or deploy them separately.

---

## 1. MongoDB Atlas Setup Checklist

1. **Network Access (`IP Access List`)**:
   - In MongoDB Atlas -> **Security -> Network Access**, allow your cloud hosting provider's outbound IPs (or `0.0.0.0/0` for dynamic platforms like Render / Railway / Fly.io).
2. **Database User**:
   - Ensure the database user in `MONGODB_URI` has `readWrite` permission on the `gujarat_tourism` database.
3. **Environment Variables** (set in hosting dashboard; never commit real secrets to Git):
   - Reference template: [backend/.env.example](file:///f:/Tour/backend/.env.example)
   - Required in production:
     - `NODE_ENV=production`
     - `SERVE_FRONTEND=true` (when serving built Angular assets from Express)
     - `MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.wjt6sxy.mongodb.net/gujarat_tourism?retryWrites=true&w=majority&appName=Cluster0`
     - `MONGODB_DB_NAME=gujarat_tourism`
     - `JWT_SECRET=<strong-random-64-char-secret>`
     - `OTP_HMAC_SECRET=<strong-random-64-char-secret>`
     - `FRONTEND_URL=https://<your-deployed-domain>`
     - `CORS_ORIGIN=https://<your-deployed-domain>`
   - Optional integrations:
     - `GOOGLE_CLIENT_ID` (ensure deployed HTTPS origin is added under **Authorized JavaScript origins** in Google Cloud Console)
     - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`

---

## 2. Option A — One-Click Deploy on Render (Recommended Full-Stack Monolith)

A blueprint is preconfigured in [render.yaml](file:///f:/Tour/render.yaml):

1. Push the repository to GitHub (confirm `backend/.env` is ignored via `.gitignore`).
2. In Render Dashboard -> **New + -> Blueprint**, select your repo.
3. Enter your `MONGODB_URI` and optional SMTP / Google Client ID values when prompted.
4. Set `FRONTEND_URL` and `CORS_ORIGIN` to your assigned `https://<service>.onrender.com` URL.
5. Render automatically runs:
   - **Build:** `npm run build:prod`
   - **Start:** `node backend/src/server.js`
   - **Health Check:** `/api/v1/health`

On first boot against an empty `gujarat_tourism` database, [server.js](file:///f:/Tour/backend/src/server.js) automatically seeds all **9** official categories, **72** destinations, **5** curated packages, and initial accounts. You can also seed manually at any time using:

```bash
npm run seed
```

---

## 3. Option B — Docker Deployment (Railway / Fly.io / VPS / Cloud Run)

A multi-stage [Dockerfile](file:///f:/Tour/Dockerfile) and [.dockerignore](file:///f:/Tour/.dockerignore) are included at the project root:

```bash
docker build -t gujarat-tourism .
docker run -d -p 5000:5000 --env-file backend/.env -e NODE_ENV=production -e SERVE_FRONTEND=true gujarat-tourism
```

---

## 4. Verification Endpoints After Deploy

- Health check & live database connection status: `GET /api/v1/health`
- API root directory: `GET /api/v1`
- Frontend SPA routes (`/`, `/destinations`, `/packages`, `/plan-trip`, `/admin/dashboard`) are served from Express with fallback routing cleanly enabled.
