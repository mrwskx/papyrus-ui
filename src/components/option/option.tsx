import { forwardRef } from 'react';

import { MenuButton } from '@/components/menu-button';
import type { MenuButtonProps } from '@/components/menu-button';

export type OptionProps = Omit<
  MenuButtonProps,
  'as' | 'collapsed' | 'direction' | 'href' | 'size' | 'variant'
>;

export const Option = forwardRef<HTMLAnchorElement, OptionProps>(
  ({ children, ...props }, ref) => (
    <MenuButton ref={ref} role="option" variant="secondary" {...props}>
      {children}
    </MenuButton>
  ),
);

Option.displayName = 'Option';
