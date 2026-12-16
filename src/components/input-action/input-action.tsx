import cn from 'classnames';
import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

export interface InputActionProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
}

export const InputAction = forwardRef<HTMLDivElement, InputActionProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex items-center justify-center min-w-6 [--pp-icon-size:--spacing(4.5)] [:where(&>svg)]:size-(--pp-icon-size)',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);

InputAction.displayName = 'InputAction';
