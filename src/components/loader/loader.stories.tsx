import type { Meta, StoryFn } from '@storybook/react-vite';
import cn from 'classnames';

import { Text } from '../text';

import { Loader } from './loader';
import type { LoaderProps } from './loader';

const meta: Meta<LoaderProps> = {
  title: 'Feedback/Loader',
  component: Loader,
  args: {
    'aria-label': 'Loading',
    className: 'text-3xl',
    role: 'status',
  },
};

const Template: StoryFn<LoaderProps> = function Template(args) {
  return <Loader {...args} />;
};

export const Basic = Template.bind({});

export function Sizes(args: LoaderProps) {
  return (
    <div className="flex items-center gap-4">
      {['text-md', 'text-xl', 'text-3xl', 'text-5xl'].map(size => (
        <Loader key={size} {...args} className={size} />
      ))}
    </div>
  );
}

export function Colors(args: LoaderProps) {
  return (
    <div className="flex items-center gap-4">
      {['text-default', 'text-muted', 'text-primary', 'text-danger'].map(
        color => (
          <Loader key={color} {...args} className={cn('text-3xl', color)} />
        ),
      )}
    </div>
  );
}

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
