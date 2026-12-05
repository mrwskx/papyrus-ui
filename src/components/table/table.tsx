import cn from 'classnames';
import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

export type TableSize = 'sm' | 'md' | 'lg';

export type TableFontVariant = 'primary' | 'secondary';

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  bordered?: boolean;
  fontVariant?: TableFontVariant;
  size?: TableSize;
  striped?: boolean;
  children?: ReactNode;
}

// Literal class names: Tailwind cannot see a class built from a template.
const sizeClasses: Record<TableSize, Record<TableFontVariant, string>> = {
  sm: { primary: 'table-sm-primary', secondary: 'table-sm-secondary' },
  md: { primary: 'table-md-primary', secondary: 'table-md-secondary' },
  lg: { primary: 'table-lg-primary', secondary: 'table-lg-secondary' },
};

export const Table = forwardRef<HTMLTableElement, TableProps>(
  (
    {
      bordered,
      className,
      fontVariant = 'primary',
      size = 'md',
      striped,
      children,
      ...props
    },
    ref,
  ) => (
    <table
      {...props}
      ref={ref}
      className={cn(
        'table',
        sizeClasses[size][fontVariant],
        bordered && 'table-bordered',
        striped && 'table-striped',
        className,
      )}
    >
      {children}
    </table>
  ),
);

Table.displayName = 'Table';
