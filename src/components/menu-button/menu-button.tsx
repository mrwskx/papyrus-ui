'use client';

import cn from 'classnames';
import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ElementType, ReactNode } from 'react';

import { Icon } from '@/components/icon';

export type MenuButtonDirection = 'vertical' | 'horizontal';

export type MenuButtonSize = 'sm' | 'md' | 'lg';

export type MenuButtonVariant = 'primary' | 'secondary' | 'ghost';

const INDENT_BASE = 1.625;

export interface MenuButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  as?: ElementType;
  active?: boolean;
  collapsed?: boolean;
  danger?: boolean;
  description?: string;
  direction?: MenuButtonDirection;
  disabled?: boolean;
  indent?: number;
  selected?: boolean;
  size?: MenuButtonSize;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  variant?: MenuButtonVariant;
}

const rootDirectionClasses = {
  vertical: '',
  horizontal: 'flex-1',
};

const rootDirectionPrimaryClasses = {
  vertical: 'px-2',
  horizontal: 'py-2',
};

// A row is a raised control (ADR-0007): hover lifts it, press sinks it, and
// only the fill and shadow move, so text keeps its color in every
// state. Snapping in on press and easing out on release is `transition` plus
// `active:duration-0`.
const linkDefaultClasses =
  'relative flex justify-center items-center gap-2 rounded-control text-start transition active:duration-0 cursor-pointer focus:outline-none focus-visible:ring focus-visible:ring-focus';

const linkSizeClasses = {
  sm: 'px-2.5 py-0.5',
  md: 'px-3 py-1.5',
  lg: 'px-3.5 py-3',
};

const linkCollapsedClasses =
  'relative flex flex-col justify-center items-center gap-0.5 min-w-0 h-12 rounded-control text-center transition active:duration-0 p-1 cursor-pointer';

// `active` marks the row the keyboard has reached, its stand-in for the
// pointer, so it looks like hover. Selected is a resting state with its own
// family (ADR-0007); hover and press step from it.
const linkFamilyClasses = {
  layer: {
    rest: 'hover:bg-layer-hover hover:shadow-raised-hover active:bg-layer-press active:shadow-none',
    hover:
      'bg-layer-hover shadow-raised-hover active:bg-layer-press active:shadow-none',
  },
  muted: {
    rest: 'bg-primary-muted hover:bg-primary-muted-hover hover:shadow-raised-hover active:bg-primary-muted-press active:shadow-none',
    hover:
      'bg-primary-muted-hover shadow-raised-hover active:bg-primary-muted-press active:shadow-none',
  },
  onEmphasis: {
    rest: 'hover:bg-layer-on-emphasis-hover hover:shadow-raised-hover active:bg-layer-on-emphasis-press active:shadow-none',
    hover:
      'bg-layer-on-emphasis-hover shadow-raised-hover active:bg-layer-on-emphasis-press active:shadow-none',
  },
  strong: {
    rest: 'bg-primary-strong shadow-raised hover:bg-primary-strong-hover hover:shadow-raised-hover active:bg-primary-strong-press active:shadow-none',
    hover:
      'bg-primary-strong-hover shadow-raised-hover active:bg-primary-strong-press active:shadow-none',
  },
};

function linkFamily(variant: MenuButtonVariant, selected?: boolean) {
  if (variant === 'ghost') return selected ? 'strong' : 'onEmphasis';
  return variant === 'secondary' && selected ? 'muted' : 'layer';
}

// `option` is the only role `aria-selected` fits (WAI-ARIA); every other
// role, `menuitem` included, exposes a selected row with `aria-current`.
function menuButtonAriaCurrent(role: string, selected?: boolean) {
  return role === 'option' || !selected ? undefined : 'page';
}

function linkTextClass(
  variant: MenuButtonVariant,
  {
    collapsed,
    danger,
    selected,
  }: Pick<MenuButtonProps, 'collapsed' | 'danger' | 'selected'>,
) {
  // No danger color reaches AA on the strong fill of a selected ghost row.
  if (variant === 'ghost') {
    return danger && !selected ? 'text-danger-on-emphasis' : 'text-on-emphasis';
  }
  if (variant === 'secondary' && selected) {
    return danger ? 'text-danger-muted' : 'text-primary-muted';
  }
  if (danger) return 'text-danger';
  return collapsed ? 'text-muted' : 'text-default';
}

const iconDefaultClasses = 'size-4.5';

const iconDefaultVariantClasses = {
  primary: 'text-subtle',
  secondary: 'text-subtle',
  ghost: 'text-on-emphasis',
};

const iconDefaultSelectedVariantClasses = {
  primary: 'text-default',
  secondary: 'text-primary',
  ghost: 'text-on-emphasis',
};

const iconDefaultDangerVariantClasses = {
  primary: 'text-danger',
  secondary: 'text-danger',
  ghost: 'text-danger-on-emphasis',
};

const iconDefaultDangerSelectedVariantClasses = {
  primary: 'text-danger',
  secondary: 'text-danger',
  ghost: 'text-on-emphasis',
};

const iconCollapsedClasses = 'size-5 my-0.5';

const iconCollapsedVariantClasses = {
  primary: 'text-subtle',
  secondary: 'text-default',
  ghost: 'text-on-emphasis',
};

const iconCollapsedSelectedVariantClasses = iconDefaultSelectedVariantClasses;

const iconCollapsedDangerVariantClasses = iconDefaultDangerVariantClasses;

const iconCollapsedDangerSelectedVariantClasses = {
  primary: 'text-danger',
  secondary: 'text-primary',
  ghost: 'text-on-emphasis',
};

const labelContainerClasses = 'min-w-0 max-w-full inline-flex flex-col gap-0.5';

const labelDefaultClasses = 'font-sans block text-body-md-primary truncate';

const labelDefaultSelectedClasses =
  'font-sans block text-body-md-primary-bold truncate';

const labelCollapsedClasses = 'font-sans text-caption text-center truncate';

const labelContainerDirectionClasses = {
  vertical: 'flex-1',
  horizontal: '',
};

const descriptionBaseClasses = 'block font-sans text-caption truncate';

const descriptionVariantClasses = {
  primary: 'text-muted',
  secondary: 'text-muted',
  ghost: 'text-on-emphasis',
};

const underlineDirectionClasses = {
  vertical: 'top-1 bottom-1 -left-2 w-1',
  horizontal: '-bottom-2 left-1 right-1 h-1',
};

export const MenuButton = forwardRef<HTMLAnchorElement, MenuButtonProps>(
  (
    {
      as: Element = 'a',
      active,
      className,
      collapsed,
      danger,
      direction = 'vertical',
      disabled,
      indent = 0,
      role = 'menuitem',
      selected,
      size = 'md',
      description,
      startIcon,
      endIcon,
      variant = 'primary',
      children,
      ...props
    },
    ref,
  ) => (
    <li
      className={cn(
        rootDirectionClasses[direction],
        variant === 'primary' && rootDirectionPrimaryClasses[direction],
        className,
      )}
      role="none"
    >
      <Element
        ref={ref}
        aria-current={menuButtonAriaCurrent(role, selected)}
        aria-disabled={disabled}
        aria-selected={role === 'option' ? selected : undefined}
        className={cn(
          collapsed
            ? linkCollapsedClasses
            : [linkDefaultClasses, linkSizeClasses[size]],
          linkFamilyClasses[linkFamily(variant, selected)][
            active ? 'hover' : 'rest'
          ],
          linkTextClass(variant, { collapsed, danger, selected }),
          disabled && 'pointer-events-none opacity-disabled',
        )}
        role={role}
        {...props}
      >
        {direction === 'vertical' && !collapsed && indent > 0 && (
          <span
            className="block"
            style={{ width: `${indent * INDENT_BASE}rem` }}
          />
        )}

        {startIcon && (
          <Icon
            className={cn(
              !collapsed && [
                iconDefaultClasses,
                !danger && [
                  !selected && iconDefaultVariantClasses[variant],
                  selected && iconDefaultSelectedVariantClasses[variant],
                ],
                danger && [
                  !selected && iconDefaultDangerVariantClasses[variant],
                  selected && iconDefaultDangerSelectedVariantClasses[variant],
                ],
              ],
              collapsed && [
                iconCollapsedClasses,
                !danger && [
                  !selected && iconCollapsedVariantClasses[variant],
                  selected && iconCollapsedSelectedVariantClasses[variant],
                ],
                danger && [
                  !selected && iconCollapsedDangerVariantClasses[variant],
                  selected &&
                    iconCollapsedDangerSelectedVariantClasses[variant],
                ],
              ],
            )}
          >
            {startIcon}
          </Icon>
        )}

        <span
          className={cn(
            labelContainerClasses,
            labelContainerDirectionClasses[direction],
          )}
        >
          <span
            className={cn(
              !collapsed && [
                !selected && labelDefaultClasses,
                selected && labelDefaultSelectedClasses,
              ],
              collapsed && labelCollapsedClasses,
            )}
          >
            {children}
          </span>

          {!collapsed && description && (
            <span
              className={cn(
                descriptionBaseClasses,
                descriptionVariantClasses[variant],
              )}
            >
              {description}
            </span>
          )}
        </span>

        {!collapsed && endIcon && <Icon className="size-4.5">{endIcon}</Icon>}

        {variant === 'primary' && !disabled && (
          <span
            className={cn(
              'absolute block rounded-pill opacity-0 transition',
              underlineDirectionClasses[direction],
              !danger && 'bg-primary',
              danger && 'bg-danger',
              selected && 'opacity-100',
            )}
          />
        )}
      </Element>
    </li>
  ),
);

MenuButton.displayName = 'MenuButton';
