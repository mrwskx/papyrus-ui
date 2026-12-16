import cn from 'classnames';
import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

export interface IconProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children'
> {
  /**
   * The icon content to be rendered.
   */
  children: ReactNode;
}

/**
 * Renders at `1em`, so an inline icon follows its text role. A `size-*` class
 * on `className` sizes the box, and the SVG fills it.
 */
export const Icon = forwardRef<HTMLElement, IconProps>(
  ({ className, children, ...props }, ref) => (
    <span
      ref={ref}
      // The default sits in `:where()`, zero specificity, so a caller's
      // `size-*` wins whichever order Tailwind emits them in.
      className={cn(
        'inline-flex align-[-0.125em] [:where(&)]:size-(--pp-icon-size) [&>svg]:size-full',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  ),
);

Icon.displayName = 'Icon';
