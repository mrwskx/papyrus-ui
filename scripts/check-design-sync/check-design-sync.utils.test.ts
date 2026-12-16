import { describe, expect, it } from 'vitest';

import {
  changedLines,
  findDesignSyncGaps,
  diffTokens,
  findWaiver,
  isMentioned,
  stillNamed,
  parseDeclarations,
  tokenNames,
} from './check-design-sync.utils';

const BASE_CSS = `
@theme {
  /* --text-commented: 1rem; */
  --text-caption: 0.75rem;
  --text-caption--font-weight: 400;
  --background-color-primary: var(--pp-bg-primary);
}
:root { --pp-bg-primary: #326eb7; }
.dark { --pp-bg-primary: #71a6e9; }
`;

const diffAdding = (...lines: string[]) =>
  [
    'diff --git a/DESIGN.md b/DESIGN.md',
    '--- a/DESIGN.md',
    '+++ b/DESIGN.md',
    '@@ -1,2 +1,3 @@',
    ' unchanged context mentioning caption-bold',
    ...lines.map(line => `+${line}`),
  ].join('\n');

// ── parseDeclarations ────────────────────────────────────────────────────────

describe('parseDeclarations', () => {
  it('folds sub-properties into their role and skips comments', () => {
    const tokens = parseDeclarations(BASE_CSS);

    expect([...tokens.keys()].sort()).toEqual([
      '--background-color-primary',
      '--pp-bg-primary',
      '--text-caption',
    ]);
    expect(tokens.get('--text-caption')).toEqual(
      new Set(['0.75rem', 'font-weight=400']),
    );
  });

  it('keeps every value a token takes across theme blocks', () => {
    expect(parseDeclarations(BASE_CSS).get('--pp-bg-primary')).toEqual(
      new Set(['#326eb7', '#71a6e9']),
    );
  });
});

// ── diffTokens ───────────────────────────────────────────────────────────────

describe('diffTokens', () => {
  it('separates added, removed and changed tokens', () => {
    const base = parseDeclarations('--a: 1; --b: 2; --c: 3;');
    const head = parseDeclarations('--a: 1; --b: 5; --d: 4;');

    expect(diffTokens(base, head)).toEqual({
      added: ['--d'],
      removed: ['--c'],
      changed: ['--b'],
    });
  });

  it('treats a moved declaration with the same value as unchanged', () => {
    const base = parseDeclarations(':root { --a: 1; } .x { color: red; }');
    const head = parseDeclarations('.x { color: red; } :root { --a: 1; }');

    expect(diffTokens(base, head)).toEqual({
      added: [],
      removed: [],
      changed: [],
    });
  });
});

// ── tokenNames ───────────────────────────────────────────────────────────────

describe('tokenNames', () => {
  it('adds the short role name for a Tailwind namespace', () => {
    expect(tokenNames('--text-caption-bold')).toEqual([
      '--text-caption-bold',
      'text-caption-bold',
      'caption-bold',
    ]);
  });

  it('reads --text-color-* as a color, not a text role', () => {
    expect(tokenNames('--text-color-muted')).toContain('muted');
  });

  it('adds the utility and role names of a shared token', () => {
    expect(tokenNames('--pp-bg-primary-strong')).toEqual([
      '--pp-bg-primary-strong',
      'pp-bg-primary-strong',
      'bg-primary-strong',
      'primary-strong',
    ]);
  });
});

// ── changedLines / isMentioned ───────────────────────────────────────────────

describe('changedLines', () => {
  it('keeps added and removed lines, not headers or context', () => {
    const diff = [
      '--- a/DESIGN.md',
      '+++ b/DESIGN.md',
      ' context',
      '-old line',
      '+new line',
    ].join('\n');

    expect(changedLines(diff)).toBe('old line\nnew line');
  });
});

describe('isMentioned', () => {
  it('matches a whole name, not a longer one that contains it', () => {
    expect(
      isMentioned('--text-caption', '- **Caption bold** caption-bold'),
    ).toBe(false);
    expect(isMentioned('--text-caption', '  caption:')).toBe(true);
  });
});

describe('stillNamed', () => {
  it('treats a utility or full name as named', () => {
    expect(stillNamed('--pp-shadow-control', 'use `shadow-control`')).toBe(
      'named',
    );
  });

  it('treats a role name as a maybe only when it is a key', () => {
    expect(stillNamed('--text-caption', '  caption:\n')).toBe('maybe');
    expect(stillNamed('--text-caption', '"caption": {')).toBe('maybe');
    expect(stillNamed('--pp-shadow-control', 'rounded control prose')).toBe(
      undefined,
    );
  });
});

// ── findWaiver ───────────────────────────────────────────────────────────────

describe('findWaiver', () => {
  it('returns the reason from a Design-Sync trailer', () => {
    expect(
      findWaiver([
        'feat: add a thing',
        'chore: alias\n\nDesign-Sync: none -- internal alias, not a role\n',
      ]),
    ).toBe('internal alias, not a role');
  });

  it('ignores a trailer without a reason', () => {
    expect(findWaiver(['chore: x\n\nDesign-Sync: none'])).toBeUndefined();
  });
});

// ── findDesignSyncGaps ─────────────────────────────────────────────────────────

describe('findDesignSyncGaps', () => {
  const headCss = BASE_CSS.replace(
    '--text-caption: 0.75rem;',
    '--text-caption: 0.75rem;\n  --text-caption-bold: 0.75rem;',
  );

  it('fails on an added token the design files do not mention', () => {
    expect(
      findDesignSyncGaps({
        baseCss: BASE_CSS,
        headCss,
        designDiff: '',
        designText: '',
        messages: [],
      }),
    ).toEqual({
      errors: ['--text-caption-bold was added to src/theme.css.'],
      warnings: [],
    });
  });

  it('passes when the design diff adds the token', () => {
    expect(
      findDesignSyncGaps({
        baseCss: BASE_CSS,
        headCss,
        designDiff: diffAdding('  caption-bold:'),
        designText: '',
        messages: [],
      }).errors,
    ).toEqual([]);
  });

  it('does not count a mention in unchanged context', () => {
    expect(
      findDesignSyncGaps({
        baseCss: BASE_CSS,
        headCss,
        designDiff: diffAdding('unrelated typo fix'),
        designText: '',
        messages: [],
      }).errors,
    ).toHaveLength(1);
  });

  const withoutCaption = BASE_CSS.replace(
    '--text-caption--font-weight: 400;',
    '',
  ).replace('--text-caption: 0.75rem;', '');

  it('fails on a removed token the design files still name', () => {
    expect(
      findDesignSyncGaps({
        baseCss: BASE_CSS,
        headCss: withoutCaption,
        designDiff: '',
        designText: 'Use `text-caption` for hints.',
        messages: [],
      }).errors,
    ).toEqual([
      '--text-caption was removed from src/theme.css, but the design files still name it.',
    ]);
  });

  it('only warns when a removed token matches a role key', () => {
    expect(
      findDesignSyncGaps({
        baseCss: BASE_CSS,
        headCss: withoutCaption,
        designDiff: '',
        designText: '  caption:\n    fontSize: 0.75rem',
        messages: [],
      }),
    ).toEqual({
      errors: [],
      warnings: [
        "--text-caption was removed from src/theme.css; check that the design files' `caption` key describes something else.",
      ],
    });
  });

  it('passes a removed token the design files never named', () => {
    expect(
      findDesignSyncGaps({
        baseCss: BASE_CSS,
        headCss: withoutCaption,
        designDiff: '',
        designText: '  caption-bold:',
        messages: [],
      }).errors,
    ).toEqual([]);
  });

  it('credits a registration when the design diff names its target', () => {
    const css = `${BASE_CSS}\n@theme { --background-color-outline-hover: var(--pp-bg-outline-hover); }\n:root { --pp-bg-outline-hover: #fff; }`;

    expect(
      findDesignSyncGaps({
        baseCss: BASE_CSS,
        headCss: css,
        designDiff: diffAdding('background: var(--pp-bg-outline-hover, #fff);'),
        designText: '',
        messages: [],
      }).errors,
    ).toEqual([]);
  });

  it('only warns on a changed value', () => {
    expect(
      findDesignSyncGaps({
        baseCss: BASE_CSS,
        headCss: BASE_CSS.replace('font-weight: 400', 'font-weight: 600'),
        designDiff: '',
        designText: '',
        messages: [],
      }),
    ).toEqual({
      errors: [],
      warnings: ['--text-caption changed value in src/theme.css.'],
    });
  });

  it('downgrades errors to warnings under a waiver', () => {
    expect(
      findDesignSyncGaps({
        baseCss: BASE_CSS,
        headCss,
        designDiff: '',
        designText: '',
        messages: ['chore: x\n\nDesign-Sync: none -- not a design role'],
      }),
    ).toEqual({
      errors: [],
      warnings: ['--text-caption-bold was added to src/theme.css.'],
      waiver: 'not a design role',
    });
  });
});
