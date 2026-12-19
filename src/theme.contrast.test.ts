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

// OKLab lightness, 0–100: equal steps look equally strong in either theme.
function oklabLightness(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;

    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

  return 100 * (0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s);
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

const SURFACES = ['canvas', 'sunken', 'raised', 'overlay'];

function pairingsFor(theme: Map<string, string>): Pairing[] {
  const resolveToken = (name: string) => resolve(name, theme, baseTokens);
  const resolveLayerOver = (name: string, under: string) =>
    resolveLayer(name, under, theme, baseTokens);
  // A family can be opaque in one theme and translucent in the other.
  const resolveOver = (name: string, under: string) =>
    (theme.get(name) ?? '').endsWith('transparent)')
      ? resolveLayerOver(name, under)
      : resolveToken(name);

  const pairings: Pairing[] = [
    ...['default', 'muted', 'subtle'].flatMap(fg =>
      SURFACES.map(under => ({
        label: `text ${fg} on ${under}`,
        fg: resolveToken(`--pp-fg-${fg}`),
        bg: resolveToken(`--pp-bg-${under}`),
        minRatio: 4.5,
      })),
    ),
    {
      label: 'inverse text on inverse background',
      fg: resolveToken('--pp-fg-inverse'),
      bg: resolveToken('--pp-bg-inverse'),
      minRatio: 4.5,
    },
    ...SURFACES.map(under => ({
      label: `control border on ${under}`,
      fg: resolveToken('--pp-border-control'),
      bg: resolveToken(`--pp-bg-${under}`),
      minRatio: 3,
    })),
    ...['focus', 'danger'].flatMap(ring =>
      SURFACES.map(under => ({
        label: `${ring} ring on ${under}`,
        fg: resolveToken(`--pp-ring-${ring}`),
        bg: resolveToken(`--pp-bg-${under}`),
        minRatio: 3,
      })),
    ),
    // Inputs, checkboxes and radios are recessed (ADR-0007). Only the
    // checkbox and radio, which hold no text, take the sunken press.
    ...['default', 'subtle'].map(fg => ({
      label: `--pp-fg-${fg} on sunken hover`,
      fg: resolveToken(`--pp-fg-${fg}`),
      bg: resolveToken('--pp-bg-sunken-hover'),
      minRatio: 4.5,
    })),
    ...SURFACES.map(under => ({
      label: `unchecked edge on ${under}`,
      fg: resolveToken('--pp-border-control'),
      bg: resolveToken(`--pp-bg-${under}`),
      minRatio: 3,
    })),
    ...['', '-hover', '-press'].flatMap(state =>
      SURFACES.map(under => ({
        label: `checked edge (primary${state}) on ${under}`,
        fg: resolveToken(`--pp-bg-primary${state}`),
        bg: resolveToken(`--pp-bg-${under}`),
        minRatio: 3,
      })),
    ),
    ...['hover', 'press'].map(state => ({
      label: `check mark on checked ${state}`,
      fg: resolveToken('--pp-fg-on-emphasis'),
      bg: resolveToken(`--pp-bg-primary-${state}`),
      minRatio: 4.5,
    })),
    ...['hover', 'press'].flatMap(state =>
      SURFACES.map(under => ({
        label: `primary text on outline ${state} over ${under}`,
        fg: resolveToken('--pp-fg-primary'),
        bg: resolveOver(`--pp-bg-outline-${state}`, `--pp-bg-${under}`),
        minRatio: 4.5,
      })),
    ),
    // A link has no fill: its text takes the steps.
    ...['hover', 'press'].flatMap(state =>
      [...SURFACES, 'primary-muted'].map(under => ({
        label: `link ${state} on ${under}`,
        fg: resolveToken(`--pp-fg-primary-${state}`),
        bg: resolveToken(`--pp-bg-${under}`),
        minRatio: 4.5,
      })),
    ),
    // Icon-only controls. Tag remove takes the family of the tag it sits on;
    // Alert close is a plain IconButton, a layer over the alert's tint.
    ...['hover', 'press'].flatMap(state => [
      {
        label: `Tag remove icon on ${state} on-emphasis over primary fill`,
        fg: resolveToken('--pp-fg-on-emphasis'),
        bg: resolveLayerOver(
          `--pp-bg-layer-on-emphasis-${state}`,
          '--pp-bg-primary',
        ),
        minRatio: 3,
      },
      {
        label: `Tag remove icon on ${state} layer over control`,
        fg: resolveToken('--pp-fg-default'),
        bg: resolveLayerOver(`--pp-bg-layer-${state}`, '--pp-bg-control'),
        minRatio: 3,
      },
      ...ROLES.map(role => ({
        label: `Alert close icon on ${state} layer over ${role} muted`,
        fg: resolveToken('--pp-fg-default'),
        bg: resolveLayerOver(`--pp-bg-layer-${state}`, `--pp-bg-${role}-muted`),
        minRatio: 3,
      })),
    ]),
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
      SURFACES.flatMap(under =>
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
          `--pp-bg-layer-on-emphasis-${state}`,
          `--pp-bg-${role}-strong`,
        ),
        minRatio: 4.5,
      })),
    ),
    // Ghost controls in an Emphasis region (ADR-0009): every on-emphasis
    // token, at rest and through the on-emphasis hover and press layers.
    ...['on-emphasis', 'danger-on-emphasis'].flatMap(fg =>
      ['rest', 'hover', 'press'].map(state => ({
        label: `--pp-fg-${fg} at ${state} on emphasis`,
        fg: resolveToken(`--pp-fg-${fg}`),
        bg:
          state === 'rest'
            ? resolveToken('--pp-bg-emphasis')
            : resolveLayerOver(
                `--pp-bg-layer-on-emphasis-${state}`,
                '--pp-bg-emphasis',
              ),
        minRatio: 4.5,
      })),
    ),
    {
      label: '--pp-border-on-emphasis on emphasis',
      fg: resolveLayerOver('--pp-border-on-emphasis', '--pp-bg-emphasis'),
      bg: resolveToken('--pp-bg-emphasis'),
      minRatio: 3,
    },
    ...['--pp-border-primary', '--pp-border-danger'].map(token => ({
      label: `${token} on sunken`,
      fg: resolveToken(token),
      bg: resolveToken('--pp-bg-sunken'),
      minRatio: 3,
    })),
  ];

  return pairings.concat(
    ROLES.flatMap(role => [
      {
        label: `on-emphasis text on ${role} fill`,
        fg: resolveToken('--pp-fg-on-emphasis'),
        bg: resolveToken(`--pp-bg-${role}`),
        minRatio: 4.5,
      },
      ...SURFACES.map(under => ({
        label: `${role} text on ${under}`,
        fg: resolveToken(`--pp-fg-${role}`),
        bg: resolveToken(`--pp-bg-${under}`),
        minRatio: 4.5,
      })),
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

  // A table stripe is the text color at --pp-table-stripe-factor over the
  // surface (Bootstrap's pattern). On the page it sits near the middle between
  // the surface and the row border, and on any surface stays below the border.
  describe.each([
    ['light', lightTokens],
    ['dark (media)', darkMediaTokens],
    ['dark (.dark class)', darkClassTokens],
  ])('Given the %s theme block', (themeName, theme) => {
    const factor = parseFloat(baseTokens.get('--pp-table-stripe-factor') ?? '');
    const ink = resolve('--pp-fg-default', theme, baseTokens);
    const border = resolve('--pp-border-default', theme, baseTokens);
    const stepsOn = (surface: string) => {
      const under = resolve(`--pp-bg-${surface}`, theme, baseTokens);
      const step = (color: string) =>
        Math.abs(oklabLightness(color) - oklabLightness(under));

      return {
        stripe: step(mixHex(ink, under, factor / 100)),
        border: step(border),
      };
    };

    describe('When a table stripe sits on canvas', () => {
      it('Then it is 40% to 60% of the way to the row border in OKLab lightness', () => {
        const { stripe, border: borderStep } = stepsOn('canvas');

        expect(stripe / borderStep).toBeGreaterThanOrEqual(0.4);
        expect(stripe / borderStep).toBeLessThanOrEqual(0.6);
      });
    });

    describe.each(['raised', 'overlay'])(
      'When a table stripe sits on %s',
      surface => {
        it('Then the row border still stands out more than the stripe', () => {
          const { stripe, border: borderStep } = stepsOn(surface);

          expect(stripe).toBeLessThan(borderStep);
        });
      },
    );
  });

  // Dark mode separates layers by fill (ADR-0009): each role lighter than
  // the one under it. Contrast against black orders them by luminance.
  describe('Given the dark theme block', () => {
    describe('When the surface roles are ordered by lightness', () => {
      it('Then sunken < canvas < raised < overlay', () => {
        const order = ['sunken', 'canvas', 'raised', 'overlay'];
        const lightness = order.map(role =>
          contrastRatio(
            BLACK,
            resolve(`--pp-bg-${role}`, darkClassTokens, baseTokens),
          ),
        );

        expect(lightness).toEqual([...lightness].sort((a, b) => a - b));
        expect(new Set(lightness).size).toBe(order.length);
      });
    });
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
