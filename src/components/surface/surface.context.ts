import { createContext, useContext } from 'react';

import type { SurfaceVariant } from './surface';

// ADR-0009 rule 3: controls inside an Emphasis region rest on their ghost
// variant. Every Surface provides its own variant, so a nested one resets it.
export const SurfaceContext = createContext<SurfaceVariant | undefined>(
  undefined,
);

/** The variant of the nearest `Surface`, or `undefined` outside one. */
export function useSurfaceVariant() {
  return useContext(SurfaceContext);
}
