# Frontend (Next.js + TypeScript)

Next.js frontend application with TypeScript, Ant Design, Redux Toolkit, and shared utilities.

## Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended)

### 1. Environment Setup
```bash
cp env.local.example .env.local
# Edit .env.local to set:
# NEXT_PUBLIC_API_URL=http://localhost:8080
```

### 2. Install & Run
```bash
pnpm install
pnpm run dev  # Development server (port 3000)
```

### 3. Available Scripts
```bash
pnpm run dev          # Start development server
pnpm run build        # Build for production
pnpm run start        # Start production server
pnpm run lint         # Run ESLint
pnpm run test         # Run Jest unit tests
pnpm run test:e2e     # Run Playwright E2E tests
pnpm run test:e2e:ui  # Run E2E tests with UI
```

## Development

### Backend Connection
Configure backend URL in `.env.local`:
```bash
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### Shared Code Usage
```typescript
import { Role, formatDate } from 'shared';
// Or specific imports:
import { LoginParams } from 'shared/types/auth';
import { formatDate } from 'shared/utils';
```

Path aliases are configured in `tsconfig.json`:
- `@/*` → `src/*`
- `shared` → `../shared`
- `shared/*` → `../shared/*`

### Code Quality
- **Linting**: `pnpm run lint` (ESLint with flat config)
- **Testing**: `pnpm run test` (Jest with testing-library)
- **E2E Testing**: `pnpm run test:e2e` (Playwright)
- **Building**: `pnpm run build` (includes TypeScript checking)

### Project Structure
```
frontend/
├── app/              # Next.js App Router (main)
│   ├── admin/        # Admin pages
│   ├── api/          # API routes
│   ├── components/   # Shared components
│   └── ...
├── src/              # Pages Router (legacy)
│   ├── components/   # Business components
│   ├── pages/        # Pages Router pages
│   ├── services/     # API services
│   ├── store/        # Redux store
│   ├── types/        # Type definitions
│   └── utils/        # Utilities
├── eslint.config.cjs # ESLint flat config
├── next.config.js    # Next.js configuration
└── tsconfig.json     # TypeScript config
```

## Features

### Authentication
- Login/Register with JWT tokens
- Role-based permissions
- Protected routes with guards

### Admin Panel
- User management
- Product management
- Order management
- Analytics dashboard
- Payment/refund handling

### E-commerce
- Product catalog
- Shopping cart
- Order checkout
- Payment integration (WeChat/Alipay mocks)

### UI/UX
- Ant Design components
- Responsive design
- Dark/light theme support
- Internationalization (i18next)

## Testing

### Unit Tests
```bash
pnpm run test
pnpm run test -- --watch
pnpm run test -- --coverage
```

### E2E Tests
```bash
pnpm run test:e2e          # Headless mode
pnpm run test:e2e:ui       # With browser UI
```

## Deployment

### Vercel (Recommended)
1. Connect GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Docker
```bash
docker build -t frontend .
docker run -p 3000:3000 frontend
```

## Notes
- Mixed App Router and Pages Router (migration in progress)
- Shared utilities from `../shared` directory
- File uploads handled via backend API
- Payment endpoints are currently mocked
