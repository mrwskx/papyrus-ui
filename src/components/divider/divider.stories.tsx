import type { Meta } from '@storybook/react-vite';

import { frame } from '../../../.storybook/utils';
import { Divider } from './divider';
import type { DividerProps } from './divider';

const meta: Meta = {
  title: 'Layout/Divider',
  component: Divider,
};

export function Basic(args: DividerProps) {
  return <Divider {...args} />;
}

Basic.decorators = [frame('w-80')];

export function Vertical(args: DividerProps) {
  return <Divider {...args} direction="vertical" />;
}

Vertical.decorators = [frame('flex h-48 justify-center')];

export default meta;
