# Multi-stage production Dockerfile for Gujarat Tourism Full-Stack App

FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package.json ./
RUN npm install --no-audit --no-fund
COPY frontend/ ./
RUN npm run build

FROM node:22-alpine AS runtime
WORKDIR /app

ENV NODE_ENV=production
ENV SERVE_FRONTEND=true
ENV PORT=5000

COPY package.json ./
COPY backend/package.json ./backend/
RUN npm install --prefix backend --omit=dev --no-audit --no-fund

COPY backend/ ./backend/
COPY --from=frontend-builder /app/frontend/dist/frontend/browser ./frontend/dist/frontend/browser
COPY --from=frontend-builder /app/frontend/public/assets ./frontend/public/assets

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --start-period=25s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 5000) + '/api/v1/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "backend/src/server.js"]
