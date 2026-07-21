import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import importPlugin from 'eslint-plugin-import';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Next's config is repo-wide by default — rescope it to frontend/ only
const nextConfig = nextCoreWebVitals.map((config) =>
  config.files ? { ...config, files: config.files.map((f) => `frontend/${f}`) } : config
);

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.next/**',
      '**/coverage/**',
      '**/build/**',
      'backend/generated/**',
      'frontend/next-env.d.ts',
    ],
  },

  // Shared base for both workspaces. Scoped to ts/tsx only, so typed rules
  // don't break on plain JS config files (eslint.config.mjs, *.config.cjs).
  // Prettier owns formatting (eslint-config-prettier below kills the overlap).
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      sourceType: 'module',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
    },
    plugins: { import: importPlugin },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      'import/no-cycle': 'error',
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
        },
      ],
    },
  },

  // Frontend: Next's config already bundles React/JSX/import/jsx-a11y rules above
  ...nextConfig,
  {
    files: ['frontend/**/*.{ts,tsx}'],
    settings: {
      next: { rootDir: 'frontend/' },
    },
    rules: {
      '@typescript-eslint/strict-boolean-expressions': 'error',
    },
  },

  // Backend: Node globals, decorator-heavy Nest code.
  {
    files: ['backend/**/*.ts'],
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      '@typescript-eslint/no-extraneous-class': 'off',
    },
  },

  prettierConfig
);
