import cn from 'classnames';
import { BiLoaderAlt } from 'react-icons/bi';

import { Icon } from '@/components/icon';
import type { IconProps } from '@/components/icon';

export type LoaderProps = Omit<IconProps, 'children'>;

export function Loader({ className, ...props }: LoaderProps) {
  return (
    <Icon className={cn('animate-spin animate-slow', className)} {...props}>
      <BiLoaderAlt />
    </Icon>
  );
}
