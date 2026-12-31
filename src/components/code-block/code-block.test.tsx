import { createRef } from 'react';

import { act, render } from '@/utils/test-utils';

import { CodeBlock } from './code-block';

describe('CodeBlock', () => {
  describe('Given CodeBlock with code content', () => {
    describe('When component is rendered', () => {
      it('Then provided code should be displayed', () => {
        const code = 'console.log("Hello, World!");';
        const { getByText } = render(<CodeBlock>{code}</CodeBlock>);
        expect(getByText(code)).toBeInTheDocument();
      });
    });
  });

  describe('Given CodeBlock with language prop', () => {
    describe('When component is rendered', () => {
      it('Then data-language attribute should be set', () => {
        const { container } = render(
          <CodeBlock language="javascript">const x = 1;</CodeBlock>,
        );
        const preElement = container.querySelector('pre');
        expect(preElement).toHaveAttribute('data-language', 'javascript');
      });
    });
  });

  describe('Given CodeBlock with showLineNumbers prop', () => {
    describe('When component is rendered with multiline code', () => {
      it('Then line numbers should be displayed', () => {
        const code = 'line 1\nline 2\nline 3';
        const { getByText } = render(
          <CodeBlock showLineNumbers>{code}</CodeBlock>,
        );
        expect(getByText('1')).toBeInTheDocument();
        expect(getByText('2')).toBeInTheDocument();
        expect(getByText('3')).toBeInTheDocument();
      });
    });
  });

  describe('Given a CodeBlock with unwrapped code', () => {
    let width: number;

    beforeEach(() => {
      width = 100;
      vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(
        () => width,
      );
      vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(200);
    });

    afterEach(() => {
      vi.restoreAllMocks();
      vi.unstubAllGlobals();
    });

    describe('When the code overflows', () => {
      it('Then the forwarded ref points to a named tab stop', () => {
        const ref = createRef<HTMLPreElement>();
        const { getByRole } = render(
          <CodeBlock ref={ref} language="javascript">
            long code
          </CodeBlock>,
        );
        const region = getByRole('region', { name: 'JavaScript code' });
        expect(region).toBe(ref.current);
        expect(region).toHaveAttribute('tabindex', '0');
      });

      it('Then a caller can name the region even without a language', () => {
        const { getByRole, rerender } = render(
          <CodeBlock>long code</CodeBlock>,
        );
        expect(getByRole('region')).toHaveAccessibleName('Code');

        rerender(<CodeBlock aria-label="Install">long code</CodeBlock>);
        expect(getByRole('region')).toHaveAccessibleName('Install');
      });
    });

    describe('When an external heading labels the code', () => {
      it('Then that heading supplies the accessible name', () => {
        const { getByRole } = render(
          <>
            <h2 id="example">Quick start</h2>
            <CodeBlock aria-labelledby="example" language="ts" size="sm">
              long code
            </CodeBlock>
          </>,
        );
        const region = getByRole('region', { name: 'Quick start' });
        expect(region).not.toHaveAttribute('aria-label');
      });
    });

    describe('When the code fits or wraps', () => {
      it('Then the pre has no tab stop, landmark or label', () => {
        width = 200;
        const ref = createRef<HTMLPreElement>();
        const { rerender } = render(
          <CodeBlock ref={ref} aria-label="Install">
            short
          </CodeBlock>,
        );
        expect(ref.current).not.toHaveAttribute('tabindex');
        expect(ref.current).not.toHaveAttribute('role');
        expect(ref.current).not.toHaveAttribute('aria-label');

        width = 100;
        rerender(<CodeBlock ref={ref}>long code</CodeBlock>);
        expect(ref.current).toHaveAttribute('role', 'region');
        rerender(
          <CodeBlock ref={ref} wrap>
            long code
          </CodeBlock>,
        );
        expect(ref.current).not.toHaveAttribute('tabindex');
        expect(ref.current).not.toHaveAttribute('role');
        expect(ref.current).not.toHaveAttribute('aria-label');
      });
    });

    describe('When the available width changes', () => {
      it('Then the scroll region follows the overflow until unmount', () => {
        let resize: () => void;
        const disconnect = vi.fn();
        const observe = vi.fn();
        vi.stubGlobal(
          'ResizeObserver',
          class {
            constructor(callback: () => void) {
              resize = callback;
            }

            observe = observe;

            disconnect = disconnect;
          },
        );
        const { getByRole, unmount } = render(<CodeBlock>code</CodeBlock>);
        const region = getByRole('region');
        expect(observe).toHaveBeenCalledWith(region);
        width = 240;
        act(() => {
          resize();
        });
        expect(region).not.toHaveAttribute('tabindex');
        expect(region).not.toHaveAttribute('role');
        expect(region).not.toHaveAttribute('aria-label');
        width = 160;
        act(() => {
          resize();
        });
        expect(region).toHaveAttribute('tabindex', '0');
        expect(region).toHaveAccessibleName('Code');
        unmount();
        expect(disconnect).toHaveBeenCalled();
      });
    });
  });

  describe('Given CodeBlock with content', () => {
    describe('When component is rendered', () => {
      it('Then should display copy button', () => {
        const { container } = render(<CodeBlock>test code</CodeBlock>);
        const copyButton = container.querySelector(
          '[title="Copy to clipboard"]',
        );
        expect(copyButton).toBeInTheDocument();
      });
    });
  });

  describe('Given CodeBlock with onCopy callback', () => {
    describe('When copy button is clicked', () => {
      it('Then should call onCopy callback', () => {
        const onCopy = vi.fn();
        const { container } = render(
          <CodeBlock onCopy={onCopy}>test code</CodeBlock>,
        );
        const copyButton = container.querySelector(
          '[title="Copy to clipboard"]',
        );
        (copyButton as HTMLElement).click();
        expect(onCopy).toHaveBeenCalled();
      });
    });
  });

  describe('Given CodeBlock with custom copyLabel', () => {
    describe('When component is rendered', () => {
      it('Then should display custom copy button label', () => {
        const customLabel = 'Copy this code';
        const { container } = render(
          <CodeBlock copyLabel={customLabel}>test code</CodeBlock>,
        );
        const copyButton = container.querySelector(`[title="${customLabel}"]`);
        expect(copyButton).toBeInTheDocument();
      });
    });
  });
});
