import type { Meta, StoryFn } from '@storybook/react-vite';
import { capitalize } from 'lodash';

import { frame } from '../../../.storybook/utils';
import { Heading } from './heading';
import type { HeadingLevel, HeadingProps, HeadingFontVariant } from './heading';

const meta: Meta = {
  title: 'Typography/Heading',
  component: Heading,
};

const levels: HeadingLevel[] = [1, 2, 3, 4, 5, 6];

const variants: HeadingFontVariant[] = ['primary', 'secondary'];

const Template: StoryFn<HeadingProps> = function Template(args) {
  return <Heading {...args} />;
};

export const Basic = Template.bind({});

Basic.args = {
  children: 'This is a heading',
};

export function VariantsAndSizes(args: HeadingProps) {
  return (
    <>
      {variants.map(variant =>
        levels.map(level => (
          <Heading
            key={`${variant}-${level}`}
            {...args}
            as="div"
            className="whitespace-nowrap"
            fontVariant={variant}
            level={level}
          >
            {capitalize(variant)} H{level}
          </Heading>
        )),
      )}
    </>
  );
}

VariantsAndSizes.decorators = [
  frame('grid gap-x-12 gap-y-4 lg:grid-flow-col lg:grid-rows-6'),
];

export default meta;
