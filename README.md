# Program (Monorepo)

This repository contains three main parts:

- `frontend/` — Next.js frontend application (dev port 3000)
- `backend/` — Express backend API (dev port 8080)
- `shared/` — Shared types and utilities between frontend and backend

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm/yarn

### 1. Install Dependencies
```bash
# Install all dependencies (from root)
pnpm install
# or for each project:
cd backend && pnpm install
cd ../frontend && pnpm install
```

### 2. Setup Environment Files
```bash
# Backend environment
cd backend
cp env.example .env

# Frontend environment
cd ../frontend
cp env.local.example .env.local
# Edit .env.local to set NEXT_PUBLIC_API_URL=http://localhost:8080
```

### 3. Start Development Servers
```bash
# Terminal 1: Backend (http://localhost:8080)
cd backend
pnpm run dev

# Terminal 2: Frontend (http://localhost:3000)
cd frontend
pnpm run dev
```

### Docker Development
```bash
# One-command setup with Docker
docker-compose up --build
```

## Development Workflow

### Code Quality
- **Linting**: `pnpm run lint` in each project directory
- **Testing**: `pnpm run test` in backend, `pnpm run test:e2e` in frontend
- **Building**: `pnpm run build` in each project

### Shared Code
- Import shared utilities and types from `shared/` directory
- Frontend uses path alias: `import { Role, formatDate } from 'shared'`
- Backend uses relative imports: `import { Role, formatDate } from '../../shared'`

### Environment Variables
- Frontend: `.env.local` (gitignored)
- Backend: `.env` (gitignored, copy from `env.example`)
- Never commit real secrets to git

## Project Structure
```
program/
├── frontend/          # Next.js app
│   ├── app/          # App router pages
│   ├── src/          # Source code (pages router)
│   ├── eslint.config.cjs  # ESLint flat config
│   └── tsconfig.json
├── backend/          # Express API
│   ├── src/          # TypeScript source
│   ├── tests/        # Jest tests
│   └── tsconfig.json
├── shared/           # Shared code
│   ├── types/        # Type definitions
│   └── utils/        # Utility functions
└── docker-compose.yml
```

## Notes
- Payment and upload endpoints are currently mocked/simple examples
- Replace with real implementations as needed for production
- All sensitive files (`.env*`) are gitignored by default
