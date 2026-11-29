# quicklabs-pro-server

**Type:** Backend API server  
**Description:** Authentication backend with PostgreSQL

## Tech stack

- TypeScript
- bcrypt
- Express
- JWT auth
- Multer uploads
- PostgreSQL (pg)
- Winston logging
- Zod validation
- Docker

## Project structure

```
db/
dbmate.json
docker-compose.yml
Dockerfile
eslint.config.mjs
LICENSE
nodemon.json
package-lock.json
package.json
postman/
README.md
src/
tsconfig.json
```

## Getting started

```bash
npm install
npm test
npm run dev
npm start
npm run build
```

## Environment variables

Create a `.env` file (never commit it). Variables from `.env.example`:

- `NODE_ENV`
- `PORT`
- `HOST`
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `JWT_REFRESH_SECRET`
- `JWT_REFRESH_EXPIRES_IN`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `CORS_ORIGIN`
- `RATE_LIMIT_WINDOW_MS`
- `RATE_LIMIT_MAX_REQUESTS`
- `LOG_LEVEL`
- `LOG_FILE`
- `MAX_SUBJECTS_PER_STUDENT`
- `MAX_UPLOADS_PER_DAY_STUDENT`
- `MAX_DOWNLOADS_PER_DAY`
- `PRIVATE_STATIC_ACCESS_TOKEN`

## License

Proprietary. Copyright (c) 2026 One-x-agency. All rights reserved. See [LICENSE](LICENSE).
