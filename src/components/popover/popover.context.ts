'use client';

import type { ExtendedRefs, FloatingContext } from '@floating-ui/react';
import { createContext } from 'react';
import type { CSSProperties, HTMLAttributes, MutableRefObject } from 'react';

import type { PopoverRole } from './popover';

export interface PopoverContextType {
  arrowRef: MutableRefObject<SVGSVGElement | null>;
  context: FloatingContext;
  floatingStyles: CSSProperties;
  isOpen: boolean;
  modal: boolean;
  refs: ExtendedRefs<Element>;
  role?: PopoverRole;
  getFloatingProps: (
    userProps?: HTMLAttributes<Element>,
  ) => Record<string, unknown>;
  getReferenceProps: (
    userProps?: HTMLAttributes<Element>,
  ) => Record<string, unknown>;
}

export const PopoverContext = createContext<PopoverContextType>({
  arrowRef: { current: null },
  context: {} as FloatingContext,
  floatingStyles: {},
  isOpen: false,
  refs: {} as ExtendedRefs<Element>,
  modal: false,
  getFloatingProps: () => ({}),
  getReferenceProps: () => ({}),
});
