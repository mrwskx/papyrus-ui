import type { Meta } from '@storybook/react-vite';

import { Divider } from './divider';
import type { DividerProps } from './divider';

const meta: Meta = {
  title: 'Layout/Divider',
  component: Divider,
};

export function Basic(args: DividerProps) {
  return (
    <div className="w-80">
      <Divider {...args} />
    </div>
  );
}

export function Vertical(args: DividerProps) {
  return (
    <div className="flex h-48 justify-center">
      <Divider {...args} direction="vertical" />
    </div>
  );
}

export default meta;
