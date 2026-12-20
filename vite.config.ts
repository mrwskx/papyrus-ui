import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import react from '@vitejs/plugin-react';
import { preserveDirectives } from 'rollup-plugin-preserve-directives';
import { defineConfig, type Plugin } from 'vite';
import dts from 'vite-plugin-dts';

import packageJson from './package.json';

const peerDeps = Object.keys(packageJson.peerDependencies);
const deps = Object.keys(packageJson.dependencies);

const external = peerDeps.concat(deps).map(dep => new RegExp(`^${dep}(/.*)?$`));

const outputSharedOptions = {
  dir: 'dist',
  assetFileNames: '[name][extname]',
  preserveModules: true,
  preserveModulesRoot: 'src',
};

// `./theme.css` and `./eslint` ship as plain assets: no JS import touches
// them, so they need their own emit instead of riding along with a lib entry.
// The preset also stays out of `dist/es`, which the theme's `@source` scans,
// so its patterns don't generate classes in apps.
const ASSETS = ['theme.css', 'eslint.js', 'eslint.d.ts'];

function emitAssets(): Plugin {
  return {
    name: 'emit-assets',
    async generateBundle() {
      await Promise.all(
        ASSETS.map(async fileName => {
          this.emitFile({
            type: 'asset',
            fileName,
            source: await readFile(
              resolve(__dirname, 'src', fileName),
              'utf-8',
            ),
          });
        }),
      );
    },
  };
}

export default defineConfig({
  // `@/` is `src`, matching tsconfig.json `paths`. Builds rewrite it to relative
  // paths, so it never reaches the published files.
  resolve: { alias: { '@': resolve(__dirname, 'src') } },
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external,
      output: {
        ...outputSharedOptions,
        entryFileNames: 'es/[name].js',
        exports: 'named',
        format: 'es',
        generatedCode: {
          constBindings: true,
          preset: 'es2015',
        },
      },
      plugins: [preserveDirectives()],
    },
    sourcemap: true,
  },
  plugins: [
    react(),
    emitAssets(),
    dts({
      outDir: 'dist/types',
      tsconfigPath: './tsconfig.build.json',
      rollupTypes: true,
    }),
  ],
});
