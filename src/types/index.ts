import type { ForwardedRef, HTMLAttributes, ReactElement } from 'react';

export type Maybe<T> = T | null | undefined;

// A single element a component clones to attach its own ref and props,
// such as a Popover's trigger or floating panel. It must forward its ref.
export type CloneableElement<
  E extends HTMLElement = HTMLElement,
  P = HTMLAttributes<E>,
> = ReactElement<P & { ref?: ForwardedRef<E> }>;

export type FileOrUrl = File | string;

export interface FileState {
  data: Maybe<unknown>;
  file: Maybe<File>;
  invalid: boolean;
  loading: boolean;
  name: string;
  url: Maybe<FileOrUrl>;
}

export type MaybeMultiValue<
  Value,
  IsMulti extends boolean,
> = IsMulti extends true ? readonly Value[] : Value | null;

// Standardized change handler for inputs: always (value, event?)
export type ChangeHandler<Value, E = unknown> = (
  value: Value,
  event?: E,
) => void;
