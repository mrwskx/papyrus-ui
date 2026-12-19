import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { parseThemeTokens } from './theme-tokens';

const THEME_CSS = await readFile(
  path.resolve(process.cwd(), 'src/theme.css'),
  'utf-8',
);

describe('parseThemeTokens', () => {
  it('classifies a base token, with no light/dark variance', () => {
    const tokens = parseThemeTokens(THEME_CSS);
    const token = tokens.find(t => t.name === '--pp-cobalt-600');

    expect(token).toEqual({
      name: '--pp-cobalt-600',
      tier: 'base',
      light: '#326eb7',
      dark: '#326eb7',
    });
  });

  it('classifies a shared token, with its declared value per theme', () => {
    const tokens = parseThemeTokens(THEME_CSS);
    const token = tokens.find(t => t.name === '--pp-fg-default');

    expect(token).toEqual({
      name: '--pp-fg-default',
      tier: 'shared',
      light: 'var(--pp-slate-950)',
      dark: 'var(--pp-slate-50)',
    });
  });

  it('classifies a component token and names the component it belongs to', () => {
    const tokens = parseThemeTokens(THEME_CSS);
    const token = tokens.find(t => t.name === '--pp-tag-radius');

    expect(token).toEqual({
      name: '--pp-tag-radius',
      tier: 'component',
      component: 'Tag',
      light: 'var(--pp-radius-control)',
      dark: 'var(--pp-radius-control)',
    });
  });

  it('carries a component token declared only once, in :root, to both themes', () => {
    const tokens = parseThemeTokens(THEME_CSS);
    const token = tokens.find(t => t.name === '--pp-icon-size');

    expect(token?.light).toBe('1em');
    expect(token?.dark).toBe('1em');
  });

  it('never classifies a radius role as a component token', () => {
    const tokens = parseThemeTokens(THEME_CSS);
    const token = tokens.find(t => t.name === '--pp-radius-control');

    expect(token?.tier).toBe('shared');
  });
});
