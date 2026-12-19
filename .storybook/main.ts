import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';
import { mergeConfig } from 'vite';
import type { UserConfig } from 'vite';

import { parseThemeTokens } from './theme-tokens';

const require = createRequire(import.meta.url);

// A cobalt or slate palette step and its hex value, e.g. `--pp-cobalt-600: #326eb7;`.
const PALETTE_VARIABLE = /--pp-((?:cobalt|slate)-\d+): (#[\da-f]{6});/g;

async function readThemeCss() {
  return readFile(new URL('../src/theme.css', import.meta.url), 'utf8');
}

// Storybook's theme math cannot parse var(), so theme.ts gets the palette's
// hex values, in the manager and the preview alike.
async function readPalette() {
  const css = await readThemeCss();
  return JSON.stringify(
    Object.fromEntries(
      Array.from(css.matchAll(PALETTE_VARIABLE), ([, name, value]) => [
        name,
        value,
      ]),
    ),
  );
}

// The Theming docs page's token reference reads theme.css through this, so
// it never copies a token's value by hand.
async function readTokens() {
  return JSON.stringify(parseThemeTokens(await readThemeCss()));
}

function getAbsolutePath(value: string): string {
  return dirname(require.resolve(join(value, 'package.json')));
}

const config: StorybookConfig = {
  addons: [
    getAbsolutePath('storybook-dark-mode'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-docs'),
  ],
  core: {
    disableTelemetry: true,
  },
  async env(env) {
    return {
      ...env,
      PAPYRUS_PALETTE: await readPalette(),
      PAPYRUS_TOKENS: await readTokens(),
    };
  },
  framework: {
    name: getAbsolutePath('@storybook/react-vite') as '@storybook/react-vite',
    options: {
      strictMode: true,
    },
  },
  staticDirs: ['./public'],
  stories: ['../src/**/*.mdx', '../src/**/*.stories.tsx'],
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
  async viteFinal(viteConfig: UserConfig) {
    return mergeConfig(viteConfig, {
      define: {
        'process.env.PAPYRUS_PALETTE': JSON.stringify(await readPalette()),
        'process.env.PAPYRUS_TOKENS': JSON.stringify(await readTokens()),
      },
      plugins: [tailwindcss()],
    });
  },
};

export default config;
