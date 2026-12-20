import type { Meta } from '@storybook/react-vite';

import { frame } from '../../../.storybook/utils';
import { InputBox } from './input-box';
import type { InputBoxProps } from './input-box';

const meta: Meta = {
  title: 'Inputs/InputBox',
  component: InputBox,
};

export function Basic(args: InputBoxProps) {
  return (
    <InputBox {...args}>
      <input aria-label="Search" className="input-base" placeholder="Search" />
    </InputBox>
  );
}

Basic.decorators = [frame('w-64')];

export default meta;
