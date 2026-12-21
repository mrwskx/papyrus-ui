'use client';

import cn from 'classnames';
import { forwardRef } from 'react';
import type {
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
} from 'react';
import { BiX } from 'react-icons/bi';

import { Icon } from '@/components/icon';
import { useSurfaceVariant } from '@/components/surface';

export type TagSize = 'sm' | 'md' | 'lg';

export type TagVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'ghost';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  disabled?: boolean;
  icon?: ReactNode;
  rounded?: boolean;
  size?: TagSize;
  /**
   * The visual variant.
   *
   * @default 'primary', or 'ghost' inside a `Surface` with `variant="emphasis"`
   */
  variant?: TagVariant;
  onClick?: MouseEventHandler;
  onRemove?: () => void;
  children?: ReactNode;
}

// Base styles that are always applied
const baseStyles = [
  'inline-flex items-center justify-center',
  'max-w-full',
  'border',
];

// Size styles
const sizeStyles = {
  sm: 'min-w-6 h-4 px-1.5 gap-1',
  md: 'min-w-9 h-6 px-2 gap-1.5',
  lg: 'min-w-14 h-9 px-3 gap-2',
};

// The X glyph leaves ~3.7px of its box empty, the label's first letter ~1.1px,
// so the end padding drops 2px to make their ink insets match. A leading icon
// needs no trim: Boxicons leave ~1.2px, about what the letters leave.
const removableSizeStyles = {
  sm: 'pe-1',
  md: 'pe-1.5',
  lg: 'pe-2.5',
};

// Variant styles
const variantStyles = {
  primary: ['border-transparent', 'text-on-emphasis'],
  secondary: ['border-primary-muted', 'text-primary-muted', 'bg-primary-muted'],
  tertiary: ['border-neutral-muted', 'text-default', 'bg-control'],
  info: ['border-info-muted', 'text-info-muted', 'bg-info-muted'],
  success: ['border-success-muted', 'text-success-muted', 'bg-success-muted'],
  warning: ['border-warning-muted', 'text-warning-muted', 'bg-warning-muted'],
  danger: ['border-danger-muted', 'text-danger-muted', 'bg-danger-muted'],
  ghost: ['border-on-emphasis', 'text-on-emphasis'],
};

// A raised control (ADR-0007): hover lifts, press sinks and drops the shadow.
const interactiveStyles = [
  'cursor-pointer',
  'transition active:duration-0',
  'hover:shadow-raised-hover active:shadow-none',
  'focus:outline-none',
];

const interactiveVariantStyles = {
  primary: [
    'bg-primary-strong shadow-raised',
    'hover:bg-primary-strong-hover',
    'active:bg-primary-strong-press',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  secondary: [
    'hover:bg-primary-muted-hover',
    'active:bg-primary-muted-press',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  tertiary: [
    'hover:bg-control-hover',
    'active:bg-control-press',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  info: [
    'hover:bg-info-muted-hover',
    'active:bg-info-muted-press',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  success: [
    'hover:bg-success-muted-hover',
    'active:bg-success-muted-press',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  warning: [
    'hover:bg-warning-muted-hover',
    'active:bg-warning-muted-press',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  danger: [
    'hover:bg-danger-muted-hover',
    'active:bg-danger-muted-press',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  ghost: [
    'hover:bg-layer-on-emphasis-hover',
    'active:bg-layer-on-emphasis-press',
    'focus-visible:ring focus-visible:ring-current',
  ],
};

// The remove icon takes the state family of the fill it sits on (ADR-0007).
const removeVariantStyles = {
  primary: 'hover:bg-layer-on-emphasis-hover active:bg-layer-on-emphasis-press',
  secondary: 'hover:bg-primary-muted-hover active:bg-primary-muted-press',
  tertiary: 'hover:bg-layer-hover active:bg-layer-press',
  info: 'hover:bg-info-muted-hover active:bg-info-muted-press',
  success: 'hover:bg-success-muted-hover active:bg-success-muted-press',
  warning: 'hover:bg-warning-muted-hover active:bg-warning-muted-press',
  danger: 'hover:bg-danger-muted-hover active:bg-danger-muted-press',
  ghost: 'hover:bg-layer-on-emphasis-hover active:bg-layer-on-emphasis-press',
};

// Label styles
const labelStyles = ['inline-block', 'font-sans', 'truncate'];

const labelSizeStyles = {
  sm: 'text-caption',
  md: 'text-caption',
  lg: 'text-body-sm-primary',
};

export const Tag = forwardRef<HTMLDivElement, TagProps>(
  (
    {
      className,
      disabled,
      icon,
      rounded,
      role,
      size = 'md',
      tabIndex,
      variant: variantProp,
      onClick,
      onKeyDown,
      onRemove,
      children,
      ...props
    },
    ref,
  ) => {
    const inEmphasis = useSurfaceVariant() === 'emphasis';
    const variant = variantProp ?? (inEmphasis ? 'ghost' : 'primary');
    const isInteractive = Boolean(onClick ?? onRemove);

    const handleClick = (e: MouseEvent) => !disabled && onClick?.(e);

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if ((!disabled && e.code === 'Space') || e.code === 'Enter') {
        e.currentTarget.click();
      }

      if (!disabled && onRemove && e.code === 'Delete') {
        onRemove();
      }

      onKeyDown?.(e);
    };

    return (
      // role and tabIndex below are set whenever the tag is interactive; the
      // rule cannot see through the conditional expressions that assign them.
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions
      <span
        ref={ref}
        aria-disabled={disabled}
        className={cn(
          baseStyles,
          sizeStyles[size],
          !disabled && onRemove && removableSizeStyles[size],
          variantStyles[variant],
          disabled && 'opacity-disabled',
          rounded ? 'rounded-pill' : 'rounded-tag',
          !disabled && onClick
            ? [interactiveStyles, interactiveVariantStyles[variant]]
            : // The solid tag rests one step deeper when interactive, so white
              // text keeps AA on its lighter hover (ADR-0007, rule 5.2).
              ['cursor-text', variant === 'primary' && 'bg-primary'],
          className,
        )}
        role={isInteractive && !role ? 'button' : role}
        tabIndex={
          onClick && !disabled && typeof tabIndex === 'undefined' ? 0 : tabIndex
        }
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {icon && <Icon className="size-3.5">{icon}</Icon>}

        <span className={cn(labelStyles, labelSizeStyles[size])}>
          {children}
        </span>

        {!disabled && onRemove && (
          <Icon
            className={cn(
              'size-3.5 cursor-pointer transition active:duration-0 hover:shadow-raised-hover active:shadow-none',
              rounded ? 'rounded-pill' : 'rounded-control',
              removeVariantStyles[variant],
            )}
            data-testid="clear-icon"
            onMouseDown={e => {
              e.stopPropagation();
              onRemove();
            }}
          >
            <BiX />
          </Icon>
        )}
      </span>
    );
  },
);

Tag.displayName = 'Tag';
