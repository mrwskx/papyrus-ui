import type { Meta, StoryFn } from '@storybook/react-vite';

import { frame } from '../../../../.storybook/utils';
import { InputSkeleton } from './input-skeleton';
import type { InputSkeletonProps } from './input-skeleton';

const meta: Meta<InputSkeletonProps> = {
  title: 'Feedback/Skeleton/InputSkeleton',
  component: InputSkeleton,
  decorators: [frame('w-96')],
  args: {
    size: 'md',
  },
};

const Template: StoryFn<InputSkeletonProps> = function Template(args) {
  return <InputSkeleton {...args} />;
};

export const Basic = Template.bind({});

export const SizeSm = Template.bind({});

SizeSm.args = {
  size: 'sm',
};

export const SizeLg = Template.bind({});

SizeLg.args = {
  size: 'lg',
};

export default meta;
