import type { Meta, StoryFn } from '@storybook/react-vite';
import { BiStar } from 'react-icons/bi';

import { Heading } from '../heading';
import { Text } from '../text';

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
    <div className="flex items-center gap-4">
      {['size-4', 'size-5', 'size-6', 'size-9', 'size-12'].map(size => (
        <Icon key={size} {...args} className={size} />
      ))}
    </div>
  );
}

export function Inline(args: IconProps) {
  return (
    <div className="flex flex-col gap-2">
      <Heading level={3}>
        <Icon {...args} /> Starred
      </Heading>
      <Text>
        <Icon {...args} /> Starred
      </Text>
      <Text size="sm">
        <Icon {...args} /> Starred
      </Text>
    </div>
  );
}

export default meta;
