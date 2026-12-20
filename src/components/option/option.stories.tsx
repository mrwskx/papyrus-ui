import type { Meta } from '@storybook/react-vite';

import { Listbox } from '@/components/listbox';

import { Option } from './option';
import type { OptionProps } from './option';

const meta: Meta = {
  title: 'Inputs/Option',
  component: Option,
};

export function Basic(args: OptionProps) {
  return (
    <Listbox aria-label="Plan" className="w-56" role="listbox">
      <Option {...args} selected>
        Free
      </Option>
      <Option {...args} description="For small teams">
        Team
      </Option>
      <Option {...args} disabled>
        Enterprise
      </Option>
    </Listbox>
  );
}

export default meta;
