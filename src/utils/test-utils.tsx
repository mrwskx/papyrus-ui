import {
  cleanup,
  fireEvent,
  render as renderTest,
  screen,
  waitFor,
  waitForElementToBeRemoved,
  renderHook,
} from '@testing-library/react';
import type { RenderOptions, RenderResult } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { configureAxe } from 'jest-axe';
import { act } from 'react';
import type { ReactElement } from 'react';

export type RenderFn<T = unknown> = (
  component: ReactElement,
  ...rest: never[]
) => T;

export const render: RenderFn<RenderResult> = (
  component,
  options?: RenderOptions,
) => renderTest(component, options);

export const axe = configureAxe({
  rules: {
    // disabled landmark rules when testing isolated components.
    region: { enabled: false },
  },
});

export {
  act,
  cleanup,
  fireEvent,
  renderHook,
  screen,
  userEvent,
  waitFor,
  waitForElementToBeRemoved,
};
