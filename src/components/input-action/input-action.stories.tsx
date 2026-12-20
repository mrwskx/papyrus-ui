import type { Meta } from '@storybook/react-vite';
import { BiSearch } from 'react-icons/bi';

import { InputBox } from '@/components/input-box';
import { frame } from '../../../.storybook/utils';

import { InputAction } from './input-action';
import type { InputActionProps } from './input-action';

const meta: Meta = {
  title: 'Inputs/InputAction',
  component: InputAction,
};

export function Basic(args: InputActionProps) {
  return (
    <InputBox>
      <InputAction {...args} className="me-1">
        <BiSearch aria-hidden="true" />
      </InputAction>
      <input aria-label="Search" className="input-base" placeholder="Search" />
    </InputBox>
  );
}

Basic.decorators = [frame('w-64')];

export default meta;
