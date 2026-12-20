import type { CSSProperties } from 'react';
import { useDarkMode } from 'storybook-dark-mode';

import { Code, Heading, Table } from '../../../src';
import themeCss from '../../../src/theme.css?raw';

import { isColor, parseThemeTokens } from '../../utils';
import type { ThemeToken, ThemeTokenTier } from '../../utils';

// Parsed in the browser from theme.css itself, so Vite reloads the tables on
// every theme.css edit and no value is ever copied by hand.
const tokens = parseThemeTokens(themeCss);

const SHARED_GROUP_LABEL: Record<string, string> = {
  bg: 'Background',
  fg: 'Foreground',
  'inset-shadow': 'Inset shadow',
};

function groupLabel(group: string): string {
  return SHARED_GROUP_LABEL[group] ?? group[0].toUpperCase() + group.slice(1);
}

function groupBy(list: ThemeToken[]): Map<string, ThemeToken[]> {
  const groups = new Map<string, ThemeToken[]>();

  for (const token of list) {
    groups.set(token.group, [...(groups.get(token.group) ?? []), token]);
  }

  return groups;
}

// A color value leads with a swatch of the color it resolves to in the theme
// shown, references and mixes included. Code takes text only, so the swatch is
// its ::before.
function TokenValue({ value }: { value: string }) {
  if (!isColor(value, tokens)) {
    return <Code size="sm">{value}</Code>;
  }

  return (
    <Code
      className="before:mr-1.5 before:inline-block before:size-[1em] before:rounded-[2px] before:border before:border-default before:bg-(--swatch) before:align-[-0.15em]"
      size="sm"
      style={{ '--swatch': value } as CSSProperties}
    >
      {value}
    </Code>
  );
}

function TokenTable({
  list,
  showComponent,
}: {
  list: ThemeToken[];
  showComponent?: boolean;
}) {
  const isDark = useDarkMode();

  return (
    // Fixed widths line the Value column up across the stacked tables;
    // sb-unstyled keeps Storybook's docs table styles off Papyrus's own.
    <Table className="sb-unstyled table-fixed" size="sm" striped>
      <thead>
        <tr>
          <th className={showComponent ? 'w-1/3' : 'w-1/2'}>Token</th>
          {showComponent && <th className="w-1/6">Component</th>}
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        {list.map(token => (
          <tr key={token.name}>
            <td>
              <Code size="sm">{token.name}</Code>
            </td>
            {showComponent && <td>{token.component}</td>}
            <td>
              <TokenValue value={isDark ? token.dark : token.light} />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

// One table per hue (base) or property (shared); component tokens are too few
// per component to split, so they share one table with a Component column.
export function TokenReference({ tier }: { tier: ThemeTokenTier }) {
  const list = tokens.filter(token => token.tier === tier);

  if (tier === 'component') {
    return <TokenTable list={list} showComponent />;
  }

  return Array.from(groupBy(list), ([group, groupTokens]) => (
    <section key={group} className="my-6 first:mt-0">
      {/* An h4 in the outline, set one step smaller so it reads under the h3 tier. */}
      <Heading as="h4" className="sb-unstyled mb-2" level={5}>
        {groupLabel(group)}
      </Heading>
      <TokenTable list={groupTokens} />
    </section>
  ));
}
