import { addons } from 'storybook/manager-api';

import { darkTheme, theme } from './theme';

addons.setConfig({
  // The branded theme for the system setting until storybook-dark-mode takes over.
  theme: window.matchMedia('(prefers-color-scheme: dark)').matches
    ? darkTheme
    : theme,
  isFullscreen: false,
  showPanel: true,
  panelPosition: 'bottom',
  isToolshown: true,
});
