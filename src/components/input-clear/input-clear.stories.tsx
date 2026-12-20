import type { Meta } from '@storybook/react-vite';
import { useState } from 'react';

import { InputAction } from '@/components/input-action';
import { InputBox } from '@/components/input-box';
import { frame } from '../../../.storybook/utils';

import { InputClear } from './input-clear';
import type { InputClearProps } from './input-clear';

const meta: Meta = {
  title: 'Inputs/InputClear',
  component: InputClear,
  args: {
    label: 'Clear',
  },
  // The snippet shows the state that drives the clear button.
  parameters: { docs: { source: { type: 'code' } } },
};

export function Basic(args: InputClearProps) {
  const [value, setValue] = useState('Papyrus');

  return (
    <InputBox>
      <input
        aria-label="Name"
        className="input-base"
        value={value}
        onChange={e => {
          setValue(e.target.value);
        }}
      />
      {value && (
        <InputAction className="ms-1">
          <InputClear
            {...args}
            onClear={() => {
              setValue('');
            }}
          />
        </InputAction>
      )}
    </InputBox>
  );
}

Basic.decorators = [frame('w-64')];

export default meta;
