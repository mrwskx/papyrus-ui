import { Skeleton } from './skeleton';

// The invisible glyphs give the line the height of the type around it; the
// bar is drawn over them at the font size. The parent must be `relative`.
export function SkeletonProbe() {
  return (
    <>
      <span aria-hidden="true" className="invisible">
        Aa
      </span>
      <Skeleton className="absolute h-[1em] w-full rounded-skeleton" />
    </>
  );
}
