import type { StoryFn } from '@storybook/react-vite';

import { frame } from '../../../.storybook/utils';
import { Table } from './table';
import type { TableProps, TableSize } from './table';

const sizes: TableSize[] = ['sm', 'md', 'lg'];

export default {
  title: 'Data Display/Table',
  component: Table,
  args: {
    // An array, not a fragment, so the snippet shows the rows directly.
    children: [
      <thead key="head">
        <tr>
          <th>Header 1</th>
          <th>Header 2</th>
          <th>Header 3</th>
        </tr>
      </thead>,
      <tbody key="body">
        <tr>
          <td>Data 1</td>
          <td>Data 2</td>
          <td>Data 3</td>
        </tr>
        <tr>
          <td>Data 4</td>
          <td>Data 5</td>
          <td>Data 6</td>
        </tr>
      </tbody>,
    ],
  },
};

const Template: StoryFn<TableProps> = function Template(args) {
  return <Table {...args} />;
};

export const Basic = Template.bind({});

export function Sizes(args: TableProps) {
  return (
    <>
      {sizes.map(size => (
        <Table key={size} {...args} size={size} />
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex flex-col gap-6')];

export const Striped = Template.bind({});

Striped.args = {
  striped: true,
};

export const Bordered = Template.bind({});

Bordered.args = {
  bordered: true,
};
