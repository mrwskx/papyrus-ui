import cn from 'classnames';
import type { HTMLAttributes } from 'react';

import { Text } from '@/components/text';
import type { TextProps } from '@/components/text';
import { SkeletonProbe } from '../skeleton-probe';

export interface TextSkeletonProps
  extends
    Pick<TextProps, 'fontVariant' | 'size'>,
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> {}

export function TextSkeleton({
  className,
  fontVariant = 'primary',
  size = 'md',
  ...props
}: TextSkeletonProps) {
  return (
    <Text
      as="div"
      className={cn('relative flex flex-col justify-center', className)}
      fontVariant={fontVariant}
      size={size}
      {...props}
    >
      <SkeletonProbe />
    </Text>
  );
}
