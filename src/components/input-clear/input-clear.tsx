import type { HTMLAttributes } from 'react';
import { BiX } from 'react-icons/bi';

import { IconButton } from '@/components/icon-button';

export interface InputClearProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'onMouseDown'
> {
  /**
   * Accessible name of the clear action.
   */
  label: string;
  /**
   * Called when the clear action is pressed.
   */
  onClear: () => void;
}

export function InputClear({ label, onClear, ...props }: InputClearProps) {
  return (
    <IconButton
      {...props}
      aria-label={label}
      size="xs"
      tabIndex={-1}
      variant="plain"
      // Mouse down, not click, so preventDefault keeps focus in the input.
      onMouseDown={e => {
        e.preventDefault();
        e.stopPropagation();
        onClear();
      }}
    >
      <BiX />
    </IconButton>
  );
}
