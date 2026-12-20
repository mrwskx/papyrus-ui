import type { Meta, StoryFn } from '@storybook/react-vite';
import { forwardRef } from 'react';
import { BiInfoCircle, BiSearch } from 'react-icons/bi';

import { Icon } from '@/components/icon';
import type { InputBoxSize } from '@/components/input-box';
import { Option } from '@/components/option';
import { frame } from '../../../.storybook/utils';

import { Autocomplete } from './autocomplete';
import type { AutocompleteProps, OptionComponentProps } from './autocomplete';

const SIZE_OPTIONS: InputBoxSize[] = ['sm', 'md', 'lg'];

const OPTIONS_LIST = ['Peter', 'Louis', 'Mag', 'Chris', 'Stewie', 'Bryan'];

const meta: Meta<typeof Autocomplete> = {
  title: 'Inputs/Autocomplete',
  component: Autocomplete,
  decorators: [frame('min-h-[256px] w-64')],
  args: {
    label: 'Character',
    placeholder: 'Type to search',
  },
};

const Template: StoryFn<AutocompleteProps> = function Template(args) {
  return <Autocomplete {...args} options={OPTIONS_LIST} />;
};

export const Basic = Template.bind({
  id: 'autocomplete-basic',
});

export const Multiple = Template.bind({});

Multiple.args = {
  id: 'autocomplete-multiple',
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  multiple: true,
  defaultValue: ['Chris', 'Bryan'],
};

export const Description = Template.bind({});

Description.args = {
  id: 'autocomplete-description',
  description: 'This is a description.',
};

export const Message = Template.bind({});

Message.args = {
  id: 'autocomplete-message',
  message: 'Just a hint',
};

export const Invalid = Template.bind({});

Invalid.args = {
  id: 'autocomplete-invalid',
  invalid: true,
  message: 'Something went wrong',
};

export const Disabled = Template.bind({});

Disabled.args = {
  id: 'autocomplete-disabled',
  disabled: true,
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  multiple: true,
  value: ['Chris', 'Bryan'],
};

export function Sizes(args: AutocompleteProps) {
  return (
    <>
      {SIZE_OPTIONS.map(size => (
        <Autocomplete
          key={size}
          {...args}
          id={`autocomplete-size-${size}`}
          options={OPTIONS_LIST}
          size={size}
        />
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex min-h-[384px] flex-col gap-4')];

export function WithIcon(args: AutocompleteProps) {
  return (
    <>
      <Autocomplete
        {...args}
        id="autocomplete-with-start-icon"
        label="With Start Icon"
        options={OPTIONS_LIST}
        startIcon={
          <Icon className="text-default">
            <BiSearch />
          </Icon>
        }
      />

      <Autocomplete
        {...args}
        endIcon={
          <Icon className="text-info">
            <BiInfoCircle />
          </Icon>
        }
        id="autocomplete-with-end-icon"
        label="With End Icon"
        options={OPTIONS_LIST}
      />
    </>
  );
}

WithIcon.decorators = [frame('flex min-h-[384px] flex-col gap-4')];

interface Character {
  name: string;
  role: string;
}

const CHARACTERS: Character[] = [
  { name: 'Peter', role: 'Father' },
  { name: 'Louis', role: 'Mother' },
  { name: 'Chris', role: 'Son' },
  { name: 'Stewie', role: 'Baby' },
];

// Autocomplete passes the option's ref through, so keyboard navigation can
// reach it.
const CharacterOption = forwardRef<
  HTMLAnchorElement,
  OptionComponentProps<Character>
>(({ option, ...props }, ref) => (
  <Option ref={ref} {...props} description={option.role} />
));

CharacterOption.displayName = 'CharacterOption';

export function CustomOption(args: AutocompleteProps<Character>) {
  return (
    <Autocomplete
      {...args}
      OptionComponent={CharacterOption}
      getLabel={character => character.name}
      id="autocomplete-custom-option"
      options={CHARACTERS}
    />
  );
}

export default meta;
