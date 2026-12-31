import cn from 'classnames';
import copy from 'copy-to-clipboard';
import { forwardRef, useLayoutEffect, useRef, useState } from 'react';
import type { AllHTMLAttributes } from 'react';
import { BiCopy } from 'react-icons/bi';

import { IconButton } from '@/components/icon-button';
import { useMergeRefs } from '@/hooks';

export type CodeBlockSize = 'sm' | 'md';

export interface CodeBlockProps extends Omit<
  AllHTMLAttributes<HTMLPreElement>,
  'size' | 'wrap'
> {
  /**
   * The code content to display.
   */
  children?: string;

  /**
   * Specifies the programming language for syntax highlighting context.
   * This is mainly for semantic purposes and accessibility.
   */
  language?: string;

  /**
   * Defines the size of the code block text.
   *
   * @default 'md'
   */
  size?: CodeBlockSize;

  /**
   * Whether to show line numbers.
   *
   * @default false
   */
  showLineNumbers?: boolean;

  /**
   * Whether to wrap the code block.
   *
   * @default false
   */
  wrap?: boolean;

  /**
   * Custom label for the copy button.
   *
   * @default 'Copy to clipboard'
   */
  copyLabel?: string;

  /**
   * Callback function that is called when the code is copied to the clipboard.
   */
  onCopy?: () => void;
}

function codeLabel(language?: string) {
  switch (language?.toLowerCase()) {
    case 'js':
    case 'javascript':
      return 'JavaScript code';
    case 'ts':
    case 'typescript':
      return 'TypeScript code';
    default:
      return language ? `${language} code` : 'Code';
  }
}

export const CodeBlock = forwardRef<HTMLPreElement, CodeBlockProps>(
  (
    {
      'aria-label': label,
      'aria-labelledby': labelledBy,
      copyLabel = 'Copy to clipboard',
      className,
      children,
      language,
      size = 'md',
      showLineNumbers = false,
      wrap = false,
      onCopy,
      ...props
    },
    ref,
  ) => {
    const preRef = useRef<HTMLPreElement>(null);
    const mergedRef = useMergeRefs(ref, preRef);
    const [scrollable, setScrollable] = useState(false);

    useLayoutEffect(() => {
      const pre = preRef.current;
      if (!pre) return undefined;

      const measure = () => {
        setScrollable(!wrap && pre.scrollWidth > pre.clientWidth);
      };
      measure();
      if (wrap || typeof ResizeObserver === 'undefined') return undefined;

      const observer = new ResizeObserver(measure);
      observer.observe(pre);
      return () => {
        observer.disconnect();
      };
    }, [children, wrap, size, showLineNumbers]);

    const lines = children ? children.split('\n') : [];
    const lineNumbers = lines.map((_, index) => index + 1);
    const hasContent = children && children.trim().length > 0;

    return (
      <div className={cn('relative', className)}>
        <pre
          ref={mergedRef}
          aria-label={
            scrollable && !labelledBy
              ? (label ?? codeLabel(language))
              : undefined
          }
          aria-labelledby={scrollable ? labelledBy : undefined}
          className={cn(
            'rounded-block border border-default bg-sunken font-mono text-default ps-4 pe-8 py-4',
            'focus:outline-hidden focus-visible:ring focus-visible:ring-focus',
            size === 'sm' && 'text-code-sm',
            size === 'md' && 'text-code-md',
            wrap && 'overflow-x-hidden whitespace-pre-wrap break-words',
            !wrap && 'overflow-x-auto scrollbar',
          )}
          role={scrollable ? 'region' : undefined}
          tabIndex={scrollable ? 0 : undefined}
          {...(language && { 'data-language': language })}
          {...props}
        >
          {hasContent && showLineNumbers ? (
            <div className="flex max-w-full">
              <div className="select-none text-subtle pr-4 border-r border-default mr-4 text-right min-w-[2.5rem]">
                {lineNumbers.map(lineNumber => (
                  <div key={lineNumber}>{lineNumber}</div>
                ))}
              </div>
              <code className="flex-1 block">{children}</code>
            </div>
          ) : (
            <code className="block max-w-full">{children}</code>
          )}
        </pre>

        {children && (
          <div className="absolute flex items-center justify-center top-0 end-0 p-1">
            <IconButton
              size="xs"
              title={copyLabel}
              variant="plain"
              onClick={() => {
                copy(children);
                onCopy?.();
              }}
            >
              <BiCopy />
            </IconButton>
          </div>
        )}
      </div>
    );
  },
);

CodeBlock.displayName = 'CodeBlock';
