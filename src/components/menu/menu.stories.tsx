import type { StoryFn } from '@storybook/react-vite';
import { useState } from 'react';
import {
  BiCog,
  BiEnvelope,
  BiGridAlt,
  BiHome,
  BiLeftIndent,
  BiRightIndent,
  BiSolidCrown,
  BiStats,
  BiSupport,
} from 'react-icons/bi';

import { IconButton } from '@/components/icon-button';
import { Surface } from '@/components/surface';
import { frame } from '../../../.storybook/utils';

import { Menu } from './menu';
import type { MenuProps } from './menu';

const variants: MenuProps['variant'][] = ['primary', 'secondary', 'ghost'];

const sizes: MenuProps['size'][] = ['sm', 'md', 'lg'];

export default {
  title: 'Navigation/Menu',
  component: Menu,
};

// Menu numbers its direct children, so the items stay an array, not a fragment.
const items = [
  <Menu.Item
    key="option-1"
    endIcon={<BiSolidCrown className="text-primary" />}
    selected
    startIcon={<BiHome />}
  >
    Option 1
  </Menu.Item>,
  <Menu.Item key="option-2" startIcon={<BiEnvelope />}>
    Option 2
  </Menu.Item>,
  <Menu.Item key="option-3" disabled startIcon={<BiGridAlt />}>
    Option 3
  </Menu.Item>,
  <Menu.Submenu key="option-4" icon={<BiStats />} label="Option 4">
    <Menu.Item>Option 4-1</Menu.Item>
    <Menu.Item>Option 4-2</Menu.Item>
    <Menu.Item>Option 4-3</Menu.Item>
  </Menu.Submenu>,
  <Menu.Submenu key="option-5" icon={<BiCog />} label="Option 5">
    <Menu.Item>Option 5-1</Menu.Item>
    <Menu.Item>Option 5-2</Menu.Item>
    <Menu.Submenu label="Option 5-3">
      <Menu.Item>Option 5-3-1</Menu.Item>
      <Menu.Item>Option 5-3-2</Menu.Item>
      <Menu.Item>Option 5-3-3</Menu.Item>
    </Menu.Submenu>
  </Menu.Submenu>,
  <Menu.Item key="option-6" danger startIcon={<BiSupport />}>
    Option 6
  </Menu.Item>,
];

const Template: StoryFn<MenuProps> = function Template(args) {
  return <Menu {...args}>{items}</Menu>;
};

export const Basic: StoryFn<MenuProps> = Template.bind({});

Basic.decorators = [frame('w-48')];

export function Size(args: MenuProps) {
  return (
    <>
      {sizes.map(size => (
        <Menu key={size} {...args} size={size}>
          {items}
        </Menu>
      ))}
    </>
  );
}

Size.decorators = [frame('flex flex-col gap-6 w-48')];

export function Variant(args: MenuProps) {
  return (
    <>
      {variants
        .filter(variant => variant !== 'ghost')
        .map(variant => (
          <Menu key={variant} {...args} variant={variant}>
            {items}
          </Menu>
        ))}
      <Surface className="p-2" variant="emphasis">
        <Menu {...args}>{items}</Menu>
      </Surface>
    </>
  );
}

Variant.decorators = [frame('flex flex-col gap-6 w-48')];

export function WithDescriptions(args: MenuProps) {
  return (
    <Menu {...args}>
      <Menu.Item
        description="Navigate to the main dashboard"
        endIcon={<BiSolidCrown className="text-primary" />}
        selected
        startIcon={<BiHome />}
      >
        Dashboard
      </Menu.Item>

      <Menu.Item
        description="View and manage your messages"
        startIcon={<BiEnvelope />}
      >
        Messages
      </Menu.Item>

      <Menu.Item
        description="Access your account settings"
        startIcon={<BiCog />}
      >
        Settings
      </Menu.Item>

      <Menu.Item
        danger
        description="Get help and support"
        startIcon={<BiSupport />}
      >
        Support
      </Menu.Item>
    </Menu>
  );
}

WithDescriptions.decorators = [frame('w-48')];

export function Collapsed(args: MenuProps) {
  const [collapsed, setCollapsed] = useState(true);

  const onCollapsedChange = (nextCollapsed: boolean) => {
    setCollapsed(nextCollapsed);
  };

  return (
    <>
      <IconButton
        aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
        className="m-1"
        variant="secondary"
        onClick={() => {
          setCollapsed(!collapsed);
        }}
      >
        {collapsed ? <BiRightIndent /> : <BiLeftIndent />}
      </IconButton>

      <Menu
        {...args}
        className={collapsed ? undefined : 'w-48'}
        collapsed={collapsed}
        onCollapsedChange={onCollapsedChange}
      >
        {items}
      </Menu>
    </>
  );
}

// The snippet shows the state that drives `collapsed`.
Collapsed.parameters = { docs: { source: { type: 'code' } } };
