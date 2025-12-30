# Backend (Express + TypeScript)

Express backend API with TypeScript, ESLint, Jest testing, and shared utilities.

## Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended)

### 1. Environment Setup
```bash
cp env.example .env
# Edit .env if needed (defaults are fine for local development)
```

### 2. Install & Run
```bash
pnpm install
pnpm run dev  # Development with ts-node-dev (port 8080)
```

### 3. Available Scripts
```bash
pnpm run dev      # Start development server with hot reload
pnpm run build    # Build for production (outputs to dist/)
pnpm run start    # Start production server from dist/
pnpm run lint     # Run ESLint
pnpm run test     # Run Jest tests
```

## Development

### Code Quality
- **Linting**: `pnpm run lint` (ESLint with TypeScript support)
- **Testing**: `pnpm run test` (Jest with ts-jest, runs in band)
- **Type Checking**: `pnpm run build` (includes TypeScript compilation)

### Shared Code Usage
```typescript
import { Role, formatDate, verifyWechatSign } from '../../shared';
// Or specific imports:
import { Role } from '../../shared/types/auth';
import { formatDate } from '../../shared/utils';
```

### Environment Variables
- Copy from `env.example` to `.env`
- Development defaults are safe for local testing
- Production: Use CI/deployment secrets (never commit `.env`)

### API Endpoints
- `GET /` - Health check / homepage
- `GET /api/health` - JSON health check
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/upload` - File upload (multer)
- Payment endpoints (mocked examples)

## Testing
```bash
pnpm run test  # Run all tests
pnpm run test -- --watch  # Watch mode
pnpm run test -- --coverage  # With coverage
```

Tests are configured in `jest.config.cjs` with:
- TypeScript support via ts-jest
- Node environment
- Test files in `tests/**/*.test.ts`

## CI/CD
GitHub Actions workflow (`.github/workflows/backend-ci.yml`) runs:
1. Install dependencies
2. Lint code
3. Run tests
4. Build TypeScript

## Notes
- Uses shared utilities from `../shared` directory
- CORS enabled for frontend development
- File uploads stored in `uploads/` directory
- JWT authentication with role-based permissions