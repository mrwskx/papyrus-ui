import { Markdown, useOf } from '@storybook/addon-docs/blocks';
import type { ArgTypes } from '@storybook/react-vite';

import { Code, Table, Text } from '../../../src';

type Of = Parameters<typeof useOf>[0];

// Reads the same docgen rows Storybook's <ArgTypes> block does (a bare
// component through extractArgTypes, a CSF meta through its argTypes), and
// renders them in a Papyrus table instead of Storybook's own.
function useArgTypes(of?: Of): ArgTypes {
  const resolved = useOf(of ?? 'meta', ['component', 'meta']);

  if (resolved.type === 'component') {
    const docs = resolved.projectAnnotations.parameters?.docs as
      { extractArgTypes?: (component: unknown) => ArgTypes } | undefined;

    return docs?.extractArgTypes?.(resolved.component) ?? {};
  }

  return resolved.preparedMeta.argTypes;
}

export function PropsTable({ of }: { of?: Of }) {
  const rows = Object.entries(useArgTypes(of)).filter(
    ([, argType]) => argType.table?.disable !== true,
  );

  // Docgen drops `children` when it narrows an inherited React prop, so a
  // part such as Dialog.Body has no rows; an empty table would read as
  // missing docs.
  if (rows.length === 0) {
    return (
      <Text>
        No props beyond <Code size="sm">children</Code>.
      </Text>
    );
  }

  return (
    // Striped from six rows, as the Table guidelines ask.
    <Table
      className="sb-unstyled my-4 table-fixed"
      size="sm"
      striped={rows.length > 5}
    >
      <thead>
        <tr>
          <th className="w-1/2">Prop</th>
          <th className="w-1/3">Type</th>
          <th>Default</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, argType]) => (
          <tr key={name}>
            <td>
              <Code size="sm">
                {typeof argType.type === 'object' && argType.type.required
                  ? `${name}*`
                  : name}
              </Code>
              {argType.description && (
                <div className="mt-1">
                  <Markdown>{argType.description}</Markdown>
                </div>
              )}
            </td>
            <td>
              <Code size="sm">{argType.table?.type?.summary ?? '—'}</Code>
            </td>
            <td>
              {argType.table?.defaultValue?.summary ? (
                <Code size="sm">{argType.table.defaultValue.summary}</Code>
              ) : (
                '—'
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
