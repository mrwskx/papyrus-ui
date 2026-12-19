import { useDarkMode } from 'storybook-dark-mode';

import { Code, Table } from '../src';

import type { ThemeToken, ThemeTokenTier } from './theme-tokens';

function readTokens(): ThemeToken[] {
  return JSON.parse(process.env.PAPYRUS_TOKENS ?? '[]') as ThemeToken[];
}

const TIER_LABEL: Record<ThemeTokenTier, string> = {
  base: 'Base',
  shared: 'Shared',
  component: 'Component',
};

// Reads theme.css through theme-tokens.ts (main.ts injects the result as
// PAPYRUS_TOKENS), so this table can never drift from a hand-copied value.
export function TokenReference() {
  const isDark = useDarkMode();
  const tokens = readTokens();

  return (
    <Table size="sm">
      <thead>
        <tr>
          <th>Token</th>
          <th>Tier</th>
          <th>Component</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        {tokens.map(token => (
          <tr key={token.name}>
            <td>
              <Code size="sm">{token.name}</Code>
            </td>
            <td>{TIER_LABEL[token.tier]}</td>
            <td>{token.component ?? '—'}</td>
            <td>
              <Code size="sm">{isDark ? token.dark : token.light}</Code>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
