# Cent Stage — Backend

## Overview
Express + Prisma + PostgreSQL backend for Cent Stage task manager.

## Setup (local)
1. Copy `.env.example` to `.env` and edit `DATABASE_URL`.
2. Install:
   ```bash
   npm install
   ```
3. Generate Prisma client:
   ```bash
   npx prisma generate
   ```
4. Run migrations (creates DB tables):
   ```bash
   npx prisma migrate dev --name init
   ```
5. Start server:
   ```bash
   npm run dev
   ```

## API
- POST /tasks
- GET /tasks
- GET /tasks/:id
- PUT /tasks/:id
- DELETE /tasks/:id

## Tests
```bash
npm test
```

## Docker
```bash
docker-compose up --build
```
"# cent-stage-backend" 
