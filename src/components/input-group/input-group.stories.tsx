import type { Meta } from '@storybook/react-vite';

import { InputBox } from '@/components/input-box';
import { frame } from '../../../.storybook/utils';

import { InputGroup } from './input-group';
import type { InputGroupProps } from './input-group';

const meta: Meta = {
  title: 'Inputs/InputGroup',
  component: InputGroup,
  args: {
    description: 'Where we send the receipt.',
    label: 'Email',
    message: 'We never share it.',
  },
};

export function Basic({ invalid, ...args }: InputGroupProps) {
  return (
    <InputGroup {...args} htmlFor="input-group-basic" invalid={invalid}>
      <InputBox invalid={invalid}>
        <input className="input-base" id="input-group-basic" type="email" />
      </InputBox>
    </InputGroup>
  );
}

Basic.decorators = [frame('w-64')];

export default meta;
