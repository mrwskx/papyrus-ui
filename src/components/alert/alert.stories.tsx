import type { Meta, StoryFn } from '@storybook/react-vite';
import { capitalize } from 'lodash';
import { BiBell } from 'react-icons/bi';

import { Avatar } from '@/components/avatar';
import { frame } from '../../../.storybook/utils';

import { Alert } from './alert';
import type { AlertProps, AlertVariant } from './alert';

const meta: Meta = {
  title: 'Feedback/Alert',
  component: Alert,
  decorators: [frame('w-80')],
  args: {
    variant: 'primary',
    message: 'Alert message',
    children: 'Alert description',
  },
};

const Template: StoryFn<AlertProps> = function Template(args) {
  return <Alert {...args} />;
};

export const Basic = Template.bind({});

const VARIANTS: AlertVariant[] = [
  'primary',
  'secondary',
  'info',
  'success',
  'warning',
  'danger',
];

export function Variants(args: AlertProps) {
  return (
    <>
      {VARIANTS.map(variant => (
        <Alert
          key={variant}
          {...args}
          message={`${capitalize(variant)} Alert`}
          variant={variant}
        />
      ))}
    </>
  );
}

Variants.decorators = [frame('flex flex-col gap-4')];

export const WithCloseButton = Template.bind({});

WithCloseButton.args = {
  onClose: () => {
    // Do nothing
  },
};

export const WithCustomIcon = Template.bind({});

WithCustomIcon.args = {
  icon: <BiBell />,
};

export const WithAvatar = Template.bind({});

WithAvatar.args = {
  icon: (
    <Avatar size="md">
      <img alt="Profile" src="https://i.pravatar.cc/300" />
    </Avatar>
  ),
};

export default meta;
