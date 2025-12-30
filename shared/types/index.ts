// Re-exports and compatibility aliases for shared types
export * from './generated';

// Compatibility aliases (old names used in frontend)
export type LoginDTO = LoginParams;
export type RegisterDTO = LoginParams;
export type ProductQueryDTO = { page?: number; pageSize?: number; category?: string };
export type OrderQueryDTO = { page?: number; pageSize?: number };


