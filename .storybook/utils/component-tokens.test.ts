import { readFile } from 'node:fs/promises';
import path from 'node:path';

import {
  componentSources,
  indexTheme,
  tokensInSource,
} from './component-tokens';

const THEME = indexTheme(
  await readFile(path.resolve(process.cwd(), 'src/theme.css'), 'utf-8'),
);

describe('tokensInSource', () => {
  it('reads a shared token through its utility, under a variant', () => {
    const tokens = tokensInSource(
      "const s = 'hover:bg-primary-strong-hover';",
      THEME,
    );

    expect(tokens).toEqual(new Set(['--pp-bg-primary-strong-hover']));
  });

  it('reads a component token through its utility', () => {
    expect(tokensInSource("'rounded-tag'", THEME)).toEqual(
      new Set(['--pp-tag-radius']),
    );
  });

  it('reads a token named outright in an arbitrary value', () => {
    expect(tokensInSource("'size-(--pp-icon-size)'", THEME)).toEqual(
      new Set(['--pp-icon-size']),
    );
  });

  it('reads through a custom utility and the utilities it applies', () => {
    const tokens = tokensInSource('className="checkbox-input"', THEME);

    expect(tokens).toContain('--pp-radius-mark');
    expect(tokens).toContain('--pp-bg-sunken-press');
  });

  it('ignores a class named only in a comment', () => {
    expect(
      tokensInSource('// `bg-canvas`\n/** `text-muted` */ const a = 1;', THEME),
    ).toEqual(new Set());
  });

  it('drops an opacity modifier and an important flag', () => {
    expect(tokensInSource("'!text-muted/50'", THEME)).toEqual(
      new Set(['--pp-fg-muted']),
    );
  });
});

describe('componentSources', () => {
  const files = {
    'button/button.tsx': "import { Icon } from '../icon';",
    'icon/icon.tsx': '',
    'snackbar/snackbar.tsx': "import { SnackbarItem } from './snackbar-item';",
    'snackbar/snackbar-item/snackbar-item.tsx':
      "import { Button } from '../../button';",
    'tag/tag.tsx': "import type { IconProps } from '../icon';",
  };

  it('includes the components a component imports, transitively', () => {
    expect(componentSources(files, 'snackbar')).toEqual([
      'button/button.tsx',
      'icon/icon.tsx',
      'snackbar/snackbar-item/snackbar-item.tsx',
      'snackbar/snackbar.tsx',
    ]);
  });

  it('leaves out components it does not import', () => {
    expect(componentSources(files, 'icon')).toEqual(['icon/icon.tsx']);
  });

  it('leaves out a component imported only for its types', () => {
    expect(componentSources(files, 'tag')).toEqual(['tag/tag.tsx']);
  });
});
