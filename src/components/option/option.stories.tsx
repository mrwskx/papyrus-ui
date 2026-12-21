import type { Meta } from '@storybook/react-vite';

import { Surface } from '@/components/surface';

import { Option } from './option';
import type { OptionProps } from './option';

const meta: Meta = {
  title: 'Inputs/Option',
  component: Option,
};

export function Basic(args: OptionProps) {
  return (
    <Surface
      aria-label="Plan"
      as="ul"
      className="flex w-56 flex-col gap-1 p-1.5"
      role="listbox"
      variant="overlay"
    >
      <Option {...args} selected>
        Free
      </Option>
      <Option {...args} description="For small teams">
        Team
      </Option>
      <Option {...args} disabled>
        Enterprise
      </Option>
    </Surface>
  );
}

export default meta;
