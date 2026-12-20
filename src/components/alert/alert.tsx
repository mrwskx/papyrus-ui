import cn from 'classnames';
import type {
  ComponentType,
  HTMLAttributes,
  ReactElement,
  ReactNode,
} from 'react';
import type { IconBaseProps } from 'react-icons';
import {
  BiCheckCircle,
  BiError,
  BiErrorCircle,
  BiInfoCircle,
  BiX,
} from 'react-icons/bi';

import { Heading } from '@/components/heading';
import { Icon } from '@/components/icon';
import { IconButton } from '@/components/icon-button';
import { Text } from '@/components/text';

export type AlertVariant =
  'primary' | 'secondary' | 'info' | 'danger' | 'warning' | 'success';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  closeLabel?: string;
  icon?: ReactElement;
  message: string;
  variant?: AlertVariant;
  onClose?: () => void;
  children?: ReactNode;
}

const iconByVariant: Record<AlertVariant, ComponentType<IconBaseProps>> = {
  primary: BiInfoCircle,
  secondary: BiInfoCircle,
  info: BiInfoCircle,
  danger: BiErrorCircle,
  warning: BiError,
  success: BiCheckCircle,
};

const rootVariantClasses = {
  primary: 'border-primary-muted bg-primary-muted text-primary-muted',
  secondary: 'border-neutral-muted bg-neutral-muted text-neutral-muted',
  info: 'border-info-muted bg-info-muted text-info-muted',
  success: 'border-success-muted bg-success-muted text-success-muted',
  warning: 'border-warning-muted bg-warning-muted text-warning-muted',
  danger: 'border-danger-muted bg-danger-muted text-danger-muted',
};

const iconVariantClasses = {
  primary: 'text-primary',
  secondary: 'text-neutral',
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
};

export function Alert({
  closeLabel = 'Close',
  icon,
  message,
  variant = 'primary',
  className,
  role = 'alert',
  onClose,
  children,
  ...props
}: AlertProps) {
  const IconComponent = iconByVariant[variant];

  return (
    <div
      {...props}
      className={cn(
        'relative flex items-center rounded-block border gap-3 ps-3 py-2 overflow-hidden',
        rootVariantClasses[variant],
        onClose ? 'pe-8' : 'pe-3',
        className,
      )}
      role={role}
    >
      {/* A minimum, not a fixed size, so a larger custom icon such as an
          Avatar keeps its own size. */}
      <Icon
        className={cn('size-auto min-w-6 min-h-6', iconVariantClasses[variant])}
      >
        {icon ?? <IconComponent size="1em" />}
      </Icon>

      <div className="flex-1 overflow-hidden">
        {children ? (
          <>
            <Heading as="div" className="mb-0.5" level={5}>
              {message}
            </Heading>
            <Text as="div" className="text-muted" size="sm">
              {children}
            </Text>
          </>
        ) : (
          <Text as="div">{message}</Text>
        )}
      </div>

      {onClose && (
        <IconButton
          aria-label={closeLabel}
          className="absolute top-1.5 end-1.5"
          size="xs"
          variant="plain"
          onClick={onClose}
        >
          <BiX />
        </IconButton>
      )}
    </div>
  );
}
