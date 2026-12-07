import fs from 'node:fs';
import path from 'node:path';

import { contrastRatio } from './utils/color-contrast';

const THEME_CSS = fs.readFileSync(
  path.resolve(process.cwd(), 'src/theme.css'),
  'utf-8',
);

// Extracts the declarations between the first top-level `{` at or after
// `selector` and its matching `}`, so a themed block's tokens can be read
// without a full CSS parser.
function extractBlock(css: string, selector: RegExp): string {
  const selectorMatch = selector.exec(css);

  if (!selectorMatch) {
    throw new Error(`Could not find selector matching ${selector}`);
  }

  const openIndex = css.indexOf('{', selectorMatch.index);
  let depth = 0;
  let closeIndex = openIndex;

  for (let i = openIndex; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}') depth -= 1;

    if (depth === 0) {
      closeIndex = i;
      break;
    }
  }

  return css.slice(openIndex + 1, closeIndex);
}

function parseDeclarations(block: string): Map<string, string> {
  const matches = Array.from(block.matchAll(/(--pp-[\w-]+):\s*([^;]+);/g));

  return new Map(matches.map(match => [match[1], match[2].trim()]));
}

const WHITE = '#ffffff';
const BLACK = '#000000';
const KEYWORDS: Record<string, string> = { black: BLACK, white: WHITE };

function mixHex(top: string, bottom: string, weight: number): string {
  const channels = [1, 3, 5].map(i => {
    const over = parseInt(top.slice(i, i + 2), 16) * weight;
    const below = parseInt(bottom.slice(i, i + 2), 16) * (1 - weight);

    return Math.round(over + below)
      .toString(16)
      .padStart(2, '0');
  });

  return `#${channels.join('')}`;
}

const COLOR = String.raw`(?:var\((--pp-[\w-]+)\)|(black|white))`;
const MIX = new RegExp(
  String.raw`^color-mix\(in srgb, ${COLOR} (\d+)%, (?:${COLOR}|transparent)\)$`,
);

// Resolves a token to a 6-digit hex color, following one `var(--pp-...)`
// indirection into the base palette (a base token itself resolves too, for a
// custom surface: ADR-0002), and flattening an opaque two-step mix
// (ADR-0007). Shared tokens never alias another shared token, and the
// translucent ones that a pairing tests go through `resolveLayer`, so neither
// case needs to be handled here.
function resolve(
  name: string,
  theme: Map<string, string>,
  base: Map<string, string>,
): string {
  const value = theme.get(name) ?? base.get(name);

  if (!value) {
    throw new Error(`Token "${name}" is not declared in this theme block`);
  }

  if (value === 'white') return WHITE;

  const mix = MIX.exec(value);

  if (mix && (mix[4] || mix[5])) {
    const [, topToken, topKeyword, percent, bottomToken, bottomKeyword] = mix;
    const color = (token?: string, keyword?: string) =>
      token ? resolve(token, base, base) : KEYWORDS[keyword ?? ''];

    return mixHex(
      color(topToken, topKeyword),
      color(bottomToken, bottomKeyword),
      Number(percent) / 100,
    );
  }

  const varMatch = /^var\((--pp-[\w-]+)\)$/.exec(value);

  if (varMatch) {
    const baseValue = base.get(varMatch[1]);

    if (!baseValue) {
      throw new Error(`Base token "${varMatch[1]}" is not declared`);
    }

    return baseValue;
  }

  return value;
}

// Interaction states are their own tokens (ADR-0002), translucent where they
// sit on unknown backgrounds (#226), so their contrast depends on the color
// under them: flatten first.
function resolveLayer(
  name: string,
  under: string,
  theme: Map<string, string>,
  base: Map<string, string>,
): string {
  const match = MIX.exec(theme.get(name) ?? '');

  if (!match || match[4] || match[5]) {
    throw new Error(`Token "${name}" is not a translucent layer`);
  }

  const [, token, keyword, percent] = match;
  const top = token ? resolve(token, base, base) : KEYWORDS[keyword];

  return mixHex(top, resolve(under, theme, base), Number(percent) / 100);
}

const baseTokens = parseDeclarations(extractBlock(THEME_CSS, /^:root \{/m));
const lightTokens = parseDeclarations(
  extractBlock(THEME_CSS, /^:root,\n\.light \{/m),
);
const darkMediaTokens = parseDeclarations(
  extractBlock(THEME_CSS, /^@media \(prefers-color-scheme: dark\) \{/m),
);
const darkClassTokens = parseDeclarations(
  extractBlock(THEME_CSS, /^\.dark \{/m),
);

const ROLES = ['primary', 'info', 'success', 'warning', 'danger', 'neutral'];
const INTENTS = ROLES.filter(role => role !== 'neutral');

interface Pairing {
  label: string;
  fg: string;
  bg: string;
  minRatio: number;
}

function pairingsFor(theme: Map<string, string>): Pairing[] {
  const resolveToken = (name: string) => resolve(name, theme, baseTokens);
  const resolveLayerOver = (name: string, under: string) =>
    resolveLayer(name, under, theme, baseTokens);

  const pairings: Pairing[] = [
    {
      label: 'text default on canvas',
      fg: resolveToken('--pp-fg-default'),
      bg: resolveToken('--pp-bg-canvas'),
      minRatio: 4.5,
    },
    {
      label: 'text default on surface',
      fg: resolveToken('--pp-fg-default'),
      bg: resolveToken('--pp-bg-surface'),
      minRatio: 4.5,
    },
    {
      label: 'text default on sunken',
      fg: resolveToken('--pp-fg-default'),
      bg: resolveToken('--pp-bg-sunken'),
      minRatio: 4.5,
    },
    {
      label: 'text muted on canvas',
      fg: resolveToken('--pp-fg-muted'),
      bg: resolveToken('--pp-bg-canvas'),
      minRatio: 4.5,
    },
    {
      label: 'text muted on surface',
      fg: resolveToken('--pp-fg-muted'),
      bg: resolveToken('--pp-bg-surface'),
      minRatio: 4.5,
    },
    {
      label: 'text muted on sunken',
      fg: resolveToken('--pp-fg-muted'),
      bg: resolveToken('--pp-bg-sunken'),
      minRatio: 4.5,
    },
    {
      label: 'text subtle on canvas',
      fg: resolveToken('--pp-fg-subtle'),
      bg: resolveToken('--pp-bg-canvas'),
      minRatio: 4.5,
    },
    {
      label: 'text subtle on surface',
      fg: resolveToken('--pp-fg-subtle'),
      bg: resolveToken('--pp-bg-surface'),
      minRatio: 4.5,
    },
    {
      label: 'text subtle on sunken',
      fg: resolveToken('--pp-fg-subtle'),
      bg: resolveToken('--pp-bg-sunken'),
      minRatio: 4.5,
    },
    {
      label: 'inverse text on inverse background',
      fg: resolveToken('--pp-fg-inverse'),
      bg: resolveToken('--pp-bg-inverse'),
      minRatio: 4.5,
    },
    {
      label: 'control border on surface',
      fg: resolveToken('--pp-border-control'),
      bg: resolveToken('--pp-bg-surface'),
      minRatio: 3,
    },
    {
      label: 'focus ring on surface',
      fg: resolveToken('--pp-ring-focus'),
      bg: resolveToken('--pp-bg-surface'),
      minRatio: 3,
    },
    {
      label: 'checked control (primary fill) on surface',
      fg: resolveToken('--pp-bg-primary'),
      bg: resolveToken('--pp-bg-surface'),
      minRatio: 3,
    },
    {
      label: 'text default on control hover',
      fg: resolveToken('--pp-fg-default'),
      bg: resolveToken('--pp-bg-control-hover'),
      minRatio: 4.5,
    },
    {
      label: 'text default on control press',
      fg: resolveToken('--pp-fg-default'),
      bg: resolveToken('--pp-bg-control-press'),
      minRatio: 4.5,
    },
    {
      label: 'primary text on primary muted background',
      fg: resolveToken('--pp-fg-primary'),
      bg: resolveToken('--pp-bg-primary-muted'),
      minRatio: 4.5,
    },
    ...INTENTS.flatMap(role =>
      ['hover', 'press'].map(state => ({
        label: `${role} muted text on ${role} muted ${state}`,
        fg: resolveToken(`--pp-fg-${role}-muted`),
        bg: resolveToken(`--pp-bg-${role}-muted-${state}`),
        minRatio: 4.5,
      })),
    ),
    // A selected secondary MenuButton rests on the primary tint.
    ...['danger-muted', 'muted'].flatMap(fg =>
      ['hover', 'press'].map(state => ({
        label: `--pp-fg-${fg} on primary muted ${state}`,
        fg: resolveToken(`--pp-fg-${fg}`),
        bg: resolveToken(`--pp-bg-primary-muted-${state}`),
        minRatio: 4.5,
      })),
    ),
    ...['default', 'muted', 'danger'].flatMap(fg =>
      ['canvas', 'surface', 'sunken'].flatMap(under =>
        ['hover', 'press'].map(state => ({
          label: `--pp-fg-${fg} on ${state} layer over ${under}`,
          fg: resolveToken(`--pp-fg-${fg}`),
          bg: resolveLayerOver(`--pp-bg-layer-${state}`, `--pp-bg-${under}`),
          minRatio: 4.5,
        })),
      ),
    ),
    {
      label: 'danger text on danger muted background',
      fg: resolveToken('--pp-fg-danger'),
      bg: resolveToken('--pp-bg-danger-muted'),
      minRatio: 4.5,
    },
    // A ghost control rests on a strong fill: on a role fill, the hover layer
    // drops on-emphasis text below AA (ADR-0007, rule 5.2).
    ...INTENTS.flatMap(role =>
      ['', '-hover', '-press'].map(state => ({
        label: `on-emphasis text on ${role} strong${state}`,
        fg: resolveToken('--pp-fg-on-emphasis'),
        bg: resolveToken(`--pp-bg-${role}-strong${state}`),
        minRatio: 4.5,
      })),
    ),
    ...INTENTS.flatMap(role =>
      ['hover', 'press'].map(state => ({
        label: `on-emphasis text on ${state} layer over ${role} strong fill`,
        fg: resolveToken('--pp-fg-on-emphasis'),
        bg: resolveLayerOver(
          `--pp-bg-on-emphasis-${state}`,
          `--pp-bg-${role}-strong`,
        ),
        minRatio: 4.5,
      })),
    ),
    // A ghost menu's danger rows reach AA only on cobalt-800 or deeper.
    ...['rest', 'hover', 'press'].map(state => ({
      label: `danger on-emphasis text at ${state} over cobalt-800`,
      fg: resolveToken('--pp-fg-danger-on-emphasis'),
      bg:
        state === 'rest'
          ? resolveToken('--pp-cobalt-800')
          : resolveLayerOver(`--pp-bg-on-emphasis-${state}`, '--pp-cobalt-800'),
      minRatio: 4.5,
    })),
    ...['--pp-border-primary', '--pp-border-danger', '--pp-ring-danger'].map(
      token => ({
        label: `${token} on sunken`,
        fg: resolveToken(token),
        bg: resolveToken('--pp-bg-sunken'),
        minRatio: 3,
      }),
    ),
  ];

  return pairings.concat(
    ROLES.flatMap(role => [
      {
        label: `on-emphasis text on ${role} fill`,
        fg: resolveToken('--pp-fg-on-emphasis'),
        bg: resolveToken(`--pp-bg-${role}`),
        minRatio: 4.5,
      },
      {
        label: `on-emphasis text on ${role} hover`,
        fg: resolveToken('--pp-fg-on-emphasis'),
        bg: resolveToken(`--pp-bg-${role}-hover`),
        minRatio: 4.5,
      },
      {
        label: `on-emphasis text on ${role} press`,
        fg: resolveToken('--pp-fg-on-emphasis'),
        bg: resolveToken(`--pp-bg-${role}-press`),
        minRatio: 4.5,
      },
      {
        label: `${role} text on canvas`,
        fg: resolveToken(`--pp-fg-${role}`),
        bg: resolveToken('--pp-bg-canvas'),
        minRatio: 4.5,
      },
      {
        label: `${role} text on surface`,
        fg: resolveToken(`--pp-fg-${role}`),
        bg: resolveToken('--pp-bg-surface'),
        minRatio: 4.5,
      },
      {
        label: `${role} muted text on ${role} muted background`,
        fg: resolveToken(`--pp-fg-${role}-muted`),
        bg: resolveToken(`--pp-bg-${role}-muted`),
        minRatio: 4.5,
      },
      {
        label: `${role} icon on ${role} muted background`,
        fg: resolveToken(`--pp-fg-${role}`),
        bg: resolveToken(`--pp-bg-${role}-muted`),
        minRatio: 3,
      },
      {
        label: `text muted on ${role} muted background`,
        fg: resolveToken('--pp-fg-muted'),
        bg: resolveToken(`--pp-bg-${role}-muted`),
        minRatio: 4.5,
      },
    ]),
  );
}

describe('theme.css color tokens', () => {
  describe.each([
    ['light', lightTokens],
    ['dark (media)', darkMediaTokens],
    ['dark (.dark class)', darkClassTokens],
  ])('Given the %s theme block', (themeName, theme) => {
    describe.each(pairingsFor(theme))(
      'When checking $label',
      ({ fg, bg, minRatio }) => {
        it(`Then the contrast ratio should be at least ${minRatio}:1`, () => {
          expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(minRatio);
        });
      },
    );
  });

  describe('Given the dark theme is declared via both the media query and the class', () => {
    describe('When their token values are compared', () => {
      it('Then every token should match between the two blocks', () => {
        expect(Object.fromEntries(darkMediaTokens)).toEqual(
          Object.fromEntries(darkClassTokens),
        );
      });
    });
  });
});
