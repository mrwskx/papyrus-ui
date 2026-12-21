import type { StoryFn } from '@storybook/react-vite';
import { capitalize, toUpper } from 'lodash';
import { BiCheck, BiStar, BiTag } from 'react-icons/bi';

import { Surface } from '@/components/surface';

import { frame } from '../../../.storybook/utils';
import { Tag } from './tag';
import type { TagProps, TagSize, TagVariant } from './tag';

const sizes: TagSize[] = ['sm', 'md', 'lg'];

const variants: TagVariant[] = [
  'primary',
  'secondary',
  'tertiary',
  'info',
  'success',
  'warning',
  'danger',
  'ghost',
];

export default {
  title: 'Data Display/Tag',
  component: Tag,

  args: {
    children: 'tag title',
  },
};

const Template: StoryFn<TagProps> = function Template(args) {
  return <Tag {...args} />;
};

export const Basic = Template.bind({});

export function Sizes(args: TagProps) {
  return (
    <>
      {sizes.map(size => (
        <Tag key={size} {...args} size={size}>
          {toUpper(size)}
        </Tag>
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex flex-wrap items-center gap-2')];

export function Variants(args: TagProps) {
  return (
    <>
      {variants
        .filter(variant => variant !== 'ghost')
        .map(variant => (
          <Tag key={variant} {...args} variant={variant}>
            {capitalize(variant)}
          </Tag>
        ))}
      <Surface className="p-2" variant="emphasis">
        <Tag {...args}>Ghost</Tag>
      </Surface>
    </>
  );
}

Variants.decorators = [frame('flex flex-wrap items-center gap-2')];

export const Rounded = Template.bind({});

Rounded.args = {
  rounded: true,
};

export const Clickable = Template.bind({});

Clickable.args = {
  onClick: () => {
    // do nothing
  },
  children: 'Clickable Tag',
};

export const WithIcon = Template.bind({});

WithIcon.args = {
  icon: <BiTag />,
  children: 'Tag with Icon',
};

export const WithIconAndClickable = Template.bind({});

WithIconAndClickable.args = {
  icon: <BiStar />,
  onClick: () => {
    // do nothing
  },
  children: 'Clickable with Icon',
};

export const Removable = Template.bind({});

Removable.args = {
  onRemove: () => {
    // do nothing
  },
  children: 'Removable Tag',
};

export const Disabled = Template.bind({});

Disabled.args = {
  disabled: true,
  onRemove: () => {
    // do nothing
  },
  onClick: () => {
    // do nothing
  },
  children: 'Disabled Tag',
};

export function AllVariantsWithIcons(args: TagProps) {
  return (
    <>
      {variants
        .filter(variant => variant !== 'ghost')
        .map(variant => (
          <Tag key={variant} {...args} icon={<BiCheck />} variant={variant}>
            {toUpper(variant)}
          </Tag>
        ))}
      <Surface className="p-2" variant="emphasis">
        <Tag {...args} icon={<BiCheck />}>
          GHOST
        </Tag>
      </Surface>
    </>
  );
}

AllVariantsWithIcons.decorators = [frame('flex flex-wrap items-center gap-2')];

export function AllSizesWithIcons(args: TagProps) {
  return (
    <>
      {sizes.map(size => (
        <Tag key={size} {...args} icon={<BiStar />} size={size}>
          {toUpper(size)}
        </Tag>
      ))}
    </>
  );
}

AllSizesWithIcons.decorators = [frame('flex flex-wrap items-center gap-2')];

export const RemovableAndClickable = Template.bind({});

RemovableAndClickable.args = {
  onClick: () => {
    alert('Tag clicked!');
  },
  onRemove: () => {
    alert('Tag removed!');
  },
  children: 'Removable & Clickable',
};

export function InteractiveExamples(args: TagProps) {
  return (
    <>
      <Tag
        {...args}
        icon={<BiCheck />}
        onClick={() => {
          alert('Clicked!');
        }}
      >
        Clickable
      </Tag>
      <Tag
        {...args}
        icon={<BiStar />}
        onRemove={() => {
          alert('Removed!');
        }}
      >
        Removable
      </Tag>
      <Tag
        {...args}
        icon={<BiTag />}
        onClick={() => {
          alert('Clicked!');
        }}
        onRemove={() => {
          alert('Removed!');
        }}
      >
        Both
      </Tag>
    </>
  );
}

// Handlers render as anonymous functions in a generated snippet.
InteractiveExamples.parameters = { docs: { source: { type: 'code' } } };

InteractiveExamples.decorators = [frame('flex flex-wrap gap-2')];

export function AllInteractiveCombinations(args: TagProps) {
  return (
    <>
      <Tag
        {...args}
        onClick={() => {
          alert('Basic click!');
        }}
      >
        Clickable Only
      </Tag>
      <Tag
        {...args}
        onRemove={() => {
          alert('Basic remove!');
        }}
      >
        Removable Only
      </Tag>
      <Tag
        {...args}
        onClick={() => {
          alert('Click!');
        }}
        onRemove={() => {
          alert('Remove!');
        }}
      >
        Clickable & Removable
      </Tag>
      <Tag
        {...args}
        icon={<BiCheck />}
        onClick={() => {
          alert('Icon click!');
        }}
      >
        Clickable with Icon
      </Tag>
      <Tag
        {...args}
        icon={<BiStar />}
        onRemove={() => {
          alert('Icon remove!');
        }}
      >
        Removable with Icon
      </Tag>
      <Tag
        {...args}
        icon={<BiTag />}
        onClick={() => {
          alert('Icon click!');
        }}
        onRemove={() => {
          alert('Icon remove!');
        }}
      >
        Both with Icon
      </Tag>
      <Tag
        {...args}
        icon={<BiCheck />}
        variant="success"
        onClick={() => {
          alert('Success click!');
        }}
        onRemove={() => {
          alert('Success remove!');
        }}
      >
        Success
      </Tag>
      <Tag
        {...args}
        icon={<BiStar />}
        variant="warning"
        onClick={() => {
          alert('Warning click!');
        }}
        onRemove={() => {
          alert('Warning remove!');
        }}
      >
        Warning
      </Tag>
      <Tag
        {...args}
        icon={<BiTag />}
        variant="danger"
        onClick={() => {
          alert('Danger click!');
        }}
        onRemove={() => {
          alert('Danger remove!');
        }}
      >
        Danger
      </Tag>
    </>
  );
}

AllInteractiveCombinations.parameters = { docs: { source: { type: 'code' } } };

AllInteractiveCombinations.decorators = [frame('flex flex-wrap gap-2')];
