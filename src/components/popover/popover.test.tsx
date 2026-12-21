import { createRef } from 'react';

import { render, screen, userEvent, waitFor } from '@/utils/test-utils';

import { Popover } from './popover';

describe('Popover', () => {
  describe('Given a popover component with valid popover.Trigger and popover.Content components', () => {
    describe('When interacting with the popover.Trigger component', () => {
      it('Then the popover.Content should be displayed', async () => {
        render(
          <Popover>
            <Popover.Trigger>
              <button type="button">Trigger</button>
            </Popover.Trigger>
            <Popover.Content>
              <div>Content</div>
            </Popover.Content>
          </Popover>,
        );

        const button = screen.getByRole('button');
        await userEvent.click(button);

        await waitFor(() => {
          expect(screen.getByText('Content')).toBeVisible();
        });
      });
    });

    describe('When popover is open and user click outside the popover content', () => {
      it('Then the popover.Content should be hidden', async () => {
        render(
          <>
            <button type="button">Outside</button>
            <Popover>
              <Popover.Trigger>
                <button type="button">Trigger</button>
              </Popover.Trigger>
              <Popover.Content>
                <div>Content</div>
              </Popover.Content>
            </Popover>
          </>,
        );

        await userEvent.click(screen.getByText('Trigger'));

        await waitFor(() => {
          expect(screen.getByText('Content')).toBeVisible();
        });

        await userEvent.click(screen.getByText('Outside'));

        await waitFor(() => {
          expect(screen.queryByText('Content')).not.toBeInTheDocument();
        });
      });
    });
  });

  describe('Given a popover component with `defaultIsOpen` prop set to true', () => {
    describe("When it's rendered", () => {
      it('Then the popover content is visible', () => {
        render(
          <Popover defaultIsOpen>
            <Popover.Trigger>
              <button type="button">Trigger</button>
            </Popover.Trigger>
            <Popover.Content>
              <div>Content</div>
            </Popover.Content>
          </Popover>,
        );

        expect(screen.getByText('Content')).toBeVisible();
      });
    });
  });

  describe('Given a popover component with `isOpen` prop', () => {
    describe('When the isOpen prop is toggled from false to true', () => {
      it('Then the popover should become open', async () => {
        const { rerender } = render(
          <Popover isOpen={false}>
            <Popover.Trigger>
              <button type="button">Trigger</button>
            </Popover.Trigger>
            <Popover.Content>
              <div>Content</div>
            </Popover.Content>
          </Popover>,
        );

        expect(screen.queryByText('Content')).not.toBeInTheDocument();

        rerender(
          <Popover isOpen>
            <Popover.Trigger>
              <button type="button">Trigger</button>
            </Popover.Trigger>
            <Popover.Content>
              <div>Content</div>
            </Popover.Content>
          </Popover>,
        );

        await waitFor(() => {
          expect(screen.getByText('Content')).toBeVisible();
        });
      });
    });

    describe('When the isOpen prop is toggled from true to false', () => {
      it('Then the popover should become hidden', async () => {
        const { rerender } = render(
          <Popover isOpen>
            <Popover.Trigger>
              <button type="button">Trigger</button>
            </Popover.Trigger>
            <Popover.Content>
              <div>Content</div>
            </Popover.Content>
          </Popover>,
        );

        expect(screen.getByText('Content')).toBeVisible();

        rerender(
          <Popover isOpen={false}>
            <Popover.Trigger>
              <button type="button">Trigger</button>
            </Popover.Trigger>
            <Popover.Content>
              <div>Content</div>
            </Popover.Content>
          </Popover>,
        );

        await waitFor(() => {
          expect(screen.queryByText('Content')).not.toBeInTheDocument();
        });
      });
    });
  });

  describe('Given a popover.Trigger nested inside a `.dark` ancestor', () => {
    describe('When the popover.Content is open', () => {
      it('Then the popover.Content should have the "dark" class', async () => {
        render(
          <div className="dark">
            <Popover>
              <Popover.Trigger>
                <button type="button">Trigger</button>
              </Popover.Trigger>
              <Popover.Content>
                <div>Content</div>
              </Popover.Content>
            </Popover>
          </div>,
        );

        await userEvent.click(screen.getByText('Trigger'));

        await waitFor(() => {
          expect(screen.getByText('Content')).toHaveClass('dark');
        });
      });
    });
  });

  describe('Given a popover.Trigger nested inside a `.light` ancestor', () => {
    describe('When the popover.Content is open', () => {
      it('Then the popover.Content should have the "light" class', async () => {
        render(
          <div className="light">
            <Popover>
              <Popover.Trigger>
                <button type="button">Trigger</button>
              </Popover.Trigger>
              <Popover.Content>
                <div>Content</div>
              </Popover.Content>
            </Popover>
          </div>,
        );

        await userEvent.click(screen.getByText('Trigger'));

        await waitFor(() => {
          expect(screen.getByText('Content')).toHaveClass('light');
        });
      });
    });
  });

  describe('Given a popover.Trigger with no `.light` or `.dark` ancestor', () => {
    describe('When the popover.Content is open', () => {
      it('Then the popover.Content should have neither the "light" nor the "dark" class', async () => {
        render(
          <Popover>
            <Popover.Trigger>
              <button type="button">Trigger</button>
            </Popover.Trigger>
            <Popover.Content>
              <div>Content</div>
            </Popover.Content>
          </Popover>,
        );

        await userEvent.click(screen.getByText('Trigger'));

        await waitFor(() => {
          const content = screen.getByText('Content');
          expect(content).not.toHaveClass('light');
          expect(content).not.toHaveClass('dark');
        });
      });
    });
  });

  describe('Given a popover component with isOpen and onOpenChange props', () => {
    describe('When the popover is opened and user click outside the popover content', () => {
      it('Then the onOpenChange callback should be called with the new open state', async () => {
        const onOpenChange = vi.fn();

        render(
          <>
            <button type="button">Outside</button>
            <Popover isOpen onOpenChange={onOpenChange}>
              <Popover.Trigger>
                <button type="button">Trigger</button>
              </Popover.Trigger>
              <Popover.Content>
                <div>Content</div>
              </Popover.Content>
            </Popover>
          </>,
        );

        await userEvent.click(screen.getByText('Outside'));

        await waitFor(() => {
          expect(onOpenChange).toHaveBeenCalledWith(false);
        });
      });
    });
  });

  describe('Given a popover.Content child with its own ref, handler, `className` and `style`', () => {
    describe('When the popover is open', () => {
      it('Then the child should be the floating element and keep its own props', async () => {
        const ref = createRef<HTMLDivElement>();
        const onPointerDown = vi.fn();

        render(
          <Popover defaultIsOpen role="dialog">
            <Popover.Trigger>
              <button type="button">Trigger</button>
            </Popover.Trigger>
            <Popover.Content>
              <div
                ref={ref}
                aria-label="Details"
                className="custom-panel"
                style={{ color: 'red' }}
                onPointerDown={onPointerDown}
              >
                Content
              </div>
            </Popover.Content>
          </Popover>,
        );

        const panel = await screen.findByRole('dialog', { name: 'Details' });

        await userEvent.click(panel);

        expect(panel).toHaveTextContent('Content');
        expect(ref.current).toBe(panel);
        expect(panel).toHaveClass('custom-panel');
        expect(panel).toHaveStyle({ color: 'rgb(255, 0, 0)', top: '0px' });
        expect(onPointerDown).toHaveBeenCalledOnce();
      });
    });
  });
});
