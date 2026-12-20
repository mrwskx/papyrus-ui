import type { Meta, StoryFn } from '@storybook/react-vite';

import { frame } from '../../../.storybook/utils';
import { OList } from './o-list';
import type { OListProps } from './o-list';

const meta: Meta = {
  title: 'Typography/OList',
  component: OList,
  decorators: [frame('min-w-0 sm:min-w-96')],
};

const Template: StoryFn<OListProps> = function Template(args) {
  return (
    <OList {...args}>
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
    </OList>
  );
};

export const Basic = Template.bind({});

export function WithCustomNumbering(args: OListProps) {
  return (
    <>
      {[
        'list-decimal',
        'list-[lower-roman]',
        'list-[lower-alpha]',
        'list-none',
      ].map(numbering => (
        <OList key={numbering} {...args} className={numbering}>
          <li>Item 1</li>
          <li>Item 2</li>
          <li>Item 3</li>
        </OList>
      ))}
    </>
  );
}

WithCustomNumbering.decorators = [frame('flex flex-col gap-4')];

export const SmallText = Template.bind({});

SmallText.args = {
  size: 'sm',
};

export const PrimaryFont = Template.bind({});

PrimaryFont.args = {
  fontVariant: 'primary',
};

export const SecondaryFont = Template.bind({});

SecondaryFont.args = {
  fontVariant: 'secondary',
};

export const BoldText = Template.bind({});

BoldText.args = {
  bold: true,
};

export default meta;
