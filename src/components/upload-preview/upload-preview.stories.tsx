import type { Meta } from '@storybook/react-vite';

import type { FileState } from '@/types';

import { UploadPreview } from './upload-preview';
import type { UploadPreviewProps } from './upload-preview';

const meta: Meta = {
  title: 'Inputs/UploadPreview',
  component: UploadPreview,
};

const FILES: FileState[] = [
  {
    data: null,
    file: null,
    invalid: false,
    loading: false,
    name: 'Mountain lake',
    url: 'https://picsum.photos/id/1015/256/256',
  },
];

export function Basic(args: UploadPreviewProps) {
  return <UploadPreview {...args} files={FILES} />;
}

export default meta;
