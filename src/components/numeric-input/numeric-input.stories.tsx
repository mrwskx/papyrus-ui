import type { StoryFn } from '@storybook/react-vite';
import { capitalize } from 'lodash';
import { BiInfoCircle, BiSolidPurchaseTag } from 'react-icons/bi';

import { Icon } from '@/components/icon';
import type { InputBoxSize } from '@/components/input-box';
import { frame } from '../../../.storybook/utils';

import { NumericInput } from './numeric-input';
import type { NumericInputProps } from './numeric-input';

const sizes: InputBoxSize[] = ['sm', 'md', 'lg'];

export default {
  title: 'Inputs/NumericInput',
  component: NumericInput,
  decorators: [frame('w-64')],

  args: {
    label: 'Max Price',
    allowNegative: false,
    decimalScale: 2,
    defaultValue: 1999,
    fixedDecimalScale: true,
    placeholder: '$ 0.00',
    prefix: '$ ',
    thousandSeparator: true,
  },
};

const Template: StoryFn<NumericInputProps> = function Template(args) {
  return <NumericInput {...args} />;
};

export const Basic = Template.bind({});

export function Sizes(args: NumericInputProps) {
  return (
    <>
      {sizes.map(size => (
        <NumericInput
          key={size}
          {...args}
          id={`numeric-input-size-${size}`}
          label={capitalize(size)}
          size={size}
        />
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex flex-col gap-4')];

export function WithIcon(args: NumericInputProps) {
  return (
    <>
      <NumericInput
        {...args}
        id="numeric-input-with-start-icon"
        label="With Start Icon"
        startIcon={
          <Icon className="text-default">
            <BiSolidPurchaseTag name="purchase-tag" />
          </Icon>
        }
      />

      <NumericInput
        {...args}
        endIcon={
          <Icon className="text-info">
            <BiInfoCircle />
          </Icon>
        }
        id="numeric-input-with-end-icon"
        label="With End Icon"
      />
    </>
  );
}

WithIcon.decorators = [frame('flex flex-col gap-4')];

export const Description = Template.bind({});

Description.args = {
  id: 'numeric-input-description',
  description: 'This is a description.',
};

export const Message = Template.bind({});

Message.args = {
  id: 'numeric-input-message',
  message: 'This is a message',
};

export const Invalid = Template.bind({});

Invalid.args = {
  id: 'numeric-input-invalid',
  invalid: true,
};

export const Disabled = Template.bind({});

Disabled.args = {
  id: 'numeric-input-disabled',
  disabled: true,
};
