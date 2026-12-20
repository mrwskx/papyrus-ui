import type { StoryFn } from '@storybook/react-vite';
import {
  BiCog,
  BiEnvelope,
  BiGridAlt,
  BiHome,
  BiStats,
  BiSupport,
  BiSolidCrown,
} from 'react-icons/bi';

import { Divider } from '@/components/divider';
import { frame } from '../../../.storybook/utils';

import { MenuBar } from './menu-bar';
import type { MenuBarProps } from './menu-bar';

const variants: MenuBarProps['variant'][] = ['primary', 'secondary', 'ghost'];

const sizes: MenuBarProps['size'][] = ['sm', 'md', 'lg'];

export default {
  title: 'Navigation/MenuBar',
  component: MenuBar,
  args: {
    variant: 'primary',
  },
};

const items = [
  <MenuBar.Item
    key="option-1"
    endIcon={<BiSolidCrown className="text-primary" />}
    selected
    startIcon={<BiHome />}
  >
    Option 1
  </MenuBar.Item>,
  <MenuBar.Item key="option-2" startIcon={<BiEnvelope />}>
    Option 2
  </MenuBar.Item>,
  <MenuBar.Item key="option-3" disabled startIcon={<BiGridAlt />}>
    Option 3
  </MenuBar.Item>,
  <MenuBar.Submenu key="option-4" icon={<BiStats />} label="Option 4">
    <MenuBar.Item>Option 4-1</MenuBar.Item>
    <MenuBar.Item>Option 4-2</MenuBar.Item>
    <MenuBar.Submenu label="Option 5-3">
      <MenuBar.Item>Option 4-3-1</MenuBar.Item>
      <MenuBar.Item>Option 4-3-2</MenuBar.Item>
      <MenuBar.Item>Option 4-3-3</MenuBar.Item>
    </MenuBar.Submenu>
  </MenuBar.Submenu>,
  <MenuBar.Submenu key="option-5" icon={<BiCog />} label="Option 5">
    <MenuBar.Item>Option 5-1</MenuBar.Item>
    <MenuBar.Item>Option 5-2</MenuBar.Item>
    <MenuBar.Item>Option 5-3</MenuBar.Item>
  </MenuBar.Submenu>,
  <MenuBar.Item key="option-6" danger startIcon={<BiSupport />}>
    Option 6
  </MenuBar.Item>,
];

const Template: StoryFn<MenuBarProps> = function Template(args) {
  const { variant } = args;

  return (
    <>
      <MenuBar {...args}>{items}</MenuBar>
      {variant === 'primary' && <Divider />}
    </>
  );
};

export const Basic: StoryFn<MenuBarProps> = Template.bind({});

export function Size(args: MenuBarProps) {
  return (
    <>
      {sizes.map(size => (
        <MenuBar key={size} {...args} size={size}>
          {items}
        </MenuBar>
      ))}
    </>
  );
}

Size.decorators = [frame('flex flex-col gap-6')];

export function Variant(args: MenuBarProps) {
  return (
    <>
      {variants
        .filter(variant => variant !== 'ghost')
        .map(variant => (
          <MenuBar key={variant} {...args} variant={variant}>
            {items}
          </MenuBar>
        ))}
      <div className="bg-emphasis p-2">
        <MenuBar {...args} variant="ghost">
          {items}
        </MenuBar>
      </div>
    </>
  );
}

Variant.decorators = [frame('flex flex-col gap-6')];

export function WithDescriptions(args: MenuBarProps) {
  const { variant } = args;

  return (
    <>
      <MenuBar {...args}>
        <MenuBar.Item
          description="Navigate to the main dashboard"
          endIcon={<BiSolidCrown className="text-primary" />}
          selected
          startIcon={<BiHome />}
        >
          Dashboard
        </MenuBar.Item>

        <MenuBar.Item
          description="View and manage your messages"
          startIcon={<BiEnvelope />}
        >
          Messages
        </MenuBar.Item>

        <MenuBar.Item
          description="Access your account settings"
          startIcon={<BiCog />}
        >
          Settings
        </MenuBar.Item>

        <MenuBar.Item
          danger
          description="Get help and support"
          startIcon={<BiSupport />}
        >
          Support
        </MenuBar.Item>
      </MenuBar>
      {variant === 'primary' && <Divider />}
    </>
  );
}

export const Collapsed = Template.bind({});

Collapsed.args = {
  collapsed: true,
};
