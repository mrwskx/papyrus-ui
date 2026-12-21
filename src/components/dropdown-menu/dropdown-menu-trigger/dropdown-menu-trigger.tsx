'use client';

import { cloneElement, isValidElement, useContext } from 'react';

import type { CloneableElement } from '@/types';
import { DropdownMenuContext } from '../dropdown-menu.context';

export interface DropdownMenuTriggerProps {
  children: CloneableElement;
}

export function DropdownMenuTrigger({ children }: DropdownMenuTriggerProps) {
  const { refs, getReferenceProps, setActiveIndex } =
    useContext(DropdownMenuContext);

  const handleFocus = () => {
    setActiveIndex(null);
  };

  return isValidElement(children)
    ? cloneElement(children, {
        ref: node => {
          refs.setReference(node);
        },
        ...getReferenceProps({
          onFocus: handleFocus,
        }),
      })
    : null;
}
