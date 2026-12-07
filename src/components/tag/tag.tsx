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

import { Icon } from '../icon';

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
  'gap-1.5',
];

// Size styles
const sizeStyles = {
  sm: 'min-w-6 h-4 px-1.5',
  md: 'min-w-9 h-6 px-2',
  lg: 'min-w-14 h-9 px-3',
};

// Variant styles
const variantStyles = {
  primary: ['border-transparent', 'text-on-emphasis', 'bg-primary'],
  secondary: ['border-primary-muted', 'text-primary-muted', 'bg-primary-muted'],
  tertiary: ['border-neutral-muted', 'text-default', 'bg-control'],
  info: ['border-info-muted', 'text-info-muted', 'bg-info-muted'],
  success: ['border-success-muted', 'text-success-muted', 'bg-success-muted'],
  warning: ['border-warning-muted', 'text-warning-muted', 'bg-warning-muted'],
  danger: ['border-danger-muted', 'text-danger-muted', 'bg-danger-muted'],
  ghost: ['border-on-emphasis', 'text-on-emphasis'],
};

const interactiveStyles = [
  'cursor-pointer',
  'transition-colors',
  'focus:outline-none',
];

const interactiveVariantStyles = {
  primary: [
    'hover:bg-primary-hover',
    'active:bg-primary-press',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  secondary: [
    'hover:bg-primary-muted-hover hover:shadow-hover',
    'active:bg-primary-muted-press active:shadow-none',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  tertiary: [
    'hover:bg-control-hover',
    'active:bg-control-press',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  info: [
    'hover:bg-info-muted-hover hover:shadow-hover',
    'active:bg-info-muted-press active:shadow-none',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  success: [
    'hover:bg-success-muted-hover hover:shadow-hover',
    'active:bg-success-muted-press active:shadow-none',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  warning: [
    'hover:bg-warning-muted-hover hover:shadow-hover',
    'active:bg-warning-muted-press active:shadow-none',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  danger: [
    'hover:bg-danger-muted-hover hover:shadow-hover',
    'active:bg-danger-muted-press active:shadow-none',
    'focus-visible:ring focus-visible:ring-focus',
  ],
  ghost: [
    'hover:bg-on-emphasis-hover',
    'active:bg-on-emphasis-press',
    'focus-visible:ring focus-visible:ring-current',
  ],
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
      variant = 'primary',
      onClick,
      onKeyDown,
      onRemove,
      children,
      ...props
    },
    ref,
  ) => {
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
          variantStyles[variant],
          disabled && 'opacity-disabled',
          rounded ? 'rounded-pill' : 'rounded-tag',
          !disabled && onClick
            ? [interactiveStyles, interactiveVariantStyles[variant]]
            : ['cursor-text'],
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
        {icon && <Icon className="text-sm">{icon}</Icon>}

        <span className={cn(labelStyles, labelSizeStyles[size])}>
          {children}
        </span>

        {!disabled && onRemove && (
          <Icon
            className="text-sm hover:opacity-hover cursor-pointer"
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
