import type { Meta, StoryFn } from '@storybook/react-vite';

import { TextSkeleton } from '../text-skeleton';

import { CheckboxSkeleton } from './checkbox-skeleton';
import type { CheckboxSkeletonProps } from './checkbox-skeleton';

const meta: Meta<CheckboxSkeletonProps> = {
  title: 'Feedback/Skeleton/CheckboxSkeleton',
  component: CheckboxSkeleton,
  args: {
    // An array, not a fragment, so the snippet shows the children directly.
    children: [
      <TextSkeleton key="line-1" className="w-40" />,
      <TextSkeleton key="line-2" className="w-40" />,
    ],
  },
};

const Template: StoryFn<CheckboxSkeletonProps> = function Template(args) {
  return <CheckboxSkeleton {...args} />;
};

export const Basic = Template.bind({});

export default meta;
