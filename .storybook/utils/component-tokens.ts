import { extractBlock } from './theme-tokens';

// Tailwind 4 generates each `@theme inline` namespace's utilities under these
// prefixes; a shared token is registered for one namespace only (ADR-0002).
const NAMESPACE_PREFIXES: Record<string, string[]> = {
  'background-color': ['bg'],
  'text-color': ['text'],
  fill: ['fill'],
  'border-color': ['border', 'divide'].flatMap(p => [
    p,
    ...['x', 'y', 't', 'r', 'b', 'l', 's', 'e'].map(side => `${p}-${side}`),
  ]),
  'ring-color': ['ring'],
  radius: [
    'rounded',
    ...['t', 'r', 'b', 'l', 's', 'e', 'tl', 'tr', 'br', 'bl'].map(
      corner => `rounded-${corner}`,
    ),
  ],
  container: ['max-w', 'min-w', 'w'],
  'inset-shadow': ['inset-shadow'],
  shadow: ['shadow'],
};

const TOKEN = /--pp-[a-z\d-]+/g;

export interface ThemeIndex {
  // `bg-primary-strong` → `--pp-bg-primary-strong`
  utilities: Map<string, string>;
  // `@utility checkbox-input { … }` → its body
  custom: Map<string, string>;
}

export function indexTheme(css: string): ThemeIndex {
  const utilities = new Map<string, string>();
  const inline = extractBlock(css, /^@theme inline \{/m);
  // `[a-z-]+` would stop short of a wrapped `var(\n --pp-…\n)`; `\s*` spans it.
  const declarations = inline.matchAll(
    /--([a-z-]+):\s*var\(\s*(--pp-[a-z\d-]+)\s*\)/g,
  );

  for (const [, variable, token] of declarations) {
    const namespace = Object.keys(NAMESPACE_PREFIXES).find(ns =>
      variable.startsWith(`${ns}-`),
    );

    if (namespace) {
      const role = variable.slice(namespace.length + 1);

      for (const prefix of NAMESPACE_PREFIXES[namespace]) {
        utilities.set(`${prefix}-${role}`, token);
      }
    }
  }

  const custom = new Map<string, string>();

  for (const [, name] of css.matchAll(/^@utility ([a-z\d-]+) \{/gm)) {
    custom.set(
      name,
      extractBlock(css, new RegExp(`^@utility ${name} \\{`, 'm')),
    );
  }

  return { utilities, custom };
}

// Every token a source reads: through a utility class, under any variant
// (`hover:bg-primary-strong-hover`), through a custom `@utility` and whatever
// that applies, or named outright (`size-(--pp-icon-size)`).
export function tokensInSource(
  source: string,
  theme: ThemeIndex,
  seen = new Set<string>(),
): Set<string> {
  // A comment that names a class (`border-t-0` in Divider's) reads nothing.
  const code = source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|\s)\/\/.*$/gm, '$1');
  const tokens = new Set(code.match(TOKEN));

  for (const candidate of code.match(/[\w:/!.[\]&>=-]+/g) ?? []) {
    const utility = candidate
      .slice(candidate.lastIndexOf(':') + 1)
      .replace(/^!|!$/g, '')
      .replace(/\/[\w.]+$/, '');
    const token = theme.utilities.get(utility);
    const body = theme.custom.get(utility);

    if (token) {
      tokens.add(token);
    }

    if (body !== undefined && !seen.has(utility)) {
      seen.add(utility);
      tokensInSource(body, theme, seen).forEach(t => tokens.add(t));
    }
  }

  return tokens;
}

function resolveImport(fromPath: string, specifier: string): string {
  return new URL(specifier, `file:///${fromPath}`).pathname.slice(1);
}

// The source files of a component: every file under its directory, and,
// transitively, those of the components it imports. An instance override is
// set on the component's root element (CONTEXT.md), so it reaches the
// components rendered inside it as well.
export function componentSources(
  files: Record<string, string>,
  dir: string,
): string[] {
  const paths = Object.keys(files);
  const queue = paths.filter(p => p.startsWith(`${dir}/`));
  const included = new Set(queue);

  // for…of visits what the loop appends, so the queue drains transitively.
  for (const path of queue) {
    // A type-only import renders nothing, so its component reads nothing.
    for (const [, specifier] of files[path].matchAll(
      /^import (?!type )[^;]*?from '(\.{1,2}\/[^']+)'/gm,
    )) {
      const target = resolveImport(path, specifier);
      const file = [`${target}.tsx`, `${target}.ts`].find(p => p in files);

      for (const next of file
        ? [file]
        : paths.filter(p => p.startsWith(`${target}/`))) {
        if (!included.has(next)) {
          included.add(next);
          queue.push(next);
        }
      }
    }
  }

  return Array.from(included).sort();
}
