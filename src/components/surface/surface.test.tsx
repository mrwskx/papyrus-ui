import { Button } from '@/components/button';
import { IconButton } from '@/components/icon-button';
import { Menu } from '@/components/menu';
import { MenuBar } from '@/components/menu-bar';
import { Tag } from '@/components/tag';
import { render } from '@/utils/test-utils';

import { Surface } from './surface';

describe('Surface', () => {
  describe('Given an `as` prop of `section`', () => {
    describe('When the component is rendered', () => {
      it('Then a `section` element should be rendered', () => {
        const { container } = render(<Surface as="section" />);
        expect(container.firstChild?.nodeName).toBe('SECTION');
      });
    });
  });

  describe('Given a `className`', () => {
    describe('When the component is rendered', () => {
      it('Then the supplied class should be kept', () => {
        const { container } = render(<Surface className="p-3" />);
        expect(container.firstChild).toHaveClass('p-3');
      });
    });
  });

  // The ghost default is compared with an explicit `variant="ghost"`, so the
  // test holds whatever classes the ghost variant picks.
  describe.each([
    ['Button', (v?: 'ghost' | 'primary') => <Button variant={v}>A</Button>],
    [
      'IconButton',
      (v?: 'ghost' | 'primary') => (
        <IconButton aria-label="A" variant={v}>
          <svg />
        </IconButton>
      ),
    ],
    ['Tag', (v?: 'ghost' | 'primary') => <Tag variant={v}>A</Tag>],
    [
      'Menu',
      (v?: 'ghost' | 'primary') => (
        <Menu aria-label="A" variant={v}>
          <Menu.Item>A</Menu.Item>
        </Menu>
      ),
    ],
    [
      'MenuBar',
      (v?: 'ghost' | 'primary') => (
        <MenuBar aria-label="A" variant={v}>
          <MenuBar.Item>A</MenuBar.Item>
        </MenuBar>
      ),
    ],
  ])('Given a %s', (_, renderControl) => {
    // Generated ids differ between renders, so they are blanked.
    const html = (ui: React.ReactElement) =>
      render(ui).container.innerHTML.replace(/:r\w+:/g, '');

    describe('When it is inside a Surface with `variant="emphasis"`', () => {
      it('Then it should render its ghost variant', () => {
        const ghost = html(renderControl('ghost'));
        const inEmphasis = html(
          <Surface variant="emphasis">{renderControl()}</Surface>,
        );
        expect(inEmphasis).toContain(ghost);
      });

      it('Then an explicit `variant` should win', () => {
        const primary = html(renderControl('primary'));
        const explicit = html(
          <Surface variant="emphasis">{renderControl('primary')}</Surface>,
        );
        expect(explicit).toContain(primary);
      });
    });

    describe('When a nested Surface sits between it and the emphasis Surface', () => {
      it('Then it should render its default variant', () => {
        const primary = html(renderControl());
        const nested = html(
          <Surface variant="emphasis">
            <Surface variant="raised">{renderControl()}</Surface>
          </Surface>,
        );
        expect(nested).toContain(primary);
      });
    });
  });
});
