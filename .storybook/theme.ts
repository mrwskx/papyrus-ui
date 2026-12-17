import { create } from 'storybook/theming';

// The palette's hex values, which main.ts reads out of src/theme.css.
const palette = JSON.parse(process.env.PAPYRUS_PALETTE ?? '{}') as Record<
  string,
  string
>;

const brand = {
  brandTitle: 'Papyrus UI',
  colorPrimary: palette['cobalt-600'],
  colorSecondary: palette['cobalt-600'],
  fontBase: '"DM Sans", sans-serif',
  fontCode: '"IBM Plex Mono", monospace',
};

export const theme = create({
  ...brand,
  base: 'light',
  brandImage: '/images/logo-light.svg',
  appBg: palette['slate-50'],
  appBorderColor: palette['slate-200'],
  textColor: palette['slate-950'],
  textMutedColor: palette['slate-600'],
  textInverseColor: palette['slate-50'],
  barTextColor: palette['slate-600'],
  barSelectedColor: palette['cobalt-600'],
  barHoverColor: palette['cobalt-600'],
  inputBorder: palette['slate-300'],
  inputTextColor: palette['slate-950'],
});

export const darkTheme = create({
  ...brand,
  base: 'dark',
  brandImage: '/images/logo-dark.svg',
  appBg: palette['slate-950'],
  appContentBg: palette['slate-975'],
  appPreviewBg: palette['slate-975'],
  appBorderColor: palette['slate-800'],
  textColor: palette['slate-50'],
  textMutedColor: palette['slate-300'],
  textInverseColor: palette['slate-950'],
  barBg: palette['slate-950'],
  barTextColor: palette['slate-300'],
  barSelectedColor: palette['cobalt-400'],
  barHoverColor: palette['cobalt-400'],
  inputBg: palette['slate-900'],
  inputBorder: palette['slate-700'],
  inputTextColor: palette['slate-50'],
});
