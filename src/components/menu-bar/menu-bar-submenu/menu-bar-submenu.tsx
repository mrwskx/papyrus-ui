'use client';

import {
  autoUpdate,
  FloatingNode,
  flip,
  offset,
  safePolygon,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useFloatingNodeId,
  useFloatingParentNodeId,
  useFloatingTree,
  useHover,
  useInteractions,
  useListItem,
  useRole,
  useTypeahead,
  useMergeRefs,
  FloatingFocusManager,
  FloatingList,
  size as sizeFn,
  FloatingPortal,
} from '@floating-ui/react';
import cn from 'classnames';
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type {
  ButtonHTMLAttributes,
  CSSProperties,
  FocusEvent,
  KeyboardEvent,
  ReactElement,
} from 'react';
import { BiChevronDown, BiChevronRight } from 'react-icons/bi';
import { Transition } from 'react-transition-group';

import {
  getAncestorThemeScope,
  getFirstItem,
  getLastItem,
  getNextItem,
  getPrevItem,
} from '@/utils';
import { MenuButton } from '@/components/menu-button';
import { Surface } from '@/components/surface';
import { MenuBarContext } from '../menu-bar.context';
import type { MenuBarContextType } from '../menu-bar.context';

export interface SubMenuProps extends ButtonHTMLAttributes<HTMLAnchorElement> {
  disabled?: boolean;
  icon?: ReactElement;
  defaultIsOpen?: boolean;
  label: string;
  /** className applied to the submenu's floating content, not its trigger. */
  contentClassName?: string;
  /** style merged with the submenu's floating position. */
  contentStyle?: CSSProperties;
}

const ENTER_TIMEOUT = 200;

const TRANSITION_TIMEOUT = {
  appear: 0,
  enter: ENTER_TIMEOUT,
  exit: ENTER_TIMEOUT,
};

export function MenuBarSubmenu({
  icon,
  defaultIsOpen = false,
  label,
  children,
  contentClassName,
  contentStyle,
  onFocus,
  onKeyDown,
  ...props
}: SubMenuProps) {
  const [isOpen, setIsOpen] = useState(defaultIsOpen);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const elementsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const labelsRef = useRef<string[]>([]);
  const parent = useContext(MenuBarContext);
  const tree = useFloatingTree();
  const nodeId = useFloatingNodeId();
  const parentId = useFloatingParentNodeId();
  const item = useListItem();

  const { floatingStyles, refs, context } = useFloating<HTMLElement>({
    nodeId,
    open: isOpen,
    strategy: 'fixed',
    onOpenChange: setIsOpen,
    placement: parent.isNested ? 'right-start' : 'bottom-start',
    middleware: [
      offset({
        mainAxis: parent.isNested ? 9 : 4,
        alignmentAxis: parent.isNested ? -5 : -2,
      }),
      sizeFn({
        apply({ elements }) {
          const { width } = elements.reference.getBoundingClientRect();

          Object.assign(elements.floating.style, {
            minWidth: !parent.isNested ? `${width + 4}px` : undefined,
          });
        },
        padding: 4,
      }),
      flip({ padding: 4 }),
      shift({ padding: 4 }),
    ],
    whileElementsMounted: autoUpdate,
  });

  // eslint-disable-next-line @typescript-eslint/unbound-method -- @floating-ui declares setReference/setFloating in method shorthand; they are standalone callbacks and use no `this`
  const buttonRef = useMergeRefs([refs.setReference, item.ref]);

  const click = useClick(context, {
    event: 'mousedown',
    toggle: false,
    ignoreMouse: true,
    keyboardHandlers: false,
  });

  const hover = useHover(context, {
    handleClose: safePolygon({ blockPointerEvents: true }),
  });

  const dismiss = useDismiss(context);

  const role = useRole(context, { role: 'menu' });

  const typeahead = useTypeahead(context, {
    listRef: labelsRef,
    onMatch: setActiveIndex,
    activeIndex,
  });

  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions(
    [hover, click, role, dismiss, typeahead],
  );

  const handleMenuItemKeyDown = useCallback(
    // eslint-disable-next-line react-hooks/preserve-manual-memoization -- resolving the theme scope below also reads refs.reference.current, which the compiler folds into this callback's inferred deps; refs.reference is the stable dependency that actually matters here
    (e: KeyboardEvent<HTMLAnchorElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        e.currentTarget.click();
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        const target = getPrevItem(refs.floating, e.currentTarget);
        target?.focus();
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        const target = getNextItem(refs.floating, e.currentTarget);
        target?.focus();
      }

      if (!refs.reference.current) {
        return;
      }

      if (parent.isNested && e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);
        (refs.reference.current as HTMLAnchorElement).focus();
      }

      if (!parent.isNested && e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);

        const target = getPrevItem(
          parent.refs.floating,
          refs.reference.current as HTMLAnchorElement,
        );

        target?.focus();

        if (target?.getAttribute('aria-haspopup') === 'menu') {
          target.click();
        }
      }

      if (
        !parent.isNested &&
        e.key === 'ArrowRight' &&
        !e.currentTarget.getAttribute('aria-haspopup')
      ) {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);

        const target = getNextItem(
          parent.refs.floating,
          refs.reference.current as HTMLAnchorElement,
        );

        target?.focus();

        if (target?.getAttribute('aria-haspopup') === 'menu') {
          target.click();
        }
      }
    },
    [parent.isNested, parent.refs.floating, refs.floating, refs.reference],
  );

  const menuCtx = useMemo<MenuBarContextType>(
    () => ({
      activeIndex,
      collapsed: false,
      context,
      elementsRef,
      floatingStyles,
      getFloatingProps,
      isOpen,
      isNested: true,
      labelsRef,
      refs,
      setActiveIndex,
      size: parent.size,
      variant: 'secondary',
      getItemProps: (userProps = {}) => ({
        ...getItemProps({
          ...userProps,
          onKeyDown: (e: KeyboardEvent<HTMLAnchorElement>) => {
            handleMenuItemKeyDown(e);
            userProps.onKeyDown?.(e);
          },
        }),
      }),
    }),
    [
      activeIndex,
      context,
      floatingStyles,
      getFloatingProps,
      getItemProps,
      handleMenuItemKeyDown,
      isOpen,
      parent.size,
      refs,
    ],
  );

  const handleFocus = (e: FocusEvent<HTMLAnchorElement>) => {
    setActiveIndex(null);
    onFocus?.(e);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLAnchorElement>) => {
    if (
      e.key === 'Enter' ||
      e.key === ' ' ||
      (!parent.isNested && e.key === 'ArrowDown') ||
      (parent.isNested && e.key === 'ArrowRight')
    ) {
      e.preventDefault();
      e.stopPropagation();
      setIsOpen(true);

      requestAnimationFrame(() => {
        const target = getFirstItem(refs.floating);
        target?.focus();
      });
    }

    if (!parent.isNested && e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      setIsOpen(true);

      requestAnimationFrame(() => {
        const target = getLastItem(refs.floating);
        target?.focus();
      });
    }

    onKeyDown?.(e);
  };

  useEffect(() => {
    if (!tree) {
      return undefined;
    }

    function handleTreeClick() {
      setIsOpen(false);
    }

    function handleSubMenuOpen(event: { nodeId: string; parentId: string }) {
      if (event.nodeId !== nodeId && event.parentId === parentId) {
        setIsOpen(false);
      }
    }

    tree.events.on('click', handleTreeClick);
    tree.events.on('menuopen', handleSubMenuOpen);

    return () => {
      tree.events.off('click', handleTreeClick);
      tree.events.off('menuopen', handleSubMenuOpen);
    };
  }, [tree, nodeId, parentId]);

  useEffect(() => {
    if (isOpen && tree) {
      tree.events.emit('menuopen', { parentId, nodeId });
    }
  }, [tree, isOpen, nodeId, parentId]);

  const isActive = parent.activeIndex === item.index;
  const themeScope = getAncestorThemeScope(refs.reference.current);

  return (
    <FloatingNode id={nodeId}>
      <MenuButton
        ref={buttonRef}
        collapsed={parent.collapsed}
        direction={parent.isNested ? 'vertical' : 'horizontal'}
        endIcon={parent.isNested ? <BiChevronRight /> : <BiChevronDown />}
        role="menuitem"
        size={parent.isNested ? 'sm' : parent.size}
        startIcon={icon}
        tabIndex={isActive ? 0 : -1}
        variant={
          parent.isNested && parent.variant === 'primary'
            ? 'secondary'
            : parent.variant
        }
        {...getReferenceProps(
          parent.getItemProps({
            onFocus: handleFocus,
            onKeyDown: handleKeyDown,
          }),
        )}
        {...props}
      >
        {label}
      </MenuButton>

      <MenuBarContext.Provider value={menuCtx}>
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
                  initialFocus={-1}
                  modal={false}
                >
                  <Surface
                    // eslint-disable-next-line @typescript-eslint/unbound-method -- @floating-ui declares setReference/setFloating in method shorthand; they are standalone callbacks and use no `this`
                    ref={refs.setFloating}
                    as="ul"
                    className={cn(
                      'flex flex-col gap-1 p-1.5 overflow-x-hidden overflow-y-auto hide-scrollbar text-default opacity-0 transition focus:outline-none',
                      status === 'entered' && 'opacity-100',
                      themeScope,
                      'max-h-80 max-w-xs z-10',
                      contentClassName,
                    )}
                    style={{ ...floatingStyles, ...contentStyle }}
                    variant="overlay"
                    {...getFloatingProps()}
                  >
                    {children}
                  </Surface>
                </FloatingFocusManager>
              </FloatingPortal>
            )}
          </Transition>
        </FloatingList>
      </MenuBarContext.Provider>
    </FloatingNode>
  );
}
