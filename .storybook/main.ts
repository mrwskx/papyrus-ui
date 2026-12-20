import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';
import { mergeConfig } from 'vite';
import type { UserConfig } from 'vite';

const require = createRequire(import.meta.url);

// A cobalt or slate palette step and its hex value, e.g. `--pp-cobalt-600: #326eb7;`.
const PALETTE_VARIABLE = /--pp-((?:cobalt|slate)-\d+): (#[\da-f]{6});/g;

// Storybook's theme math cannot parse var(), so theme.ts gets the palette's
// hex values, in the manager and the preview alike.
async function readPalette() {
  const css = await readFile(
    new URL('../src/theme.css', import.meta.url),
    'utf8',
  );
  return JSON.stringify(
    Object.fromEntries(
      Array.from(css.matchAll(PALETTE_VARIABLE), ([, name, value]) => [
        name,
        value,
      ]),
    ),
  );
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
      },
      // Snippets name components by their function name, which minifying
      // would shorten: <nat /> instead of <BiHome />.
      esbuild: { keepNames: true },
      plugins: [tailwindcss()],
    });
  },
};

export default config;
