import cn from 'classnames';
import { cloneElement, forwardRef, isValidElement } from 'react';
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ElementType,
  ReactElement,
} from 'react';

import type { AvatarProps } from '@/components/avatar';
import { Icon } from '@/components/icon';
import { useSurfaceVariant } from '@/components/surface';

export type IconButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export type IconButtonVariant =
  'primary' | 'secondary' | 'tertiary' | 'plain' | 'ghost';

export interface IconButtonProps
  extends
    Omit<ButtonHTMLAttributes<HTMLElement>, 'type'>,
    AnchorHTMLAttributes<HTMLElement> {
  /**
   * Specifies the element type to be used for rendering the icon-button.
   */
  as?: ElementType;

  /**
   * Specifies the avatar element to be rendered within the icon-button.
   */
  avatar?: ReactElement;

  /**
   * If true, the icon-button will be disabled.
   */
  disabled?: boolean;

  /**
   * If true, the icon-button will have a circle shape.
   */
  rounded?: boolean;

  /**
   * The size of the icon-button.
   */
  size?: IconButtonSize;

  /**
   * The visual variant of the icon-button.
   *
   * @default 'primary', or 'ghost' inside a `Surface` with `variant="emphasis"`
   */
  variant?: IconButtonVariant;

  /**
   * The content to be rendered inside the icon-button.
   */
  children?: ReactElement;
}

const sizeMap: Record<IconButtonSize, string> = {
  xs: 'w-6 h-6',
  sm: 'w-7 h-7',
  md: 'w-9 h-9',
  lg: 'w-12 h-12',
};

const iconSizeMap: Record<IconButtonSize, string> = {
  xs: 'size-3.5',
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
};

// Base styles that are always applied
const baseStyles = [
  'inline-flex items-center justify-center',
  'border border-solid',
  'enabled:cursor-pointer',
  'transition active:duration-0',
  'hover:shadow-raised-hover active:shadow-none',
  'focus:outline-none',
];

// Variant styles
const variantStyles = {
  primary: [
    'border-transparent',
    'text-on-emphasis',
    'bg-primary-strong',
    'shadow-raised',
    'hover:bg-primary-strong-hover',
    'active:bg-primary-strong-press',
    'disabled:bg-disabled disabled:text-disabled',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  secondary: [
    'border-primary',
    'text-primary',
    'bg-transparent',
    'hover:bg-outline-hover',
    'active:bg-outline-press',
    'disabled:opacity-disabled disabled:border-control disabled:bg-transparent disabled:text-muted',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  tertiary: [
    'border-neutral-muted',
    'text-default',
    'bg-control',
    'hover:bg-control-hover',
    'active:bg-control-press',
    'disabled:opacity-disabled disabled:bg-control',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  plain: [
    'border-transparent',
    'text-default',
    'hover:bg-layer-hover',
    'active:bg-layer-press',
    'disabled:opacity-disabled disabled:bg-transparent',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  ghost: [
    'border-transparent',
    'text-on-emphasis',
    'hover:bg-layer-on-emphasis-hover',
    'active:bg-layer-on-emphasis-press',
    'disabled:opacity-disabled disabled:bg-transparent',
    'focus-visible:ring focus-visible:ring-current',
  ],
};

const avatarStyles = [
  'relative bg-raised border-default',
  'focus-visible:ring focus-visible:ring-focus',
];

// The avatar covers the button's own fill, so the layer states go on an
// overlay above it.
const avatarInteractiveStyles = [
  'hover:shadow-raised-hover active:shadow-none',
  'after:absolute after:inset-0 after:rounded-pill after:transition active:after:duration-0',
  'hover:after:bg-layer-hover active:after:bg-layer-press',
];

const avatarChildenDisabledStyles = 'opacity-disabled';

export const IconButton = forwardRef<HTMLElement, IconButtonProps>(
  (
    {
      as: Element = 'button',
      avatar,
      rounded,
      size = 'md',
      type,
      variant: variantProp,
      className,
      disabled,
      children,
      ...elemProps
    },
    ref,
  ) => {
    const inEmphasis = useSurfaceVariant() === 'emphasis';
    const variant = variantProp ?? (inEmphasis ? 'ghost' : 'primary');

    return (
      <Element
        {...elemProps}
        ref={ref}
        className={cn(
          baseStyles,
          sizeMap[size],
          !avatar && variantStyles[variant],
          avatar && avatarStyles,
          avatar && !disabled && avatarInteractiveStyles,
          avatar && 'rounded-pill',
          !avatar && (rounded ? 'rounded-pill' : 'rounded-control'),
          className,
        )}
        disabled={disabled}
        type={Element === 'button' && type == null ? 'button' : type}
      >
        {avatar &&
          isValidElement<AvatarProps>(avatar) &&
          cloneElement(avatar, {
            className: cn(
              disabled && avatarChildenDisabledStyles,
              avatar.props.className,
            ),
            style: {
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
            },
          })}

        {!avatar && <Icon className={cn(iconSizeMap[size])}>{children}</Icon>}
      </Element>
    );
  },
);

IconButton.displayName = 'IconButton';
