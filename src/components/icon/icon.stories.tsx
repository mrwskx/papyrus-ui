import type { Meta, StoryFn } from '@storybook/react-vite';
import { BiStar } from 'react-icons/bi';

import { Heading } from '@/components/heading';
import { Text } from '@/components/text';
import { frame } from '../../../.storybook/utils';

import { Icon } from './icon';
import type { IconProps } from './icon';

const meta: Meta<IconProps> = {
  title: 'Data Display/Icon',
  component: Icon,
  args: {
    children: <BiStar />,
  },
};

const Template: StoryFn<IconProps> = function Template(args) {
  return <Icon {...args} />;
};

export const Basic = Template.bind({});

export function Sizes(args: IconProps) {
  return (
    <>
      <Icon {...args} className="size-4" />
      <Icon {...args} className="size-5" />
      <Icon {...args} className="size-6" />
      <Icon {...args} className="size-9" />
      <Icon {...args} className="size-12" />
    </>
  );
}

Sizes.decorators = [frame('flex items-center gap-4')];

export function Inline(args: IconProps) {
  return (
    <>
      <Heading level={3}>
        <Icon {...args} /> Starred
      </Heading>
      <Text>
        <Icon {...args} /> Starred
      </Text>
      <Text size="sm">
        <Icon {...args} /> Starred
      </Text>
    </>
  );
}

Inline.decorators = [frame('flex flex-col gap-2')];

export default meta;
