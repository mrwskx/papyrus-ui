import type { Meta, StoryFn } from '@storybook/react-vite';

import { frame } from '../../../../.storybook/utils';
import { RangeSkeleton } from './range-skeleton';
import type { RangeSkeletonProps } from './range-skeleton';

const meta: Meta<RangeSkeletonProps> = {
  title: 'Feedback/Skeleton/RangeSkeleton',
  component: RangeSkeleton,
  decorators: [frame('w-80')],
};

const Template: StoryFn<RangeSkeletonProps> = function Template(args) {
  return <RangeSkeleton {...args} />;
};

export const Basic = Template.bind({});

export default meta;
