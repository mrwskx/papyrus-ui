import { FloatingFocusManager, FloatingPortal } from '@floating-ui/react';
import cn from 'classnames';
import { cloneElement, useContext, version } from 'react';
import type { ForwardedRef, HTMLAttributes, ReactElement } from 'react';
import { Transition } from 'react-transition-group';

import { useMergeRefs } from '@/hooks';
import { getAncestorThemeScope } from '@/utils';
import { PopoverContext } from '../popover.context';

type PanelProps = HTMLAttributes<HTMLElement> & {
  ref?: ForwardedRef<HTMLElement>;
};

export interface PopoverContentProps {
  /**
   * The floating panel, such as a `Surface`. It receives the floating ref, so it must forward its ref,
   * and it carries the panel's accessible name and other attributes itself.
   */
  children: ReactElement<PanelProps>;
}

const TRANSITION_TIMEOUT = {
  appear: 0,
  enter: 0,
  exit: 200,
};

// React 19 moved an element's ref into its props, and warns when it is read
// from the element; React 18 keeps it on the element.
function getElementRef(element: ReactElement<PanelProps>) {
  return parseInt(version, 10) >= 19
    ? element.props.ref
    : (element as unknown as { ref?: ForwardedRef<HTMLElement> }).ref;
}

export function PopoverContent({ children }: PopoverContentProps) {
  const {
    context,
    floatingStyles,
    modal,
    isOpen,
    refs,
    role,
    getFloatingProps,
  } = useContext(PopoverContext);

  const ref = useMergeRefs<HTMLElement | null>(
    getElementRef(children) ?? null,
    node => {
      refs.setFloating(node);
    },
  );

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
        const { className, style, ...props } = children.props;

        const panel = cloneElement(children, {
          ...getFloatingProps(props),
          ref,
          className: cn(
            className,
            themeScope,
            'z-40 opacity-0 transition-opacity',
            status === 'entered' && 'opacity-100',
          ),
          style: { ...floatingStyles, ...style },
        });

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
}
