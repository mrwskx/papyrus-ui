import { ESLint } from 'eslint';
import path from 'node:path';

import { papyrus } from './eslint.js';

const REJECTED = [
  'bg-gray-500',
  'text-white',
  'bg-black/50',
  'dark:hover:bg-gray-50',
  'bg-primary-600',
  'bg-(--pp-cobalt-800)',
  'bg-[#ffdd00]',
  '[--pp-bg-primary:red]',
  '[--pp-skeleton-bg:red]',
  'rounded-lg',
  'rounded-full',
  'rounded',
  'rounded-t-md',
  'shadow-md',
  'shadow',
  'inset-shadow-xs',
  'text-sm',
  'font-medium',
  'leading-none',
  'leading-[1.2]',
  'tracking-wide',
  'text-[13px]',
];

const ACCEPTED = [
  'bg-neutral-muted',
  'bg-hero',
  'rounded-control',
  'rounded-none',
  'shadow-popover',
  'shadow-none',
  'inset-shadow-none',
  'p-3',
  'size-4.5',
  'w-64',
  'max-w-2xs',
  '[--pp-tooltip-max-width:24rem]',
  '[--pp-tag-radius:0]',
  'text-body-md-primary',
  'text-caption-bold',
  'font-mono',
  'text-default',
  'text-center',
  'truncate',
  'uppercase',
  'tabular-nums',
];

// An app's own config: its JSX parser, then the preset with its entry point.
const eslint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: [
    {
      files: ['**/*.jsx'],
      languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    },
    papyrus({
      entryPoint: path.resolve(import.meta.dirname, '__fixtures__/app.css'),
    }),
  ],
});

async function lint(code: string) {
  const [result] = await eslint.lintText(code, { filePath: 'App.jsx' });

  return result.messages;
}

describe('papyrus-ui/eslint on an app', () => {
  it.each(REJECTED)('rejects %s', async className => {
    const messages = await lint(`<div className="${className}" />;`);

    expect(messages).toHaveLength(1);
    expect(messages[0]?.ruleId).toBe(
      'better-tailwindcss/no-restricted-classes',
    );
  });

  it('accepts shared tokens, app tokens, text roles and untokenized utilities', async () => {
    const messages = await lint(`<div className="${ACCEPTED.join(' ')}" />;`);

    expect(messages).toEqual([]);
  });

  it('reads class strings in cn() calls', async () => {
    const messages = await lint(`cn('p-3', isOpen && 'bg-gray-500');`);

    expect(messages).toHaveLength(1);
  });

  it('never reads the style prop', async () => {
    const messages = await lint(
      "<div style={{ '--pp-bg-primary': value, color: 'white' }} />;",
    );

    expect(messages).toEqual([]);
  });
});
