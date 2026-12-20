import { BiUser } from 'react-icons/bi';

import { frame } from '../../../.storybook/utils';
import { Avatar } from './avatar';
import type { AvatarProps, AvatarSize } from './avatar';

const sizes: AvatarSize[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];

export default {
  title: 'Data Display/Avatar',
  component: Avatar,

  args: {
    placeholder: 'Peter Griffin',
  },
};

export function Basic(args: AvatarProps) {
  return (
    <>
      <Avatar {...args}>
        <img alt="Profile" src="https://i.pravatar.cc/300" />
      </Avatar>

      <Avatar {...args} className="bg-warning" />

      <Avatar {...args} icon={<BiUser />} />
    </>
  );
}

Basic.decorators = [frame('flex gap-2')];

export function Sizes(args: AvatarProps) {
  return (
    <>
      {sizes.map(size => (
        <Avatar key={size} {...args} placeholder="Walter Mitty" size={size} />
      ))}
    </>
  );
}

Sizes.decorators = [frame('flex items-center gap-2')];

export function Rounded(args: AvatarProps) {
  return (
    <>
      <Avatar {...args}>
        <img alt="Profile" src="https://i.pravatar.cc/300" />
      </Avatar>

      <Avatar {...args} icon={<BiUser />} />
    </>
  );
}

Rounded.decorators = [frame('flex gap-2')];
