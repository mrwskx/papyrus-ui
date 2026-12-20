import { startCase } from 'lodash';
import { BiSolidLike } from 'react-icons/bi';

import { Avatar } from '@/components/avatar';
import { frame } from '../../../.storybook/utils';

import { IconButton } from './icon-button';
import type {
  IconButtonProps,
  IconButtonSize,
  IconButtonVariant,
} from './icon-button';

const variants: IconButtonVariant[] = [
  'primary',
  'secondary',
  'tertiary',
  'plain',
  'ghost',
];

const sizes: IconButtonSize[] = ['xs', 'sm', 'md', 'lg'];

export default {
  title: 'Inputs/IconButton',
  component: IconButton,

  args: {
    children: <BiSolidLike />,
  },
};

export function Basic(args: IconButtonProps) {
  return <IconButton {...args} />;
}

export function Variants(args: IconButtonProps) {
  return (
    <>
      {variants
        .filter(variant => variant !== 'ghost')
        .map(variant => (
          <IconButton
            key={variant}
            {...args}
            title={`${startCase(variant)} variant IconButton`}
            variant={variant}
          />
        ))}
      <div className="bg-emphasis p-2">
        <IconButton
          {...args}
          title="Ghost variant IconButton"
          variant="ghost"
        />
      </div>
    </>
  );
}

Variants.decorators = [frame('flex flex-wrap items-center gap-4')];

export function Sizes(args: IconButtonProps) {
  return (
    <>
      {sizes.map(size => (
        <IconButton
          key={size}
          {...args}
          size={size}
          title={`${size} size IconButton`}
        />
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex flex-wrap items-center gap-4')];

export function Rounded(args: IconButtonProps) {
  return <IconButton {...args} rounded />;
}

export function WithAvatar(args: IconButtonProps) {
  return (
    <IconButton
      {...args}
      avatar={
        <Avatar>
          <img alt="Profile" src="https://i.pravatar.cc/300" />
        </Avatar>
      }
      rounded
      variant="tertiary"
    />
  );
}
