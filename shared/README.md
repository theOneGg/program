# Shared Code

Shared types, utilities, and constants between frontend and backend applications.

## Structure

```
shared/
├── index.ts          # Main entry point - re-exports everything
├── types/            # TypeScript type definitions
│   ├── auth.ts       # Authentication types and enums
│   ├── api.d.ts      # API interface definitions
│   ├── common.d.ts   # Common/shared types
│   └── store.d.ts    # Redux store types
└── utils/            # Runtime utility functions
    ├── index.ts      # Utils entry point
    ├── format.ts     # Date/number formatting
    ├── payment.ts    # Payment utilities
    ├── wechat.ts     # WeChat payment helpers
    ├── storage.ts    # Local storage utilities
    ├── validator.ts  # Input validation
    ├── errorLogger.ts # Error logging
    └── performance.ts # Performance utilities
```

## Usage

### Frontend (with path aliases)
```typescript
// Import from main entry point (recommended)
import { Role, Permission, formatDate, verifyWechatSign } from 'shared';

// Import specific modules
import { LoginParams, User } from 'shared/types/auth';
import { formatCurrency } from 'shared/utils';

// Import everything from a category
import * as AuthTypes from 'shared/types/auth';
```

### Backend (relative imports)
```typescript
// Import from main entry point
import { Role, formatDate, verifyWechatSign } from '../../shared';

// Import specific modules
import { LoginParams } from '../../shared/types/auth';
import { formatCurrency } from '../../shared/utils';
```

## Available Exports

### Types & Constants
- `Role` - User roles enum
- `Permission` - Permission strings
- `PERMISSIONS` - All available permissions object
- `ROLE_PERMISSIONS` - Role-permission mappings
- `LoginParams`, `LoginResponse` - Auth DTOs
- `ApiResponse<T>` - Generic API response wrapper

### Utilities
- `formatDate(date, format?)` - Format dates
- `formatCurrency(amount)` - Format currency amounts
- `verifyWechatSign(params, key)` - WeChat payment signature verification
- `verifyAlipaySign(params, key)` - Alipay payment signature verification
- `storage.get/set/remove(key)` - Local storage helpers
- `validator.email(value)`, `validator.phone(value)` - Input validation
- `errorLogger.log(error)` - Error logging utility
- `performance.measureStart/End(label)` - Performance measurement

## Development Guidelines

### Adding New Shared Code
1. **Types**: Add to `shared/types/` directory
2. **Utils**: Add to `shared/utils/` directory
3. **Export**: Update `shared/index.ts` to re-export new items
4. **Import**: Use the main entry point import in consuming code

### Type Safety
- All exports are fully typed
- Use TypeScript interfaces and enums
- Avoid `any` types in shared code

### Runtime vs Types
- **Runtime code**: Functions, constants → `shared/utils/`
- **Type-only**: Interfaces, enums → `shared/types/`
- Both can be imported from main `shared` entry point

## Notes
- This directory is built and distributed with both frontend and backend
- Changes here affect both applications
- Keep dependencies minimal (preferably none)
- Test utilities in both frontend and backend contexts