import cn from 'classnames';
import type { HTMLAttributes } from 'react';

import type { IconButtonProps } from '@/components/icon-button';
import { Skeleton } from '../skeleton';

export interface IconButtonSkeletonProps
  extends
    Pick<IconButtonProps, 'rounded' | 'size'>,
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> {}

export function IconButtonSkeleton({
  className,
  rounded,
  size = 'md',
  ...props
}: IconButtonSkeletonProps) {
  const sizeClasses: Record<string, string> = {
    xs: 'w-6 h-6',
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  return (
    <Skeleton
      className={cn(
        sizeClasses[size],
        rounded ? 'rounded-pill' : 'rounded-control',
        className,
      )}
      {...props}
    />
  );
}

IconButtonSkeleton.displayName = 'IconButtonSkeleton';
