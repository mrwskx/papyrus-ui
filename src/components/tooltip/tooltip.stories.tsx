import type { Meta, StoryFn } from '@storybook/react-vite';

import { Button } from '@/components/button';

import { Tooltip } from './tooltip';
import type { TooltipProps } from './tooltip';

const meta: Meta<TooltipProps> = {
  title: 'Feedback/Tooltip',
  component: Tooltip,
  args: {
    title: 'This is a tooltip',
    children: <Button>Hover me</Button>,
  },
};

const Template: StoryFn<TooltipProps> = function Template(args) {
  return <Tooltip {...args} />;
};

export const Basic = Template.bind({});

export const Placement = Template.bind({});

Placement.args = {
  placement: 'right',
};

export const OpenControlled = Template.bind({});

OpenControlled.args = {
  title: 'Controlled open tooltip',
  isOpen: true,
};

export const TriggerOnFocus = Template.bind({});

TriggerOnFocus.args = {
  title: 'Shown when the button has keyboard focus',
  trigger: 'focus',
  children: <Button>Tab to me</Button>,
};

const LONG_TITLE =
  'Archived projects stay searchable, but nobody can edit them until an owner restores them.';

export const LongTitle = Template.bind({});

LongTitle.args = {
  title: LONG_TITLE,
  isOpen: true,
};

export const CustomMaxWidth = Template.bind({});

CustomMaxWidth.args = {
  title: LONG_TITLE,
  className: '[--pp-tooltip-max-width:24rem]',
  isOpen: true,
};

export default meta;
