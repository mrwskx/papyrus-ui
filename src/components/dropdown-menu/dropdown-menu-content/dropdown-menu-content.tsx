'use client';

import {
  FloatingFocusManager,
  FloatingList,
  FloatingPortal,
} from '@floating-ui/react';
import cn from 'classnames';
import { useContext } from 'react';
import type { HTMLAttributes } from 'react';
import { Transition } from 'react-transition-group';

import { getAncestorThemeScope } from '@/utils';
import { Surface } from '@/components/surface';
import { DropdownMenuContext } from '../dropdown-menu.context';

export interface DropdownMenuContentProps extends HTMLAttributes<HTMLDivElement> {
  initialFocus?: number;
  returnFocus?: boolean;
}

const TRANSITION_TIMEOUT = {
  appear: 0,
  enter: 200,
  exit: 200,
};

export function DropdownMenuContent({
  children,
  className,
  initialFocus = 0,
  returnFocus = true,
  style,
  ...props
}: DropdownMenuContentProps) {
  const {
    context,
    elementsRef,
    floatingStyles,
    getFloatingProps,
    isOpen,
    labelsRef,
    refs,
  } = useContext(DropdownMenuContext);

  const themeScope = getAncestorThemeScope(refs.reference.current);

  return (
    <FloatingList elementsRef={elementsRef} labelsRef={labelsRef}>
      <Transition
        in={isOpen}
        mountOnEnter
        nodeRef={refs.floating}
        timeout={TRANSITION_TIMEOUT}
        unmountOnExit
      >
        {status => (
          <FloatingPortal>
            <FloatingFocusManager
              context={context}
              initialFocus={initialFocus}
              modal={false}
              returnFocus={returnFocus}
            >
              <Surface
                ref={node => {
                  refs.setFloating(node);
                }}
                as="ul"
                className={cn(
                  'flex flex-col gap-1 p-1.5 overflow-x-hidden overflow-y-auto hide-scrollbar text-default opacity-0 transition focus:outline-none',
                  status === 'entered' && 'opacity-100',
                  themeScope,
                  'max-h-80 max-w-xs',
                  className,
                )}
                style={{ ...floatingStyles, ...style }}
                variant="overlay"
                {...getFloatingProps(props)}
              >
                {children}
              </Surface>
            </FloatingFocusManager>
          </FloatingPortal>
        )}
      </Transition>
    </FloatingList>
  );
}
