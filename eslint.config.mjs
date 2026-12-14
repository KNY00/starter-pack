import js from '@eslint/js';
import globals from 'globals';
import eslintConfigPrettier from 'eslint-config-prettier';

export default [
  // Ignore build artifacts and dependencies
  {
    ignores: ['dist/**', 'build/**', 'node_modules/**'],
  },

  // Apply recommended ESLint rules
  js.configs.recommended,

  // Custom project rules and environment globals
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'warn',
      eqeqeq: ['error', 'always'],
      'prefer-const': 'error',
    },
  },

  // Disable ESLint rules that conflict with Prettier (must be last)
  eslintConfigPrettier,
];
