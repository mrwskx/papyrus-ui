import cn from 'classnames';
import { forwardRef } from 'react';
import type { AllHTMLAttributes, ElementType } from 'react';

export interface CaptionProps extends Omit<
  AllHTMLAttributes<HTMLElement>,
  'as'
> {
  /**
   * Specifies the HTML element type to render the caption as.
   * Can be any valid HTML element.
   *
   * @default 'span'
   */
  as?: ElementType;

  /**
   * Applies bold styling to the caption.
   *
   * @default false
   */
  bold?: boolean;
}

export const Caption = forwardRef<HTMLElement, CaptionProps>(
  ({ as: Element = 'p', bold = false, className, children, ...props }, ref) => (
    <Element
      {...props}
      ref={ref}
      className={cn(
        'font-sans',
        bold ? 'text-caption-bold' : 'text-caption',
        className,
      )}
    >
      {children}
    </Element>
  ),
);

Caption.displayName = 'Caption';
