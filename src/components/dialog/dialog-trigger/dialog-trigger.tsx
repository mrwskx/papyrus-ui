import { cloneElement, isValidElement, useContext } from 'react';

import type { CloneableElement } from '@/types';
import { DialogContext } from '../dialog.context';

export interface DialogTriggerProps {
  children: CloneableElement;
}

export function DialogTrigger({ children }: DialogTriggerProps) {
  const { getReferenceProps, refs } = useContext(DialogContext);

  if (isValidElement(children)) {
    return cloneElement(children, {
      ref: node => {
        refs.setReference(node);
      },
      ...getReferenceProps(),
    });
  }

  return null;
}
