import { compile } from '@tailwindcss/node';
import fs from 'node:fs';
import path from 'node:path';

// A theme utility (typography size), a theme color with an opacity modifier,
// a component class built with `@apply`, and the focus ring — see #221.
// A shared radius role, a shared shadow role and the inset shadow role — see #227.
// The caption bold role — see #274.
const CANDIDATES = [
  'text-h1-sans',
  'text-caption-bold',
  'bg-primary-muted/50',
  'input-base',
  'ring-focus',
  'rounded-control',
  'shadow-popover',
  'inset-shadow-recessed',
];

const SRC_DIR = path.resolve(process.cwd(), 'src');

describe('theme.css on tailwindcss 4', () => {
  it('generates the theme utility, opacity-modified color, @apply component class and focus ring', async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      {
        base: SRC_DIR,
        onDependency: () => {},
      },
    );
    const css = result.build(CANDIDATES);

    expect(css).toContain('.text-h1-sans');
    expect(css).toContain('.text-caption-bold');
    expect(css).toContain('.bg-primary-muted\\/50');
    expect(css).toContain('.input-base');
    expect(css).toContain('.ring-focus');
    expect(css).toContain('.rounded-control');
    expect(css).toContain('.shadow-popover');
    expect(css).toContain('.inset-shadow-recessed');
  });

  it('applies dark: under the system dark setting and inside .dark, but not inside .light', async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      {
        base: SRC_DIR,
        onDependency: () => {},
      },
    );
    const css = result.build(['dark:underline']);

    expect(css).toContain('@media (prefers-color-scheme: dark)');
    expect(css).toContain('.dark\\:underline:not(.light, .light *)');
    expect(css).toContain('.dark\\:underline:is(.dark, .dark *)');
  });
});

// Shared color tokens (#226): each is registered for exactly one kind of
// utility, base tokens and the old scales (#232) generate none, and overrides
// keep working through opacity modifiers and plain values.
describe('shared color tokens on tailwindcss 4', () => {
  it('generates a utility only for the kind of color a shared token is registered for', async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );
    const css = result.build([
      'bg-canvas',
      'bg-raised',
      'bg-overlay',
      'bg-emphasis',
      'text-muted',
      'border-control',
    ]);

    expect(css).toContain('.bg-canvas');
    expect(css).toContain('.bg-raised');
    expect(css).toContain('.bg-overlay');
    expect(css).toContain('.bg-emphasis');
    expect(css).toContain('.text-muted');
    expect(css).toContain('.border-control');
  });

  it('does not generate a utility for a kind of color a shared token is not registered for', async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );
    const css = result.build([
      'bg-muted',
      'text-canvas',
      'bg-default',
      'bg-surface',
    ]);

    expect(css).not.toContain('.bg-muted');
    expect(css).not.toContain('.bg-surface');
    expect(css).not.toContain('.text-canvas');
    expect(css).not.toContain('.bg-default');
  });

  it('generates no utility for a base token', async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );
    const css = result.build(['bg-cobalt-600', 'text-steel-500']);

    expect(css).not.toContain('.bg-cobalt-600');
    expect(css).not.toContain('.text-steel-500');
  });

  it("generates none of the old scale utilities, nor Tailwind's neutral scale", async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );
    const css = result.build([
      'bg-primary-600',
      'text-neutral-500',
      'border-danger-400',
      'bg-info-50',
      'text-success-700',
      'ring-warning-300',
    ]);

    expect(css).not.toMatch(
      /\.(bg|text|border|ring)-(primary|neutral|info|success|warning|danger)-\d/,
    );
  });

  it('puts body on the canvas with default text', async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );
    const css = result.build([]);
    const body = /\n\s*body \{([^}]*)\}/.exec(css)?.[1];

    expect(body).toContain('background-color: var(--pp-bg-canvas);');
    expect(body).toContain('color: var(--pp-fg-default);');
    expect(body).toContain('font-family: var(--font-sans);');
  });

  it('applies an opacity modifier to a shared token', async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );
    const css = result.build(['bg-primary/50']);

    expect(css).toContain(
      'color-mix(in oklab, var(--pp-bg-primary) 50%, transparent)',
    );
  });

  // Inline, so the var() resolves on the element: a nested theme scope and an
  // instance override both reach it (ADR-0008).
  it('reads the per-theme token on the element itself', async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );
    const css = result.build(['text-primary']);

    expect(css).toContain('color: var(--pp-fg-primary);');
  });

  it('points the focus ring at the shared focus ring token', async () => {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );
    const css = result.build(['ring-focus']);

    expect(css).toContain('--tw-ring-color: var(--pp-ring-focus);');
  });
});

// Tailwind copies a literal shadow into its utility, so shadow roles point at
// per-theme tokens instead
// (https://github.com/tailwindlabs/tailwindcss/discussions/19055).
describe('shadow roles on tailwindcss 4', () => {
  const ROLES = {
    shadow: ['raised', 'popover', 'dialog', 'raised-hover'],
    'inset-shadow': ['recessed', 'recessed-press'],
  };
  const ROLE_UTILITIES = Object.entries(ROLES).flatMap(([kind, roles]) =>
    roles.map(role => `${kind}-${role}`),
  );

  async function build(candidates: string[]) {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );

    return result.build(candidates);
  }

  it('reads each role from its per-theme token', async () => {
    const css = await build(ROLE_UTILITIES);

    Object.entries(ROLES).forEach(([kind, roles]) => {
      roles.forEach(role => {
        expect(css).toContain(`--tw-${kind}: var(--pp-${kind}-${role});`);
      });
    });
  });

  it('bakes no color into a role utility', async () => {
    const css = await build(ROLE_UTILITIES);

    expect(css).not.toMatch(/--tw-(inset-)?shadow: [^;]*rgb\(/);
  });

  it('keeps the shared box-shadow stack', async () => {
    const css = await build(['shadow-raised-hover']);

    expect(css).toContain(
      'box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);',
    );
  });

  it('carries the per-theme tokens through @apply', async () => {
    const css = await build(['checkbox-input', 'range-input']);

    expect(css).toContain(
      '--tw-inset-shadow: var(--pp-inset-shadow-recessed-press);',
    );
    expect(css).toContain('--tw-shadow: var(--pp-shadow-raised-hover);');
  });

  describe('Given the theme blocks', () => {
    const themeCss = fs.readFileSync(path.join(SRC_DIR, 'theme.css'), 'utf-8');
    const block = (selector: string) => {
      const start = themeCss.indexOf(selector);

      return themeCss.slice(start, themeCss.indexOf('\n}', start));
    };
    const hover = (css: string) =>
      /--pp-shadow-raised-hover:\s*([^;]+);/.exec(css)?.[1];

    it('declares a different hover shadow for dark mode', () => {
      expect(hover(block('.dark {'))).toBeDefined();
      expect(hover(block('.dark {'))).not.toBe(
        hover(block(':root,\n.light {')),
      );
    });

    it('declares no role it cannot override', () => {
      expect(block('.dark {')).not.toMatch(/^\s+--(inset-)?shadow-/m);
    });
  });
});

// Component tokens (ADR-0002, #270): the first tokens read by exactly one
// component each. Each points at a shared token, not a base one, and is
// declared in all three theme blocks since a token that points at another
// resolves where it is declared.
describe('component tokens on tailwindcss 4', () => {
  async function build(candidates: string[]) {
    const result = await compile(
      '@import "tailwindcss";\n@import "./theme.css";',
      { base: SRC_DIR, onDependency: () => {} },
    );

    return result.build(candidates);
  }

  it('still generates bg-skeleton, through the component token', async () => {
    const css = await build(['bg-skeleton']);

    expect(css).toContain('background-color: var(--pp-skeleton-bg);');
  });

  it('reads the scrollbar thumb token for scrollbar-color and the webkit thumb', async () => {
    const css = await build(['scrollbar']);

    expect(css).toContain('scrollbar-color: var(--pp-scrollbar-thumb-bg)');
    expect(css).toContain('background-color: var(--pp-scrollbar-thumb-bg);');
  });

  describe('Given the theme blocks', () => {
    const themeCss = fs.readFileSync(path.join(SRC_DIR, 'theme.css'), 'utf-8');
    const block = (selector: string) => {
      const start = themeCss.indexOf(selector);

      return themeCss.slice(start, themeCss.indexOf('\n}', start));
    };
    const BLOCKS = [':root,\n.light {', ':root:not(.light)', '.dark {'];

    it('no longer declares the old component variables', () => {
      expect(themeCss).not.toContain('--pp-bg-skeleton:');
      expect(themeCss).not.toContain('--pp-bg-scrollbar-thumb:');
    });

    it('declares both component tokens in all three theme blocks, pointing at shared tokens', () => {
      BLOCKS.forEach(selector => {
        const css = block(selector);

        expect(css).toMatch(/--pp-skeleton-bg:\s*var\(--pp-border-default\);/);
        expect(css).toMatch(
          /--pp-scrollbar-thumb-bg:\s*var\(--pp-border-neutral-muted\);/,
        );
      });
    });

    it('registers bg-skeleton through the component token', () => {
      expect(themeCss).toContain(
        '--background-color-skeleton: var(--pp-skeleton-bg);',
      );
    });
  });
});
