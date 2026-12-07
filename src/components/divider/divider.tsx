import cn from 'classnames';
import type { ElementType } from 'react';

export type DividerDirection = 'horizontal' | 'vertical';

export interface DividerProps {
  as?: ElementType;
  direction?: DividerDirection;
  className?: string;
}

// The line is a border, so it takes the shared border color. `border-t-0`
// clears the top border that preflight gives an `hr`.
const directionClass: Record<DividerDirection, string> = {
  horizontal: 'w-full h-0 border-t',
  vertical: 'h-full w-0 border-t-0 border-l',
};

export function Divider({
  as: Element = 'div',
  direction = 'horizontal',
  className,
  ...props
}: DividerProps) {
  return (
    <Element
      {...props}
      className={cn('border-default', directionClass[direction], className)}
    />
  );
}
