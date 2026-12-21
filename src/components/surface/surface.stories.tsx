import type { Meta } from '@storybook/react-vite';
import { BiBell, BiCog } from 'react-icons/bi';

import { Button } from '@/components/button';
import { IconButton } from '@/components/icon-button';
import { Text } from '@/components/text';

import { frame } from '../../../.storybook/utils';
import { Surface } from './surface';
import type { SurfaceProps } from './surface';

const meta: Meta = {
  title: 'Layout/Surface',
  component: Surface,
};

export function Basic(args: SurfaceProps) {
  return (
    <Surface {...args} className="p-4" variant="raised">
      <Text>A card that sits in the flow above the page.</Text>
    </Surface>
  );
}

Basic.decorators = [frame('w-80')];

export function Variants(args: SurfaceProps) {
  return (
    <>
      <Surface {...args} className="p-4" variant="canvas">
        <Text>Canvas</Text>
      </Surface>
      <Surface {...args} className="p-4" variant="sunken">
        <Text>Sunken</Text>
      </Surface>
      <Surface {...args} className="p-4" variant="raised">
        <Text>Raised</Text>
      </Surface>
      <Surface {...args} className="p-4" variant="overlay">
        <Text>Overlay</Text>
      </Surface>
      <Surface {...args} className="p-4" variant="emphasis">
        <Text>Emphasis</Text>
      </Surface>
    </>
  );
}

Variants.decorators = [frame('grid w-80 gap-4')];

export function EmphasisRegion(args: SurfaceProps) {
  return (
    <Surface
      {...args}
      as="header"
      className="flex items-center gap-2 px-4 py-2"
      variant="emphasis"
    >
      <Button>Projects</Button>
      <Button>Reports</Button>
      <IconButton className="ms-auto" title="Notifications">
        <BiBell />
      </IconButton>
      <IconButton title="Settings">
        <BiCog />
      </IconButton>
    </Surface>
  );
}

EmphasisRegion.decorators = [frame('w-96')];

export default meta;
