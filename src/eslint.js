import betterTailwindcss from 'eslint-plugin-better-tailwindcss';

// A class ends in its utility; anything before the last `:` is a variant.
const utilityPattern = body => `(?:^|:)!?${body}!?$`;

const PALETTE = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'taupe',
  'mauve',
  'mist',
  'olive',
  // The role scales removed in 0.12.0.
  'primary',
  'info',
  'success',
  'warning',
  'danger',
].join('|');

const BASE_HUES = 'brick|cobalt|moss|ochre|slate|steel';

const SIZES = '2xs|xs|sm|md|lg|xl|2xl|3xl|4xl';
const SIDES = 't|r|b|l|s|e|x|y|tl|tr|br|bl|ss|se|es|ee';

const RESTRICTED_CLASSES = [
  {
    pattern: utilityPattern(
      `[a-z-]+-(?:${PALETTE})-(?:50|[1-9]00|950)(?:/\\S+)?`,
    ),
    message:
      'Tailwind palette color: use a shared token (bg-sunken, text-muted) or an app token.',
  },
  {
    pattern: utilityPattern('[a-z-]+-(?:white|black)(?:/\\S+)?'),
    message: 'White and black: use a shared token or an app token.',
  },
  {
    pattern: utilityPattern(
      '[a-z-]+-\\[(?:color:|#|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\\()\\S*',
    ),
    message: 'Arbitrary color: declare an app token in CSS.',
  },
  {
    pattern: `--pp-(?:${BASE_HUES})-\\d`,
    message: 'Base token: base tokens belong in CSS, behind an app token.',
  },
  {
    pattern: utilityPattern(`rounded(?:-(?:${SIDES}))?(?:-(?:${SIZES}|full))?`),
    message:
      'Tailwind radius: use a radius role (rounded-control, rounded-pill).',
  },
  {
    pattern: utilityPattern(
      `(?:shadow(?:-(?:${SIZES}))?|inset-shadow-(?:2xs|xs|sm))`,
    ),
    message:
      'Tailwind shadow: use a shadow role (shadow-popover, shadow-raised).',
  },
  {
    pattern: utilityPattern(
      `(?:text-(?:base|${SIZES}|[5-9]xl)(?:/\\S+)?|text-\\[(?:length:)?[\\d.]\\S*|font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\\[(?:weight:)?\\d\\S*)|leading-\\S+|tracking-\\S+)`,
    ),
    message: 'Tailwind typography: use a text role (text-body-md-primary).',
  },
  {
    // ADR-0002 names the property as its own segment, after `--pp-` for a
    // shared token and after the component for a component token.
    pattern: utilityPattern(
      '\\[--pp-(?:[a-z0-9]+-)*(?:bg|fg|border|ring|shadow)(?:-[a-z0-9-]+)?:\\S+\\]',
    ),
    message:
      'This sets a token that varies by theme: set it from a CSS class, for both themes.',
  },
];

/**
 * Keeps class strings on Papyrus tokens (ADR-0008).
 *
 * @param {{ entryPoint: string }} options The app's CSS entry point.
 */
export function papyrus({ entryPoint }) {
  return {
    name: 'papyrus-ui/tokens',
    plugins: { 'better-tailwindcss': betterTailwindcss },
    settings: { 'better-tailwindcss': { entryPoint } },
    rules: {
      'better-tailwindcss/no-restricted-classes': [
        'error',
        { restrict: RESTRICTED_CLASSES },
      ],
    },
  };
}
