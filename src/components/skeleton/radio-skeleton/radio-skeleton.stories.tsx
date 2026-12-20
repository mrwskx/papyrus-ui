import type { Meta, StoryFn } from '@storybook/react-vite';

import { TextSkeleton } from '../text-skeleton';

import { RadioSkeleton } from './radio-skeleton';
import type { RadioSkeletonProps } from './radio-skeleton';

const meta: Meta<RadioSkeletonProps> = {
  title: 'Feedback/Skeleton/RadioSkeleton',
  component: RadioSkeleton,
  args: {
    // An array, not a fragment, so the snippet shows the children directly.
    children: [
      <TextSkeleton key="line-1" className="w-40" />,
      <TextSkeleton key="line-2" className="w-40" />,
    ],
  },
};

const Template: StoryFn<RadioSkeletonProps> = function Template(args) {
  return <RadioSkeleton {...args} />;
};

export const Basic = Template.bind({});

export default meta;
