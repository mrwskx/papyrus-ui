import { DocsContainer } from '@storybook/addon-docs/blocks';
import type { Preview } from '@storybook/react-vite';
import cn from 'classnames';
import type { ComponentProps, ReactElement } from 'react';
import { useDarkMode } from 'storybook-dark-mode';

import { Code, CodeBlock, Heading, Link, OList, Text, UList } from '../src';

import { darkTheme, theme } from './theme';

import './style.css';

interface CodeProps {
  className?: string;
  children: string;
}

function ThemedDocsContainer(props: ComponentProps<typeof DocsContainer>) {
  return <DocsContainer {...props} theme={useDarkMode() ? darkTheme : theme} />;
}

const preview: Preview = {
  parameters: {
    layout: 'centered',
    viewMode: 'docs',
    // A violation fails the story's test, not only the a11y panel.
    a11y: { test: 'error' },
    darkMode: {
      light: theme,
      dark: darkTheme,
      stylePreview: true,
    },
    backgrounds: {
      options: {
        primary: {
          name: 'Primary',
          value: '#056CF2',
        },

        tertiary: {
          name: 'Tertiary',
          value: '#f7f7f7',
        },

        white: {
          name: 'White',
          value: '#ffffff',
        },

        black: {
          name: 'Black',
          value: '#000000',
        },
      },
    },
    controls: {
      hideNoControlsWarning: true,
    },
    options: {
      // Onboarding first, in setup order; then components from building blocks
      // to feedback. Unlisted entries keep their file order.
      storySort: {
        order: [
          'Get started',
          ['Installation', 'Theming', 'Linting'],
          'Typography',
          'Layout',
          'Inputs',
          'Navigation',
          'Data Display',
          'Feedback',
        ],
      },
    },
    // fn() spies log actions in the canvas; an app passes its own handlers.
    // Replaces the default filter, which drops undefined props.
    jsx: {
      filterProps: (value: unknown) =>
        value !== undefined &&
        !(typeof value === 'function' && 'mock' in value),
    },
    docs: {
      // Readers copy the code more often than they open a toggle for it.
      canvas: { sourceState: 'shown' },
      container: ThemedDocsContainer,
      components: {
        a: Link,
        h1: ({ className, ...props }: ComponentProps<typeof Heading>) => (
          <Heading
            className={cn('sb-unstyled mb-4', className)}
            level={1}
            {...props}
          />
        ),
        h2: ({ className, ...props }: ComponentProps<typeof Heading>) => (
          <Heading
            className={cn(
              'sb-unstyled mt-10 mb-4 pb-1 border-b border-default first:mt-0',
              className,
            )}
            level={2}
            {...props}
          />
        ),
        h3: ({ className, ...props }: ComponentProps<typeof Heading>) => (
          <Heading
            className={cn('sb-unstyled my-4 first:mt-0', className)}
            level={3}
            {...props}
          />
        ),
        p: ({ className, ...props }: ComponentProps<typeof Text>) => (
          <Text
            as="p"
            className={cn('sb-unstyled my-4 first:mt-0 last:mb-0', className)}
            size="sm"
            {...props}
          />
        ),
        ul: ({ className, ...props }: ComponentProps<typeof UList>) => (
          <UList
            className={cn('sb-unstyled my-4 first:mt-0 last:mb-0', className)}
            {...props}
          />
        ),
        ol: ({ className, ...props }: ComponentProps<typeof OList>) => (
          <OList
            className={cn('sb-unstyled my-4 first:mt-0 last:mb-0', className)}
            {...props}
          />
        ),
        code: (props: ComponentProps<typeof Code>) => (
          <Code size="sm" {...props} />
        ),
        // A fenced block arrives as <pre><code class="language-x">; without
        // this, the `code` mapping above renders it as inline code.
        pre: ({ children }: { children: ReactElement<CodeProps> }) => (
          <CodeBlock
            className="sb-unstyled my-4 first:mt-0 last:mb-0"
            language={children.props.className?.replace('language-', '')}
            size="sm"
          >
            {children.props.children.trimEnd()}
          </CodeBlock>
        ),
      },
    },
  },
};

export default preview;
