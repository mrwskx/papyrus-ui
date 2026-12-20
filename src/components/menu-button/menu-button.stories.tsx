import type { Meta } from '@storybook/react-vite';
import { BiCog, BiHome, BiUser } from 'react-icons/bi';

import { MenuButton } from './menu-button';
import type { MenuButtonProps } from './menu-button';

const meta: Meta = {
  title: 'Navigation/MenuButton',
  component: MenuButton,
};

export function Basic(args: MenuButtonProps) {
  return (
    <ul className="flex w-56 flex-col gap-1" role="menu">
      <MenuButton {...args} selected startIcon={<BiHome />}>
        Home
      </MenuButton>
      <MenuButton
        {...args}
        description="Name, photo, email"
        startIcon={<BiUser />}
      >
        Profile
      </MenuButton>
      <MenuButton {...args} startIcon={<BiCog />}>
        Settings
      </MenuButton>
    </ul>
  );
}

export default meta;
