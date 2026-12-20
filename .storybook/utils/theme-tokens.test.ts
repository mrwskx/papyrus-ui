import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { isColor, parseThemeTokens } from './theme-tokens';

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
      group: 'cobalt',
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
      group: 'fg',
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
      group: 'Tag',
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

  it('groups a multi-word shared prefix under its whole property', () => {
    const tokens = parseThemeTokens(THEME_CSS);
    const token = tokens.find(t => t.name.startsWith('--pp-inset-shadow-'));

    expect(token?.group).toBe('inset-shadow');
  });

  it('orders a scale by step number, not by string', () => {
    const steps = parseThemeTokens(THEME_CSS)
      .filter(t => t.group === 'cobalt')
      .map(t => t.name);

    expect(steps.slice(0, 2)).toEqual(['--pp-cobalt-50', '--pp-cobalt-100']);
  });

  it('never classifies a radius role as a component token', () => {
    const tokens = parseThemeTokens(THEME_CSS);
    const token = tokens.find(t => t.name === '--pp-radius-control');

    expect(token?.tier).toBe('shared');
  });
});

describe('isColor', () => {
  const tokens = parseThemeTokens(THEME_CSS);

  it.each(['#326eb7', 'white', 'color-mix(in srgb, black 30%, transparent)'])(
    'reads %s as a color',
    value => {
      expect(isColor(value, tokens)).toBe(true);
    },
  );

  it('follows a reference to the color it names', () => {
    expect(isColor('var(--pp-slate-950)', tokens)).toBe(true);
  });

  it.each([
    'var(--pp-radius-control)',
    '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    'var(--container-3xs, 16rem)',
    '0.5rem',
  ])('reads %s as no color', value => {
    expect(isColor(value, tokens)).toBe(false);
  });
});
