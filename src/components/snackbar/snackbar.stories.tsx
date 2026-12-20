import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';

import { Button } from '@/components/button';

import { Snackbar } from './snackbar';
import type { SnackbarProps } from './snackbar';
import { SnackbarItem } from './snackbar-item';
import type { SnackbarItemVariant } from './snackbar-item';
import * as ItemStories from './snackbar-item/snackbar-item.stories';

const meta = {
  title: 'Feedback/Snackbar',
  component: Snackbar,
  subcomponents: { SnackbarItem },
  parameters: {
    layout: 'padded',
  },
  // Snackbar is fixed to the viewport. The transform makes this box the
  // containing block of fixed descendants instead, so the Snackbar keeps its
  // real width and placement inside the story, on the canvas and inline on
  // the docs page alike, where a separate frame would lose the theme toggle.
  decorators: [
    Story => (
      <div
        className="flex h-96 items-center justify-center overflow-hidden"
        style={{ transform: 'translateZ(0)' }}
      >
        <Story />
      </div>
    ),
  ],
  args: {
    placement: 'top-end',
  },
} satisfies Meta<typeof Snackbar>;

export default meta;

type Story = StoryObj<typeof meta>;

const AUTO_HIDE_DURATION = 3000;

const VARIANTS: SnackbarItemVariant[] = [
  'primary',
  'secondary',
  'info',
  'success',
  'warning',
  'danger',
];

// Each pushed item takes the next SnackbarItem story's args and the next
// variant, so pushing steps through every kind of item in a fixed order.
const ITEM_ARGS = [
  ItemStories.Basic.args,
  ItemStories.WithAction.args,
  ItemStories.MessageOnly.args,
  ItemStories.WithCustomIcon.args,
  ItemStories.WithAvatar.args,
];

interface PushedItem {
  id: number;
  props: (typeof ITEM_ARGS)[number];
  variant: SnackbarItemVariant;
}

export function Basic(args: SnackbarProps) {
  const [items, setItems] = useState<readonly PushedItem[]>([]);
  const pushed = useRef(0);

  const remove = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const push = () => {
    const index = pushed.current;
    pushed.current += 1;

    setItems(prev => [
      {
        id: index,
        props: ITEM_ARGS[index % ITEM_ARGS.length],
        variant: VARIANTS[index % VARIANTS.length],
      },
      ...prev,
    ]);
  };

  return (
    <>
      <Button onClick={push}>Push message</Button>

      <Snackbar {...args}>
        {items.map(({ id, props, variant }) => (
          <SnackbarItem
            {...ItemStories.default.args}
            {...props}
            key={id}
            autoHideDuration={AUTO_HIDE_DURATION}
            variant={variant}
            onDismiss={() => {
              remove(id);
            }}
            onHide={() => {
              remove(id);
            }}
          />
        ))}
      </Snackbar>
    </>
  );
}

// The snippet shows the state that pushes and removes items.
Basic.parameters = { docs: { source: { type: 'code' } } };

// A rendered snippet, which leads with the placement it demonstrates.
export const Placement: Story = {
  // Its own render: a story that is another's render resolves as the meta.
  render: args => Basic(args),
  args: {
    placement: 'bottom-start',
  },
};

export const Stacked: Story = {
  render: args => (
    <Snackbar {...args}>
      <SnackbarItem {...ItemStories.default.args} {...ItemStories.Basic.args} />
      <SnackbarItem
        {...ItemStories.default.args}
        {...ItemStories.WithAction.args}
        variant="secondary"
      />
      <SnackbarItem
        {...ItemStories.default.args}
        {...ItemStories.WithCustomIcon.args}
        variant="success"
      />
    </Snackbar>
  ),
};
