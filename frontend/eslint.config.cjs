const { FlatCompat } = require('@eslint/eslintrc');
const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = [
  // Use Next's recommended flat config via compat
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    rules: {
      // keep project-specific relaxations minimal
      '@typescript-eslint/no-explicit-any': 'warn'
    }
  }
];


