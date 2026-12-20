import cn from 'classnames';
import { cloneElement, forwardRef, isValidElement } from 'react';
import type { HTMLAttributes, ImgHTMLAttributes, ReactElement } from 'react';

import { Icon } from '@/components/icon';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * image element to be rendered within the avatar.
   */
  children?: ReactElement | null;

  /**
   * Additional class name(s) to apply to the avatar component.
   */
  className?: string;

  /**
   * icon to be rendered within the avatar.
   */
  icon?: ReactElement;

  /**
   * Placeholder text to display in case the avatar content is not available.
   */
  placeholder?: string;

  /**
   * Size of the avatar.
   */
  size?: AvatarSize;
}

function formatText(str: string, count: number): string {
  return str
    .split(' ')
    .slice(0, count)
    .map(w => w.charAt(0).toUpperCase())
    .join('');
}

const sizeMap: Record<AvatarSize, string> = {
  xs: 'size-5',
  sm: 'size-6',
  md: 'size-8',
  lg: 'size-12',
  xl: 'size-16',
  '2xl': 'size-20',
};

const iconSizeMap: Record<AvatarSize, string> = {
  xs: 'size-3.5',
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-7.5',
  xl: 'size-9',
  '2xl': 'size-12',
};

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ icon, placeholder, size = 'md', className, children, ...props }, ref) => {
    const showsInitials = !children && !icon;
    // The initials abbreviate the name, so the full name labels the avatar.
    const label = showsInitials && placeholder ? placeholder : undefined;

    return (
      <span
        ref={ref}
        aria-label={label}
        className={cn(
          '@container relative inline-flex items-center justify-center rounded-pill overflow-hidden',
          sizeMap[size],
          className?.includes('bg-') ? '' : 'bg-primary',
          className,
        )}
        role={label && 'img'}
        {...props}
      >
        {showsInitials && (
          // `text-box` trims to the cap height, so the capitals, not the em
          // box, sit on the circle's center. Browsers without it ignore it.
          <span
            aria-hidden
            className="absolute font-sans text-on-emphasis text-initials [text-box:trim-both_cap_alphabetic]"
          >
            {/* Two wide capitals overflow a 20–24px circle at the 12px floor. */}
            {formatText(
              placeholder ?? '',
              size === 'xs' || size === 'sm' ? 1 : 2,
            )}
          </span>
        )}

        {!children && icon && (
          <Icon className={cn('absolute text-on-emphasis', iconSizeMap[size])}>
            {icon}
          </Icon>
        )}

        {children &&
          isValidElement<ImgHTMLAttributes<HTMLImageElement>>(children) &&
          cloneElement(children, {
            className: cn(
              'absolute w-full h-full object-cover',
              children.props.className,
            ),
          })}
      </span>
    );
  },
);

Avatar.displayName = 'Avatar';
