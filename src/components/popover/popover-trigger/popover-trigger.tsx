'use client';

import { cloneElement, isValidElement, useContext } from 'react';

import type { CloneableElement } from '@/types';
import { PopoverContext } from '../popover.context';

export interface PopoverTriggerProps {
  children: CloneableElement;
}

export function PopoverTrigger({ children }: PopoverTriggerProps) {
  const { getReferenceProps, refs } = useContext(PopoverContext);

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
