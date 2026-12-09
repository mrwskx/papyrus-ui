import cn from 'classnames';
import { forwardRef } from 'react';
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ElementType,
} from 'react';

export interface LinkProps
  extends
    Omit<ButtonHTMLAttributes<HTMLElement>, 'type' | 'color'>,
    Omit<AnchorHTMLAttributes<HTMLElement>, 'color'> {
  as?: ElementType;
}

export const Link = forwardRef<HTMLElement, LinkProps>(
  (
    { as: Element = 'a', type, disabled, className, children, ...props },
    ref,
  ) => (
    <Element
      ref={ref}
      className={cn(
        !disabled
          ? // A fill-less control steps its text color (ADR-0007). Light mode has
            // no AA room to lighten, so its hover underlines instead.
            'text-primary transition-colors active:duration-0 cursor-pointer hover:text-primary-hover active:text-primary-press hover:underline dark:hover:no-underline'
          : 'text-default opacity-disabled',
        className,
      )}
      disabled={disabled}
      type={Element === 'button' && type == null ? 'button' : type}
      {...props}
    >
      {children}
    </Element>
  ),
);

Link.displayName = 'Link';
