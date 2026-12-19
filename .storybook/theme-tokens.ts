export type ThemeTokenTier = 'base' | 'shared' | 'component';

export interface ThemeToken {
  name: string;
  tier: ThemeTokenTier;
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

function classify(name: string): Pick<ThemeToken, 'tier' | 'component'> {
  const rest = name.slice('--pp-'.length);

  if (BASE_HUES.some(hue => new RegExp(`^${hue}-\\d+$`).test(rest))) {
    return { tier: 'base' };
  }

  if (SHARED_PREFIXES.some(prefix => rest.startsWith(prefix))) {
    return { tier: 'shared' };
  }

  const component = rest.split('-')[0];

  return {
    tier: 'component',
    component: component[0].toUpperCase() + component.slice(1),
  };
}

// Extracts the declarations between the first top-level `{` at or after
// `selector` and its matching `}`, so a themed block's tokens can be read
// without a full CSS parser (mirrors theme.contrast.test.ts).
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
    .sort()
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
