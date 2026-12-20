/// <reference types="vite/client" />

import { useDarkMode } from 'storybook-dark-mode';

import { Code, Table, Text } from '../../../src';
import themeCss from '../../../src/theme.css?raw';

import {
  componentSources,
  indexTheme,
  tokensInSource,
  parseThemeTokens,
} from '../../utils';

const PREFIX = '../../../src/components/';

// Read from the sources themselves, as TokenReference reads theme.css, so a
// Tokens section changes with the component and is never listed by hand.
const files = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>(
      [
        '../../../src/components/**/*.{ts,tsx}',
        '!**/*.stories.tsx',
        '!**/*.test.{ts,tsx}',
      ],
      { query: '?raw', import: 'default', eager: true },
    ),
  ).map(([path, source]) => [path.slice(PREFIX.length), source]),
);
const theme = indexTheme(themeCss);
const themeTokens = parseThemeTokens(themeCss);

const TIER_ORDER = { component: 0, shared: 1, base: 2 };

// `of` is the component's directory under src/components, such as `button`
// or `skeleton`; a directory's subcomponents are part of it.
export function ComponentTokens({ of }: { of: string }) {
  const isDark = useDarkMode();
  const read = new Set(
    componentSources(files, of).flatMap(path => [
      ...tokensInSource(files[path], theme),
    ]),
  );
  const list = themeTokens
    .filter(token => read.has(token.name))
    .sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier]);

  if (list.length === 0) {
    return (
      <Text>
        It reads no tokens: style it through <Code size="sm">className</Code>.
      </Text>
    );
  }

  return (
    <Table
      className="sb-unstyled my-4 table-fixed"
      size="sm"
      striped={list.length > 5}
    >
      <thead>
        <tr>
          <th className="w-1/2">Token</th>
          <th className="w-1/6">Tier</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        {list.map(token => (
          <tr key={token.name}>
            <td>
              <Code size="sm">{token.name}</Code>
            </td>
            <td className="capitalize">{token.tier}</td>
            <td>
              <Code size="sm">{isDark ? token.dark : token.light}</Code>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
