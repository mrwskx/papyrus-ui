import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { BiBell } from 'react-icons/bi';
import { fn } from 'storybook/test';

import { Avatar } from '../../avatar';
import { Icon } from '../../icon';
import { Snackbar } from '../snackbar';

import { SnackbarItem } from './snackbar-item';
import type { SnackbarItemVariant } from './snackbar-item';

const VARIANTS: SnackbarItemVariant[] = [
  'primary',
  'secondary',
  'info',
  'success',
  'warning',
  'danger',
];

// Snackbar is fixed to a corner of the viewport and stacks its items. Pinned
// in place, each item renders where its story is, so items can be compared
// side by side and on the docs page. The padded layout below gives it the
// full width a fixed Snackbar gets from the viewport, capped by max-w-sm.
function InPlace({ children }: { children: ReactNode }) {
  return (
    <Snackbar
      placement="top"
      style={{ position: 'static', translate: 'none', marginInline: 'auto' }}
    >
      {children}
    </Snackbar>
  );
}

const BELL_ICON = (
  <Icon className="text-3xl">
    <BiBell />
  </Icon>
);

const AVATAR = (
  <Avatar size="md">
    <img alt="Profile" src="https://i.pravatar.cc/300" />
  </Avatar>
);

const meta = {
  title: 'Feedback/Snackbar/SnackbarItem',
  component: SnackbarItem,
  parameters: {
    layout: 'padded',
  },
  render: args => (
    <InPlace>
      <SnackbarItem {...args} />
    </InPlace>
  ),
  args: {
    message: 'Changes saved',
    children: 'Your profile is up to date.',
    variant: 'primary',
    dismissLabel: 'Dismiss',
    onDismiss: fn(),
    onActionClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'select',
      options: VARIANTS,
    },
    icon: {
      control: 'select',
      options: ['default', 'bell', 'avatar'],
      mapping: { default: undefined, bell: BELL_ICON, avatar: AVATAR },
    },
  },
} satisfies Meta<typeof SnackbarItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const Variants: Story = {
  render: args => (
    <div className="flex flex-col gap-3">
      {VARIANTS.map(variant => (
        <InPlace key={variant}>
          <SnackbarItem {...args} variant={variant} />
        </InPlace>
      ))}
    </div>
  ),
};

export const MessageOnly: Story = {
  args: {
    message: 'Link copied',
    children: undefined,
  },
};

export const WithAction: Story = {
  args: {
    message: 'Message archived',
    children: 'It moved to the Archive folder.',
    actionLabel: 'Undo',
  },
};

export const WithCustomIcon: Story = {
  args: {
    message: 'Reminder set',
    children: 'We will notify you at 9:00.',
    icon: BELL_ICON,
  },
};

export const WithAvatar: Story = {
  args: {
    message: 'Alex replied',
    children: 'Looks good, ship it.',
    icon: AVATAR,
  },
};

export const LongText: Story = {
  args: {
    message:
      'Your export of the quarterly report finished and is ready to download',
    children:
      'The file stays available for seven days in the Downloads section of your account.',
    actionLabel: 'Download',
  },
};
