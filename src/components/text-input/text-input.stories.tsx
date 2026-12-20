import type { StoryFn } from '@storybook/react-vite';
import { BiInfoCircle, BiSearch } from 'react-icons/bi';

import { Icon } from '@/components/icon';
import type { InputBoxSize } from '@/components/input-box';
import { frame } from '../../../.storybook/utils';

import { TextInput } from './text-input';
import type { TextInputProps } from './text-input';

const sizes: InputBoxSize[] = ['sm', 'md', 'lg'];

export default {
  title: 'Inputs/TextInput',
  component: TextInput,
  decorators: [frame('w-64')],
  args: {
    label: 'First Name',
    defaultValue: 'Bob',
    placeholder: 'First Name',
  },
};

const Template: StoryFn<TextInputProps> = function Template(args) {
  return <TextInput {...args} />;
};

export const Basic = Template.bind({});

Basic.args = {
  id: 'text-input-basic',
};

export const Clearable = Template.bind({});

Clearable.args = {
  id: 'text-input-clearable',
  clearable: true,
};

export function Sizes(args: TextInputProps) {
  return (
    <>
      {sizes.map(size => (
        <TextInput
          key={size}
          {...args}
          id={`text-input-size-${size}`}
          size={size}
        />
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex flex-col gap-4')];

export function WithIcon(args: TextInputProps) {
  return (
    <>
      <TextInput
        {...args}
        id="text-input-with-start-icon"
        label="With Start Icon"
        startIcon={
          <Icon className="text-default">
            <BiSearch />
          </Icon>
        }
      />
      <TextInput
        {...args}
        endIcon={
          <Icon className="text-info">
            <BiInfoCircle />
          </Icon>
        }
        id="text-input-with-end-icon"
        label="With End Icon"
      />
    </>
  );
}

WithIcon.decorators = [frame('flex flex-col gap-4')];

export const Description = Template.bind({});

Description.args = {
  id: 'text-input-description',
  description: 'This is a description.',
};

export const Message = Template.bind({});

Message.args = {
  id: 'text-input-message',
  message: 'This is a message',
};

export const Invalid = Template.bind({});

Invalid.args = {
  id: 'text-input-invalid',
  invalid: true,
  message: 'Something went wrong',
};

export const Disabled = Template.bind({});

Disabled.args = {
  id: 'text-input-disabled',
  disabled: true,
};
