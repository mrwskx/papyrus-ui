# Papyrus UI

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/cover-dark.svg" />
  <img alt="Papyrus UI" src=".github/cover-light.svg" />
</picture>

A modern React UI kit with fundamental components built on Tailwind CSS, designed for rapid application development with a consistent design system.

## Features

- 🎨 **Design System**: Consistent, accessible components following modern design principles
- ⚡ **Tailwind CSS**: Built with Tailwind CSS for rapid styling and customization
- 🎯 **TypeScript**: Full TypeScript support with comprehensive type definitions
- 🔧 **Customizable**: Theming and customization through CSS tokens
- 📱 **Responsive**: Mobile-first responsive design out of the box

## Quick Start

### 1. Installation

Install the package using npm:

```bash
npm install tailwindcss papyrus-ui
```

### 2. Setup Tailwind CSS

Import the theme after Tailwind in your CSS entry point:

```css
@import 'tailwindcss';
@import 'papyrus-ui/theme.css';
```

That's it — no `@plugin`, `@custom-variant` or `@source` line to add. papyrus-ui ships
ESM only. `import` works everywhere; `require('papyrus-ui')` also works on
Node 20.19+ and 22.12+, which load a synchronous ESM graph unflagged. Jest's CommonJS runtime
doesn't transform `node_modules` by default, so Jest users should add `papyrus-ui` to
[`transformIgnorePatterns`](https://jestjs.io/docs/configuration#transformignorepatterns-arraystring)
or move to [Vitest](https://vitest.dev).

### 3. Load the fonts

The theme names `DM Sans`, `Vollkorn` and `IBM Plex Mono` as the sans, serif and mono
font families. Load them in your app (e.g. via `next/font`, a `<link>` to Google Fonts,
or self-hosted `@font-face` rules) — the stylesheet only references the names, it does
not load the fonts.

For example, via Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;800&family=Vollkorn:wght@500;700&family=IBM+Plex+Mono&display=swap"
  rel="stylesheet"
/>
```

### 4. Use Components

Start using components in your application:

```tsx
import { Button, TextInput, Tag } from 'papyrus-ui';

function App() {
  return (
    <div className="p-4">
      <Button>Click Me!</Button>
      <TextInput placeholder="Enter text..." />
      <Tag>Label</Tag>
    </div>
  );
}
```

## Component Library

The library includes a comprehensive set of 40+ components organized into logical categories:

### 🎯 **Core Interactive Elements**

- **Button** - Primary interaction element for actions and navigation
- **IconButton** - Compact button optimized for icon-only interactions
- **Link** - Accessible navigation link with hover states

### 📝 **Form Components**

- **TextInput** - Text field with error states and validation
- **NumericInput** - Number input with formatting and step controls
- **TimeInput** - Time picker supporting 12/24 hour formats
- **Textarea** - Multi-line text area with error handling
- **Select** - Dropdown for single or multiple option selection
- **Checkbox** - Multi-option selection input
- **CheckboxGroup** - Coordinated checkbox group with shared state
- **Radio** - Single-option selection from multiple choices
- **RadioGroup** - Radio button group with single-selection logic
- **Range** - Slider input with real-time value display
- **Autocomplete** - Input with type-ahead suggestions and filtering
- **ImageInput** - Image upload input with dropzone preview and multi-select support
- **InputMessage** - Validation feedback and user guidance messages

### 🏷️ **Data Display**

- **Tag** - Visual element for categories and status indicators
- **Badge** - Compact notification badge for counts and alerts
- **Avatar** - User representation with fallback to initials
- **Skeleton** - Loading placeholder that maintains layout
- **Icon** - Consistent SVG icon wrapper with uniform sizing

### 📊 **Data Presentation**

- **Table** - Feature-rich table with variants, borders, and striped rows

### 📝 **Typography**

- **Heading** - Semantic heading hierarchy (h1-h6) with consistent styling
- **Text** - Typography component for paragraphs and content
- **Label** - Accessible form labels with essential context
- **Caption** - Caption text for images and supplementary info
- **Quote** - Blockquote with citation support
- **OList** - Ordered lists with various styling options
- **UList** - Unordered lists with customizable bullets
- **Marker** - Custom marker container for unordered lists
- **Code** - Inline code snippet styling for text content
- **CodeBlock** - Formatted code display with syntax highlighting, line numbers, and copy support

### 🎨 **Layout & Structure**

- **Divider** - Clean separators for visual organization

### 🎪 **Overlays & Modals**

- **Dialog** - Modal system with backdrop and focus management
- **Popover** - Floating content overlay with smart positioning
- **Tooltip** - Information popup on hover, click, or focus
- **Snackbar** - Discreet notification with auto-dismiss

### 🍽️ **Navigation & Menus**

- **Menu** - Dropdown navigation with keyboard accessibility
- **MenuBar** - Horizontal navigation bar for applications
- **DropdownMenu** - Context-sensitive menu with positioning

### ⚡ **Feedback & States**

- **Alert** - Prominent notification for critical messages
- **Loader** - Loading indicator in various sizes

## Styling your app

Style your own layout with the same shared tokens the components read, so it follows the
theme with them. `papyrus-ui/theme.css` already puts `body` on `canvas` with the default text
color and the sans font.

### Surfaces

| Role      | Utility      | For                                                  |
| --------- | ------------ | ---------------------------------------------------- |
| `canvas`  | `bg-canvas`  | The page itself                                      |
| `sunken`  | `bg-sunken`  | Wells, code and recessed side regions                |
| `raised`  | `bg-raised`  | In-flow cards and panels                             |
| `overlay` | `bg-overlay` | Floating layers you build yourself, such as a drawer |

Separate neighboring surfaces with `border-default` or a shadow role (`shadow-raised`,
`shadow-popover`, `shadow-dialog`), never with a fill alone: in light mode `raised` and
`overlay` may share the canvas fill. A region filled with `bg-emphasis`, such as an accent
sidebar, holds controls in their `ghost` variant.

```tsx
import { Menu } from 'papyrus-ui';

function AppShell({ children }) {
  return (
    <div className="flex min-h-screen">
      <nav className="w-64 bg-emphasis p-3">
        <Menu variant="ghost">
          <Menu.Item selected>Overview</Menu.Item>
          <Menu.Item>Reports</Menu.Item>
          <Menu.Item>Settings</Menu.Item>
        </Menu>
      </nav>

      <div className="flex-1">
        <header className="border-b border-default px-6 py-3">…</header>
        <main className="p-6">
          <section className="bg-raised shadow-raised rounded-block p-4">
            {children}
          </section>
        </main>
      </div>
    </div>
  );
}
```

### App tokens

A color no shared token covers, such as a hero banner, is an app token: declare it in your
CSS with a light and a dark value, and use its utility in markup. Base tokens
(`--pp-cobalt-100`) and raw colors belong in that declaration, never in a class string.

```css
@import 'tailwindcss';
@import 'papyrus-ui/theme.css';

/* `inline`, so the utility reads the variable on the element and follows nested themes. */
@theme inline {
  --background-color-hero: var(--app-bg-hero);
}

:root,
.light {
  --app-bg-hero: var(--pp-cobalt-100);
}

@media (prefers-color-scheme: dark) {
  :root:not(.light) {
    --app-bg-hero: var(--pp-cobalt-900);
  }
}

.dark {
  --app-bg-hero: var(--pp-cobalt-900);
}
```

```tsx
<section className="bg-hero p-6">…</section>
```

### Lint preset

`papyrus-ui/eslint` keeps class strings on tokens. It rejects Tailwind's palette
(`bg-gray-500`, `text-white`), arbitrary colors (`bg-[#ffdd00]`), base tokens
(`bg-(--pp-cobalt-800)`), Tailwind's radius, shadow and typography scales (`rounded-lg`,
`shadow-md`, `text-sm`, `font-medium`, `leading-none`), and arbitrary properties that set a
color or shadow token (`[--pp-bg-primary:red]`). Spacing, sizing and layout utilities
(`p-3`, `w-64`) stay allowed. It reads class strings only, never CSS or the `style` prop.

```bash
npm install -D eslint eslint-plugin-better-tailwindcss
```

```js
// eslint.config.js
import { papyrus } from 'papyrus-ui/eslint';

export default [
  // …your own config, including a parser for JSX
  {
    ...papyrus({ entryPoint: 'src/index.css' }), // the file that imports the theme
    files: ['src/**/*.{jsx,tsx}'],
  },
];
```

## Customization

### Global overrides

Set the `--pp-*` tokens in your own stylesheet, after the theme import. A token that varies by
theme (a color or a shadow) takes a value in each theme block, as an app token does; radius
and size tokens are set once:

```css
:root {
  --pp-radius-control: 0.25rem;
  --pp-tooltip-max-width: 20rem;
}
```

### Instance overrides

To restyle one element, such as a one-off "Buy me a coffee" button, write a CSS class that sets
the tokens the component reads, for every state and both themes, and pass it through
`className`:

```css
.coffee-button {
  --pp-bg-primary-strong: var(--pp-ochre-400);
  --pp-bg-primary-strong-hover: var(--pp-ochre-300);
  --pp-bg-primary-strong-press: var(--pp-ochre-500);
  --pp-fg-on-emphasis: var(--pp-slate-950);

  @variant dark {
    --pp-bg-primary-strong: var(--pp-ochre-500);
    --pp-bg-primary-strong-hover: var(--pp-ochre-400);
    --pp-bg-primary-strong-press: var(--pp-ochre-600);
  }
}
```

```tsx
<Button className="coffee-button">Buy me a coffee</Button>
```

A token that doesn't vary by theme, such as a radius or a size, may be set inline with an
arbitrary property: `<Tooltip className="[--pp-tooltip-max-width:24rem]">`. Use `style` to set
a `--pp-*` token only for a color known at runtime, such as a user's chosen accent. Overlays
render in a portal, so set an override on their content through that component's `className`,
not on a wrapper around the trigger:

```tsx
<Popover.Content className="coffee-button">…</Popover.Content>
```

### Component Variants

Most components support multiple variants and sizes:

```tsx
// Button variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="tertiary">Tertiary</Button>

// Button sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

## Dark mode

The theme follows the system setting by default, with no script and no flash on a statically
generated page. Add a `.light` or `.dark` class to any element — `<html>` included — to
override it for that element and everything inside it: that element and its contents become
their own **theme scope**, independent of the page around it.

```html
<html class="dark">
  …
</html>
```

The theme stylesheet ships a matching `dark` variant, so your own `dark:` utilities and
`@variant dark` blocks follow the same rule with no setup of your own.

CSS can't read `localStorage`, so remembering a user's chosen theme across visits still needs a
small script. Run it in `<head>`, before the stylesheet paints, so there's no flash of the wrong
theme:

```html
<script>
  (function () {
    var saved = localStorage.getItem('theme'); // 'light' | 'dark' | null
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.classList.add(saved);
    }
  })();
</script>
```

## Browser Support

Papyrus UI supports the browsers Tailwind CSS 4 supports: Safari 16.4+, Chrome 111+ and
Firefox 128+.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Contributing

We welcome contributions to enhance Papyrus UI! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add some amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Setup

```bash
# Clone the repository
git clone https://github.com/mrwskx/papyrus-ui.git

# Install dependencies
cd papyrus-ui
pnpm install

# Start development
pnpm storybook

# Run tests
pnpm test

# Build the package
pnpm build
```

For bug reports and feature requests, please [open an issue](https://github.com/mrwskx/papyrus-ui/issues) on GitHub.
