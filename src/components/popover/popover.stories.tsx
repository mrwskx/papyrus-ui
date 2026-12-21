import type { Meta, StoryFn } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Surface } from '@/components/surface';
import { Text } from '@/components/text';

import { Popover } from './popover';
import type { PopoverProps } from './popover';

const meta: Meta<PopoverProps> = {
  title: 'Feedback/Popover',
  component: Popover,
  args: {
    placement: 'bottom',
    role: 'dialog',
    trigger: 'click',
  },
};

const ARROW_WIDTH = 12;
const ARROW_HEIGHT = 6;

const Template: StoryFn<PopoverProps> = function Template(args) {
  return (
    <Popover {...args}>
      <Popover.Trigger>
        <Button>Open popover</Button>
      </Popover.Trigger>
      <Popover.Content>
        <Surface className="w-max max-w-64 p-3" variant="overlay">
          <Text as="div" size="sm">
            Popovers hold content that relates to the element that opens them.
          </Text>
        </Surface>
      </Popover.Content>
    </Popover>
  );
};

export const Basic = Template.bind({});

export const Placement = Template.bind({});

Placement.args = {
  placement: 'right',
  offset: 8,
};

export const TriggerOnHover = Template.bind({});

TriggerOnHover.args = {
  trigger: ['hover', 'focus'],
};

export function OpenControlled(args: PopoverProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover {...args} isOpen={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger>
        <Button
          onClick={() => {
            setIsOpen(open => !open);
          }}
        >
          {isOpen ? 'Close popover' : 'Open popover'}
        </Button>
      </Popover.Trigger>
      <Popover.Content>
        <Surface className="w-max max-w-64 p-3" variant="overlay">
          <Text as="div" size="sm">
            This popover opens and closes through its isOpen prop.
          </Text>
        </Surface>
      </Popover.Content>
    </Popover>
  );
}

// The snippet shows the state behind `isOpen`.
OpenControlled.parameters = { docs: { source: { type: 'code' } } };

export function WithArrow(args: PopoverProps) {
  return (
    <Popover {...args} arrowPadding={4} offset={ARROW_HEIGHT + 4}>
      <Popover.Trigger>
        <Button>Open popover</Button>
      </Popover.Trigger>
      <Popover.Content>
        <Surface className="w-max max-w-64 p-3" variant="overlay">
          <Text as="div" size="sm">
            The arrow points at the trigger and follows the placement.
          </Text>
          <Popover.Arrow
            className="fill-overlay"
            height={ARROW_HEIGHT}
            width={ARROW_WIDTH}
          />
        </Surface>
      </Popover.Content>
    </Popover>
  );
}

export default meta;
