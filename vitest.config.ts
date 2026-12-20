import { defineConfig, mergeConfig } from 'vitest/config';

import viteConfig from './vite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      setupFiles: ['vitest.setup.ts'],
      clearMocks: true,
      environment: 'jsdom',
      globals: true,
      // Was jest.setTimeout(30000) in test-utils.
      testTimeout: 30000,
      coverage: {
        provider: 'v8',
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['**/*.stories.*', '**/index.*', '**/*.d.ts'],
      },
    },
  }),
);
