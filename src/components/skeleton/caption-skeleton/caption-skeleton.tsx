import cn from 'classnames';
import type { HTMLAttributes } from 'react';

import { Caption } from '@/components/caption';
import { SkeletonProbe } from '../skeleton-probe';

export type CaptionSkeletonProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
>;

export function CaptionSkeleton({ className, ...props }: CaptionSkeletonProps) {
  return (
    <Caption
      as="div"
      className={cn('relative flex flex-col justify-center', className)}
      {...props}
    >
      <SkeletonProbe />
    </Caption>
  );
}
