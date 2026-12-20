import type { StoryFn } from '@storybook/react-vite';
import { BiInfoCircle, BiSearch } from 'react-icons/bi';

import { Icon } from '@/components/icon';
import type { InputBoxSize } from '@/components/input-box';
import { frame } from '../../../.storybook/utils';

import { Textarea } from './textarea';
import type { TextareaProps } from './textarea';

const meta = {
  title: 'Inputs/Textarea',
  component: Textarea,
  decorators: [frame('w-64')],

  args: {
    label: 'Bio',
    rows: 3,
    defaultValue: 'Frontend developer at OSS',
    placeholder: 'Tell about yourself',
  },
};

const sizes: InputBoxSize[] = ['sm', 'md', 'lg'];

const Template: StoryFn<TextareaProps> = function Template(args) {
  return <Textarea {...args} />;
};

export const Basic = Template.bind({});

Basic.args = {
  id: 'textarea-basic',
};

export function Sizes(args: TextareaProps) {
  return (
    <>
      {sizes.map(size => (
        <Textarea
          key={size}
          {...args}
          id={`textarea-size-${size}`}
          size={size}
        />
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex flex-col gap-4')];

export function WithIcon(args: TextareaProps) {
  return (
    <>
      <Textarea
        {...args}
        id="textarea-with-start-icon"
        label="With Start Icon"
        startIcon={
          <Icon className="text-default">
            <BiSearch />
          </Icon>
        }
      />

      <Textarea
        {...args}
        endIcon={
          <Icon className="text-info">
            <BiInfoCircle />
          </Icon>
        }
        id="textarea-with-end-icon"
        label="With End Icon"
      />
    </>
  );
}

WithIcon.decorators = [frame('flex flex-col gap-4')];

export const Description = Template.bind({});

Description.args = {
  id: 'textarea-description',
  description: 'This is a description.',
};

export const Message = Template.bind({});

Message.args = {
  id: 'textarea-message',
  message: 'This is a message',
};

export const Invalid = Template.bind({});

Invalid.args = {
  id: 'textarea-invalid',
  invalid: true,
  message: 'Something went wrong',
};

export const Disabled = Template.bind({});

Disabled.args = {
  id: 'textarea-disabled',
  disabled: true,
};

export default meta;
