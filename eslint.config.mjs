import { defineConfig } from '@vben/eslint-config';

export default defineConfig([
  {
    files: [
      '**/__tests__/**/*.?([cm])[jt]s?(x)',
      '**/*.spec.?([cm])[jt]s?(x)',
      '**/*.test.?([cm])[jt]s?(x)',
      '**/*.bench.?([cm])[jt]s?(x)',
      '**/*.benchmark.?([cm])[jt]s?(x)',
    ],
    rules: {
      'vitest/require-mock-type-parameters': 'off',
    },
  },
]);
