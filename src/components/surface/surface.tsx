import cn from 'classnames';
import { forwardRef } from 'react';
import type { ElementType, HTMLAttributes } from 'react';

import { SurfaceContext } from './surface.context';

export type SurfaceVariant =
  'canvas' | 'sunken' | 'raised' | 'overlay' | 'emphasis';

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  /**
   * The element to render.
   *
   * @default 'div'
   */
  as?: ElementType;

  /**
   * The surface role: its fill, with the shadow, border and radius ADR-0009 pairs with it.
   * `emphasis` makes `ghost` the default variant of the controls inside it.
   *
   * @default 'canvas'
   */
  variant?: SurfaceVariant;
}

const variantStyles: Record<SurfaceVariant, string> = {
  canvas: 'bg-canvas text-default',
  sunken: 'bg-sunken rounded-block',
  raised: 'bg-raised shadow-raised rounded-block',
  overlay: 'bg-overlay shadow-popover border border-default rounded-floating',
  emphasis: 'bg-emphasis text-on-emphasis',
};

export const Surface = forwardRef<HTMLElement, SurfaceProps>(
  ({ as: Element = 'div', variant = 'canvas', className, ...props }, ref) => (
    <SurfaceContext.Provider value={variant}>
      <Element
        {...props}
        ref={ref}
        className={cn(variantStyles[variant], className)}
      />
    </SurfaceContext.Provider>
  ),
);

Surface.displayName = 'Surface';
