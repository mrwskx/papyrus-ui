import type { Meta } from '@storybook/react-vite';

import { MenuButton } from '@/components/menu-button';

import { Listbox } from './listbox';
import type { ListboxProps } from './listbox';

const meta: Meta = {
  title: 'Navigation/Listbox',
  component: Listbox,
};

export function Basic(args: ListboxProps) {
  return (
    <Listbox {...args} aria-label="Actions" className="w-48" role="menu">
      <MenuButton>Edit</MenuButton>
      <MenuButton>Duplicate</MenuButton>
      <MenuButton danger>Delete</MenuButton>
    </Listbox>
  );
}

export default meta;
