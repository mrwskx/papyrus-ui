import cn from 'classnames';
import type { HTMLAttributes } from 'react';

import { Heading } from '@/components/heading';
import type { HeadingProps } from '@/components/heading';
import { SkeletonProbe } from '../skeleton-probe';

export interface HeadingSkeletonProps
  extends
    Pick<HeadingProps, 'fontVariant' | 'level'>,
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> {}

export function HeadingSkeleton({
  className,
  fontVariant = 'primary',
  level = 1,
  ...props
}: HeadingSkeletonProps) {
  return (
    <Heading
      as="div"
      className={cn('relative flex flex-col justify-center', className)}
      fontVariant={fontVariant}
      level={level}
      {...props}
    >
      <SkeletonProbe />
    </Heading>
  );
}
