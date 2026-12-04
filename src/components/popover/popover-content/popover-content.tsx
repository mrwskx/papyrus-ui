import { FloatingFocusManager, FloatingPortal } from '@floating-ui/react';
import cn from 'classnames';
import { forwardRef, useContext } from 'react';
import type { HTMLAttributes } from 'react';
import { Transition } from 'react-transition-group';

import { getAncestorThemeScope } from '../../../utils/get-ancestor-theme-scope';
import { useMergeRefs } from '../../../utils/use-merge-refs';
import { PopoverContext } from '../popover.context';

export type PopoverContentProps = HTMLAttributes<HTMLDivElement>;

const TRANSITION_TIMEOUT = {
  appear: 0,
  enter: 0,
  exit: 200,
};

export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  ({ className, style, children, ...props }, ref) => {
    const {
      context,
      floatingStyles,
      modal,
      isOpen,
      refs,
      role,
      getFloatingProps,
    } = useContext(PopoverContext);

    const meredRef = useMergeRefs(ref, node => {
      refs.setFloating(node);
    });

    const themeScope = getAncestorThemeScope(refs.reference.current);

    return (
      <Transition
        in={isOpen}
        mountOnEnter
        nodeRef={refs.floating}
        timeout={TRANSITION_TIMEOUT}
        unmountOnExit
      >
        {status => {
          const panel = (
            <div
              ref={meredRef}
              className={cn(
                themeScope,
                'z-40 opacity-0 transition-opacity',
                status === 'entered' && 'opacity-100',
                className,
              )}
              style={{
                ...floatingStyles,
                ...style,
              }}
              {...getFloatingProps(props)}
            >
              {children}
            </div>
          );

          // A tooltip has nothing to focus, and focus must stay on its
          // trigger (WAI-ARIA tooltip pattern), so it gets no focus manager.
          return (
            <FloatingPortal>
              {role === 'tooltip' ? (
                panel
              ) : (
                <FloatingFocusManager context={context} modal={modal}>
                  {panel}
                </FloatingFocusManager>
              )}
            </FloatingPortal>
          );
        }}
      </Transition>
    );
  },
);

PopoverContent.displayName = 'PopoverContent';
