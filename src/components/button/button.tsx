import cn from 'classnames';
import { forwardRef } from 'react';
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ElementType,
  ReactNode,
} from 'react';

import { Icon } from '@/components/icon';
import { Loader } from '@/components/loader';
import { useSurfaceVariant } from '@/components/surface';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'plain'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'ghost';

export interface ButtonProps
  extends
    Omit<ButtonHTMLAttributes<HTMLElement>, 'type'>,
    AnchorHTMLAttributes<HTMLElement> {
  /**
   * Specifies the element type to be used for rendering the button.
   */
  as?: ElementType;

  /**
   * If `true`, the button will take the full width of its container.
   */
  block?: boolean;
  /**
   * The content of the button.
   */
  children?: ReactNode;

  /**
   * If `true`, the button will be disabled.
   *
   * @default false
   */
  disabled?: boolean;

  /**
   * If `true`, the button will show a loading indicator.
   *
   * @default false
   */
  loading?: boolean;

  /**
   * If `true`, the button will have a rounded appearance.
   *
   * @default false
   */
  rounded?: boolean;

  /**
   * The size of the button.
   *
   * @default 'md'
   */
  size?: ButtonSize;

  /**
   * The icon to be displayed at the start of the button.
   */
  startIcon?: ReactNode;

  /**
   * The icon to be displayed at the end of the button.
   */
  endIcon?: ReactNode;

  /**
   * The visual variant of the button.
   *
   * @default 'primary', or 'ghost' inside a `Surface` with `variant="emphasis"`
   */
  variant?: ButtonVariant;
}

const sizeMap: Record<ButtonSize, string> = {
  xs: 'min-w-16 h-6 px-1.5',
  sm: 'min-w-20 h-7 px-2',
  md: 'min-w-24 h-9 px-3',
  lg: 'min-w-32 h-12 px-4',
};

// Base styles that are always applied
// A raised control (ADR-0007): hover lifts, press sinks and drops the shadow.
// `transition` plus `active:duration-0` snaps the press in and eases the
// release.
const baseStyles = [
  'inline-flex items-center justify-center',
  'border border-solid',
  'enabled:cursor-pointer',
  'transition active:duration-0',
  'hover:shadow-raised-hover active:shadow-none',
  'gap-1.5',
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
  info: [
    'border-transparent',
    'text-on-emphasis',
    'bg-info-strong',
    'shadow-raised',
    'hover:bg-info-strong-hover',
    'active:bg-info-strong-press',
    'disabled:bg-disabled disabled:text-disabled',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  success: [
    'border-transparent',
    'text-on-emphasis',
    'bg-success-strong',
    'shadow-raised',
    'hover:bg-success-strong-hover',
    'active:bg-success-strong-press',
    'disabled:bg-disabled disabled:text-disabled',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  warning: [
    'border-transparent',
    'text-on-emphasis',
    'bg-warning-strong',
    'shadow-raised',
    'hover:bg-warning-strong-hover',
    'active:bg-warning-strong-press',
    'disabled:bg-disabled disabled:text-disabled',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  danger: [
    'border-transparent',
    'text-on-emphasis',
    'bg-danger-strong',
    'shadow-raised',
    'hover:bg-danger-strong-hover',
    'active:bg-danger-strong-press',
    'disabled:bg-disabled disabled:text-disabled',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  ghost: [
    'border-on-emphasis',
    'text-on-emphasis',
    'hover:bg-layer-on-emphasis-hover',
    'active:bg-layer-on-emphasis-press',
    'disabled:opacity-disabled disabled:bg-transparent',
    'focus-visible:ring focus-visible:ring-current',
  ],
};

// Icons step down with the button; xs is the only size below 16px.
const iconSizeStyles: Record<ButtonSize, string> = {
  xs: 'size-3.5',
  sm: 'size-4',
  md: 'size-4',
  lg: 'size-4',
};

// Label styles
const labelStyles = ['font-sans', 'inline-block', 'text-button', 'truncate'];

export const Button = forwardRef<HTMLElement, ButtonProps>(
  (
    {
      as: Element = 'button',
      block = false,
      rounded = false,
      size = 'md',
      startIcon,
      endIcon,
      type,
      variant: variantProp,
      loading = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const inEmphasis = useSurfaceVariant() === 'emphasis';
    const variant = variantProp ?? (inEmphasis ? 'ghost' : 'primary');

    return (
      <Element
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeMap[size],
          block && 'w-full',
          rounded ? 'rounded-pill' : 'rounded-control',
          className,
        )}
        type={Element === 'button' && type == null ? 'button' : type}
        {...props}
      >
        {loading && <Loader className={iconSizeStyles[size]} />}

        {!loading && startIcon && (
          <Icon className={iconSizeStyles[size]}>{startIcon}</Icon>
        )}

        {!loading && <span className={cn(labelStyles)}>{children}</span>}

        {!loading && endIcon && (
          <Icon className={iconSizeStyles[size]}>{endIcon}</Icon>
        )}
      </Element>
    );
  },
);

Button.displayName = 'Button';
