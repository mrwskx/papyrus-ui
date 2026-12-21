import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig, mergeConfig } from 'vitest/config';

import viteConfig from './vite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      clearMocks: true,
      globals: true,
      // Was jest.setTimeout(30000) in test-utils.
      testTimeout: 30000,
      coverage: {
        provider: 'v8',
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['**/*.stories.*', '**/index.*', '**/*.d.ts'],
      },
      projects: [
        {
          extends: true,
          test: {
            name: 'unit',
            setupFiles: ['vitest.setup.ts'],
            environment: 'jsdom',
          },
        },
        {
          extends: true,
          plugins: [storybookTest()],
          test: {
            name: 'storybook',
            setupFiles: ['.storybook/vitest.setup.ts'],
            browser: {
              enabled: true,
              headless: true,
              // Every story renders once per theme: the theme follows
              // prefers-color-scheme, which each instance's context sets.
              instances: (['light', 'dark'] as const).map(colorScheme => ({
                browser: 'chromium',
                name: colorScheme,
                provider: playwright({ contextOptions: { colorScheme } }),
              })),
            },
          },
        },
      ],
    },
  }),
);
