export const THEME_FILE = 'src/theme.css';
export const DESIGN_FILES = ['DESIGN.md', '.impeccable/design.json'];

// Tailwind namespaces, longest first so `--text-color-*` is not read as a
// `--text-*` role.
const TAILWIND_NAMESPACES = [
  'background-color-',
  'border-color-',
  'inset-shadow-',
  'ring-color-',
  'text-color-',
  'breakpoint-',
  'container-',
  'spacing-',
  'radius-',
  'shadow-',
  'color-',
  'font-',
  'text-',
];

// The property part of a shared or component token (ADR-0002).
const PP_PROPERTIES = [
  'inset-shadow-',
  'border-',
  'radius-',
  'shadow-',
  'ring-',
  'bg-',
  'fg-',
];

// `--text-caption--line-height` belongs to the `--text-caption` role.
const SUB_PROPERTY = /^(--[a-z0-9-]+?)--([a-z-]+)$/;
const DECLARATION = /(--[a-z0-9-]+)\s*:\s*([^;]+);/g;

/** Each token declared in the CSS, with every value it is given. */
export function parseDeclarations(css: string): Map<string, Set<string>> {
  const tokens = new Map<string, Set<string>>();
  const code = css.replace(/\/\*[\s\S]*?\*\//g, '');

  for (const [, name = '', value = ''] of code.matchAll(DECLARATION)) {
    const sub = SUB_PROPERTY.exec(name);
    const token = sub?.[1] ?? name;
    const entry = sub ? `${sub[2]}=${value.trim()}` : value.trim();
    tokens.set(token, (tokens.get(token) ?? new Set()).add(entry));
  }

  return tokens;
}

export interface TokenDiff {
  added: string[];
  removed: string[];
  changed: string[];
}

export function diffTokens(
  base: Map<string, Set<string>>,
  head: Map<string, Set<string>>,
): TokenDiff {
  const sameValues = (a: Set<string>, b: Set<string>) =>
    a.size === b.size && [...a].every(value => b.has(value));

  return {
    added: [...head.keys()].filter(name => !base.has(name)).sort(),
    removed: [...base.keys()].filter(name => !head.has(name)).sort(),
    changed: [...head.keys()]
      .filter(name => {
        const before = base.get(name);
        const after = head.get(name);
        return before && after && !sameValues(before, after);
      })
      .sort(),
  };
}

/**
 * The names a design file may use for a token. DESIGN.md writes utilities and
 * short role names (`bg-primary-strong`, `caption-bold`); the sidecar also
 * writes custom properties (`--pp-bg-primary`).
 */
export function tokenNames(token: string): string[] {
  const name = token.replace(/^--/, '');
  const names = [token, name];

  if (name.startsWith('pp-')) {
    const rest = name.slice('pp-'.length);
    const property = PP_PROPERTIES.find(prefix => rest.startsWith(prefix));
    names.push(rest);
    if (property) names.push(rest.slice(property.length));
  } else {
    const namespace = TAILWIND_NAMESPACES.find(prefix =>
      name.startsWith(prefix),
    );
    if (namespace) names.push(name.slice(namespace.length));
  }

  return [...new Set(names)].filter(Boolean);
}

/** The added and removed lines of a unified diff, without its headers. */
export function changedLines(diff: string): string {
  return diff
    .split('\n')
    .filter(line => /^[+-]/.test(line) && !/^(\+\+\+|---) /.test(line))
    .map(line => line.slice(1))
    .join('\n');
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const wordPattern = (name: string) =>
  new RegExp(`(?<![\\w-])${escape(name)}(?![\\w-])`);

/** Whether a short passage, such as a diff's changed lines, names the token. */
export function isMentioned(token: string, text: string): boolean {
  return tokenNames(token).some(name => wordPattern(name).test(text));
}

/**
 * How a whole design file still names a removed token. A full or utility name
 * is unambiguous. A bare role name (`control`) is only a key, and keys repeat
 * across groups (`rounded.control`), so it may name something else.
 */
export function stillNamed(
  token: string,
  text: string,
): 'named' | 'maybe' | undefined {
  const names = tokenNames(token);
  // The last name is the stripped role name when a namespace was stripped.
  const role = names.length > 2 ? names.pop() : undefined;

  if (names.some(name => wordPattern(name).test(text))) return 'named';
  if (role && new RegExp(`^\\s*"?${escape(role)}"?\\s*:`, 'm').test(text)) {
    return 'maybe';
  }
  return undefined;
}

const WAIVER = /^Design-Sync:\s*none\s*(?:--|—)\s*(\S.*)$/m;

/** The reason from a `Design-Sync: none -- <reason>` commit trailer. */
export function findWaiver(messages: string[]): string | undefined {
  for (const message of messages) {
    const reason = WAIVER.exec(message)?.[1]?.trim();
    if (reason) return reason;
  }
  return undefined;
}

export interface SyncReport {
  errors: string[];
  warnings: string[];
  waiver?: string;
}

const VAR_TARGET = /^var\((--[a-z0-9-]+)/;

export function findDesignSyncGaps({
  baseCss,
  headCss,
  designDiff,
  designText,
  messages,
}: {
  baseCss: string;
  headCss: string;
  /** What the branch changed in the design files. */
  designDiff: string;
  /** The design files as they stand on the branch. */
  designText: string;
  messages: string[];
}): SyncReport {
  const base = parseDeclarations(baseCss);
  const head = parseDeclarations(headCss);
  const { added, removed, changed } = diffTokens(base, head);
  const described = changedLines(designDiff);

  // A Tailwind registration (`--background-color-x: var(--pp-bg-x)`) is
  // described when the token it points at is.
  const isDescribed = (token: string): boolean =>
    isMentioned(token, described) ||
    [...(head.get(token) ?? [])].some(value => {
      const target = VAR_TARGET.exec(value)?.[1];
      return target !== undefined && isMentioned(target, described);
    });

  const errors = [
    ...added
      .filter(token => !isDescribed(token))
      .map(token => `${token} was added to ${THEME_FILE}.`),
    // Removing a token nobody documented is not drift; a stale mention is.
    ...removed
      .filter(token => stillNamed(token, designText) === 'named')
      .map(
        token =>
          `${token} was removed from ${THEME_FILE}, but the design files still name it.`,
      ),
  ];
  // DESIGN.md curates its entries, so neither a value change nor a removed
  // token's role key can be traced for sure: both ask for a look.
  const warnings = [
    ...removed
      .filter(token => stillNamed(token, designText) === 'maybe')
      .map(token => {
        const role = tokenNames(token).at(-1) ?? token;
        return `${token} was removed from ${THEME_FILE}; check that the design files' \`${role}\` key describes something else.`;
      }),
    ...changed
      .filter(token => !isDescribed(token))
      .map(token => `${token} changed value in ${THEME_FILE}.`),
  ];

  const waiver = findWaiver(messages);
  // A waived branch still shows what drifted, as warnings.
  return waiver
    ? { errors: [], warnings: [...errors, ...warnings], waiver }
    : { errors, warnings };
}
