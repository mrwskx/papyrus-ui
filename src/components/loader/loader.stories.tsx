import type { Meta, StoryFn } from '@storybook/react-vite';
import cn from 'classnames';

import { Text } from '@/components/text';
import { frame } from '../../../.storybook/utils';

import { Loader } from './loader';
import type { LoaderProps } from './loader';

const meta: Meta<LoaderProps> = {
  title: 'Feedback/Loader',
  component: Loader,
  args: {
    'aria-label': 'Loading',
    className: 'size-7.5',
    role: 'status',
  },
};

const Template: StoryFn<LoaderProps> = function Template(args) {
  return <Loader {...args} />;
};

export const Basic = Template.bind({});

export function Sizes(args: LoaderProps) {
  return (
    <>
      {['size-4', 'size-5', 'size-7.5', 'size-12'].map(size => (
        <Loader key={size} {...args} className={size} />
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex items-center gap-4')];

export function Colors(args: LoaderProps) {
  return (
    <>
      {['text-default', 'text-muted', 'text-primary', 'text-danger'].map(
        color => (
          <Loader key={color} {...args} className={cn('size-7.5', color)} />
        ),
      )}
    </>
  );
}

Colors.decorators = [frame('flex items-center gap-4')];

export function WithText() {
  return (
    <div className="flex items-center gap-2 text-muted" role="status">
      <Loader aria-hidden="true" />
      <Text as="span" size="sm">
        Loading results…
      </Text>
    </div>
  );
}

export default meta;
