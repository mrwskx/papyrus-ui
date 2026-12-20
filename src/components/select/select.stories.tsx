import type { StoryFn } from '@storybook/react-vite';
import { BiInfoCircle, BiSearch } from 'react-icons/bi';

import { Icon } from '@/components/icon';
import type { InputBoxSize } from '@/components/input-box';
import { frame } from '../../../.storybook/utils';

import { Select } from './select';
import type { SelectProps } from './select';

const SIZE_OPTIONS: InputBoxSize[] = ['sm', 'md', 'lg'];

const SELECT_OPTIONS = [
  'Choose a person',
  'Peter',
  'Louis',
  'Mag',
  'Chris',
  'Stewie',
  'Bryan',
];

export default {
  title: 'Inputs/Select',
  component: Select,
  decorators: [frame('w-64')],
  args: {
    label: 'Character',
    defaultValue: 0,
    children: SELECT_OPTIONS.map((val, idx) => (
      <option key={val} value={idx}>
        {val}
      </option>
    )),
  },
};

const Template: StoryFn<SelectProps> = function Template(args) {
  return <Select {...args} />;
};

export const Basic = Template.bind({});

Basic.args = {
  id: 'select-basic',
};

export const Multiple = Template.bind({});

Multiple.args = {
  id: 'select-multiple',
  defaultValue: [],
  multiple: true,
} as never;

export function Sizes(args: SelectProps) {
  return (
    <>
      {SIZE_OPTIONS.map(size => (
        <Select key={size} {...args} id={`select-size-${size}`} size={size}>
          {SELECT_OPTIONS.map((val, idx) => (
            <option key={val} value={idx}>
              {val}
            </option>
          ))}
        </Select>
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex flex-col gap-4')];

export function WithIcon(args: SelectProps) {
  return (
    <>
      <Select
        {...args}
        id="select-with-start-icon"
        label="With Start Icon"
        startIcon={
          <Icon className="text-default">
            <BiSearch />
          </Icon>
        }
      >
        {SELECT_OPTIONS.map((val, idx) => (
          <option key={val} value={idx}>
            {val}
          </option>
        ))}
      </Select>

      <Select
        {...args}
        endIcon={
          <Icon className="text-info">
            <BiInfoCircle />
          </Icon>
        }
        id="select-with-end-icon"
        label="With End Icon"
      >
        {SELECT_OPTIONS.map((val, idx) => (
          <option key={val} value={idx}>
            {val}
          </option>
        ))}
      </Select>
    </>
  );
}

WithIcon.decorators = [frame('flex flex-col gap-4')];

export const Description = Template.bind({});

Description.args = {
  id: 'select-description',
  description: 'This is a description',
};

export const Invalid = Template.bind({});

Invalid.args = {
  id: 'select-invalid',
  invalid: true,
  message: 'Something wend wrong',
};

export const Message = Template.bind({});

Message.args = {
  id: 'select-message',
  message: 'This is a message',
};

export const Disabled = Template.bind({});

Disabled.args = {
  id: 'select-disabled',
  disabled: true,
};
