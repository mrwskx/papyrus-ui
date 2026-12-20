import type { StoryFn } from '@storybook/react-vite';
import { BiInfoCircle, BiSearch } from 'react-icons/bi';

import { Icon } from '@/components/icon';
import type { InputBoxSize } from '@/components/input-box';
import { frame } from '../../../.storybook/utils';

import { TimeInput } from './time-input';
import type { TimeInputProps } from './time-input';

const sizes: InputBoxSize[] = ['sm', 'md', 'lg'];

export default {
  title: 'Inputs/TimeInput',
  component: TimeInput,
  decorators: [frame('w-64')],

  args: {
    label: 'Time',
    defaultValue: '12:30',
    placeholder: 'HH:MM',
  },
};

const Template: StoryFn<TimeInputProps> = function Template(args) {
  return <TimeInput {...args} />;
};

export const Basic = Template.bind({});

Basic.args = {
  id: 'time-input-basic',
};

export const Hour12 = Template.bind({});

Hour12.args = {
  id: 'time-input-hour12',
  hour12: true,
  defaultValue: '12:30',
};

export const Seconds = Template.bind({});

Seconds.args = {
  id: 'time-input-seconds',
  seconds: true,
  defaultValue: '12:30:45',
  placeholder: 'HH:MM:SS',
};

export function Sizes(args: TimeInputProps) {
  return (
    <>
      {sizes.map(size => (
        <TimeInput
          key={size}
          {...args}
          id={`time-input-size-${size}`}
          size={size}
        />
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex flex-col gap-4')];

export function WithIcon(args: TimeInputProps) {
  return (
    <>
      <TimeInput
        {...args}
        id="time-input-with-start-icon"
        label="With Start Icon"
        startIcon={
          <Icon className="text-default">
            <BiSearch />
          </Icon>
        }
      />

      <TimeInput
        {...args}
        endIcon={
          <Icon className="text-info">
            <BiInfoCircle />
          </Icon>
        }
        id="time-input-with-end-icon"
        label="With End Icon"
      />
    </>
  );
}

WithIcon.decorators = [frame('flex flex-col gap-4')];

export const Description = Template.bind({});

Description.args = {
  id: 'time-input-description',
  description: 'This is a description.',
};

export const Message = Template.bind({});

Message.args = {
  id: 'time-input-message',
  description: 'This is a message',
};

export const Invalid = Template.bind({});

Invalid.args = {
  id: 'time-input-invalid',
  invalid: true,
  description: 'Something went wrong',
};

export const Disabled = Template.bind({});

Disabled.args = {
  id: 'time-input-disabled',
  disabled: true,
};
