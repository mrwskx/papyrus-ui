import type { OffsetOptions, Placement } from '@floating-ui/react';
import cn from 'classnames';
import type { ReactElement, ReactNode } from 'react';

import { Popover } from '@/components/popover';
import { Text } from '@/components/text';

// No 'click': a tooltip opens on hover or focus (WAI-ARIA tooltip pattern).
// Content shown on click or tap belongs in a Popover.
export type TooltipTrigger = 'focus' | 'hover';

export interface TooltipProps {
  /**
   * Classes for the tooltip element. Set `--pp-tooltip-max-width` here to change the maximum width of this tooltip only,
   * for example `className="[--pp-tooltip-max-width:24rem]"`.
   */
  className?: string;

  /**
   * If `true`, the tooltip will be open by default when the component is rendered.
   *
   * @default false
   */
  defaultIsOpen?: boolean;

  /**
   * The offset of the tooltip relative to its target element. It can be used to adjust the positioning of the tooltip.
   * The `OffsetOptions` allows you to specify the distance from the target element in pixels.
   *
   * @default { mainAxis: 10, alignAxis: 4 }
   */
  offset?: OffsetOptions;

  /**
   * If `true`, the tooltip will be open. It can be controlled programmatically by passing the `isOpen` prop.
   */
  isOpen?: boolean;

  /**
   * Adjusts the padding around the tooltip relative to the viewport's edges.
   * This ensures that the tooltip content is spaced away from the edges of the viewport
   * and prevents it from getting clipped when the tooltip is near the edges of the screen.
   *
   * @default 4
   */
  padding?: number;

  /**
   * The placement of the tooltip relative to the target element.
   *
   * @default 'top'
   */
  placement?: Placement;

  /**
   * The content to display inside the tooltip. Typically used for displaying short informational text.
   */
  title: ReactNode;

  /**
   * What opens the tooltip: `hover`, `focus`, or both. Pass `focus` alone for a tooltip that only keyboard focus opens.
   * For content shown on click or tap, use a Popover instead.
   *
   * @default ['focus', 'hover']
   */
  trigger?: TooltipTrigger | TooltipTrigger[];

  /**
   * Callback function that is triggered when the tooltip's visibility changes.
   * This function is called with the new `open` state, allowing you to manage the visibility of the tooltip externally.
   *
   * @param {boolean} open - The new visibility state of the tooltip. `true` means the tooltip is open, and `false` means it is closed.
   */
  onOpenChange?: (open: boolean) => void;

  /**
   * The child element that the tooltip is attached to. The tooltip will be displayed in relation to this element.
   */
  children: ReactElement;
}

const ARROW_WIDTH = 12;
const ARROW_HEIGHT = 6;
const ARROW_PADDING = 4;

const DEFAULT_OFFSET = {
  mainAxis: 10,
  alignAxis: 4,
};

const DEFAULT_TRIGGER: TooltipTrigger[] = ['focus', 'hover'];

export function Tooltip({
  className,
  offset = DEFAULT_OFFSET,
  padding = 4,
  placement = 'top',
  title,
  trigger = DEFAULT_TRIGGER,
  children,
  ...props
}: TooltipProps) {
  return (
    <Popover
      {...props}
      arrowPadding={ARROW_PADDING}
      modal={false}
      offset={offset}
      overflowPadding={padding}
      placement={placement}
      role="tooltip"
      trigger={trigger}
    >
      <Popover.Trigger>{children}</Popover.Trigger>
      <Popover.Content>
        <div
          className={cn(
            'min-h-7 w-max max-w-tooltip rounded-tooltip bg-inverse px-2 py-1 shadow-popover',
            className,
          )}
        >
          <Text as="div" className="text-inverse" size="sm">
            {title}
          </Text>
          <Popover.Arrow
            className="fill-inverse"
            height={ARROW_HEIGHT}
            width={ARROW_WIDTH}
          />
        </div>
      </Popover.Content>
    </Popover>
  );
}
