import cn from 'classnames';
import type { HTMLAttributes } from 'react';

import { Label } from '@/components/label';
import { SkeletonProbe } from '../skeleton-probe';

export type LabelSkeletonProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
>;

export function LabelSkeleton({ className, ...props }: LabelSkeletonProps) {
  return (
    <Label
      as="div"
      className={cn('relative flex flex-col justify-center', className)}
      {...props}
    >
      <SkeletonProbe />
    </Label>
  );
}
