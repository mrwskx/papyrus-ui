export type ThemeTokenTier = 'base' | 'shared' | 'component';

export interface ThemeToken {
  name: string;
  tier: ThemeTokenTier;
  // What the token belongs to within its tier: a base token's hue, a shared
  // token's property (`bg`, `inset-shadow`), a component token's component.
  group: string;
  component?: string;
  light: string;
  dark: string;
}

// Base hues (ADR-0002): `--pp-cobalt-600`, never read directly by a component.
const BASE_HUES = ['cobalt', 'slate', 'steel', 'moss', 'ochre', 'brick'];

// Shared tokens (ADR-0002) are named property-first: `--pp-{property}-{role}`.
// A component token is named component-first instead, so whatever comes
// before the first remaining `-` is the component it belongs to.
const SHARED_PREFIXES = [
  'inset-shadow-',
  'bg-',
  'fg-',
  'border-',
  'ring-',
  'radius-',
  'shadow-',
];

function classify(
  name: string,
): Pick<ThemeToken, 'tier' | 'group' | 'component'> {
  const rest = name.slice('--pp-'.length);
  const hue = BASE_HUES.find(h => new RegExp(`^${h}-\\d+$`).test(rest));

  if (hue) {
    return { tier: 'base', group: hue };
  }

  const prefix = SHARED_PREFIXES.find(p => rest.startsWith(p));

  if (prefix) {
    return { tier: 'shared', group: prefix.slice(0, -1) };
  }

  const [first] = rest.split('-');
  const component = first[0].toUpperCase() + first.slice(1);

  return { tier: 'component', group: component, component };
}

// Extracts the declarations between the first top-level `{` at or after
// `selector` and its matching `}`, so a themed block's tokens can be read
// without a full CSS parser (mirrors theme.contrast.test.ts).
export function extractBlock(css: string, selector: RegExp): string {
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

// Prettier wraps a long value across lines; fold it back to one line, as it
// reads unwrapped: `color-mix(in srgb, …)`.
function normalize(value: string): string {
  return value
    .replace(/\s+/g, ' ')
    .replace(/\( /g, '(')
    .replace(/ \)/g, ')')
    .trim();
}

function parseDeclarations(block: string): Map<string, string> {
  const matches = Array.from(block.matchAll(/(--pp-[\w-]+):\s*([^;]+);/g));

  return new Map(matches.map(match => [match[1], normalize(match[2])]));
}

// Reads every `--pp-*` token theme.css declares, classified by ADR-0002's
// three tiers. Radius roles and other tokens that don't vary by theme are
// declared once, in `:root`; color tokens are declared again per theme
// (ADR-0001), so their light and dark values come from those blocks instead.
export function parseThemeTokens(css: string): ThemeToken[] {
  const root = parseDeclarations(extractBlock(css, /^:root \{/m));
  const light = parseDeclarations(extractBlock(css, /^:root,\n\.light \{/m));
  const dark = parseDeclarations(extractBlock(css, /^\.dark \{/m));

  const names = new Set([...root.keys(), ...light.keys(), ...dark.keys()]);

  return Array.from(names)
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .map(name => {
      const fallback = root.get(name);

      return {
        name,
        ...classify(name),
        light: light.get(name) ?? fallback ?? '',
        dark: dark.get(name) ?? fallback ?? '',
      };
    });
}

// A value CSS reads as a color, or a reference to a token holding one. Radius,
// size and shadow values are lengths, so they read as no color.
const COLOR =
  /^(#[\da-f]+|rgb\(.*\)|color-mix\(.*\)|white|black|transparent)$/i;

export function isColor(value: string, tokens: ThemeToken[]): boolean {
  const reference = /^var\((--pp-[\w-]+)\)$/.exec(value);

  if (reference) {
    const target = tokens.find(token => token.name === reference[1]);

    return target ? isColor(target.light, tokens) : false;
  }

  return COLOR.test(value);
}
