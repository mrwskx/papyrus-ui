import { startCase, upperCase } from 'lodash';
import { BiSolidLike } from 'react-icons/bi';

import { Surface } from '@/components/surface';

import { frame } from '../../../.storybook/utils';
import { Button } from './button';
import type { ButtonProps, ButtonSize, ButtonVariant } from './button';

const variants: ButtonVariant[] = [
  'primary',
  'secondary',
  'tertiary',
  'plain',
  'info',
  'success',
  'warning',
  'danger',
  'ghost',
];

const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg'];

export default {
  title: 'Inputs/Button',
  component: Button,

  args: {
    children: 'Click Me',
  },
};

export function Basic(args: ButtonProps) {
  return <Button {...args} />;
}

export function Variants(args: ButtonProps) {
  return (
    <>
      {variants
        .filter(variant => variant !== 'ghost')
        .map(variant => (
          <Button key={variant} {...args} variant={variant}>
            {startCase(variant)}
          </Button>
        ))}
      <Surface className="p-2" variant="emphasis">
        <Button {...args}>Ghost</Button>
      </Surface>
    </>
  );
}

Variants.decorators = [frame('flex flex-wrap items-center gap-4')];

export function Sizes(args: ButtonProps) {
  return (
    <>
      {sizes.map(size => (
        <Button key={size} {...args} size={size}>
          {upperCase(size)}
        </Button>
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex flex-wrap items-center gap-4')];

export function WithIcon(args: ButtonProps) {
  return (
    <>
      <Button {...args} startIcon={<BiSolidLike />}>
        Start Icon
      </Button>
      <Button {...args} endIcon={<BiSolidLike />}>
        End Icon
      </Button>
    </>
  );
}

WithIcon.decorators = [frame('flex flex-wrap gap-4')];

export function Loading(args: ButtonProps) {
  return <Button {...args} loading />;
}

// a11y exception: a loading Button swaps its children for the loader and is
// left with no accessible name.
Loading.parameters = {
  a11y: { config: { rules: [{ id: 'button-name', enabled: false }] } },
};

export function Disabled(args: ButtonProps) {
  return <Button {...args} disabled />;
}

export function AsLink(args: ButtonProps) {
  return <Button {...args} as="a" href="#" />;
}

export function Rounded(args: ButtonProps) {
  return <Button {...args} rounded />;
}
