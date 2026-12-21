import { render, screen } from '@/utils/test-utils';

import { MenuButton } from './menu-button';

describe('MenuButton', () => {
  describe('Given a selected MenuButton with the default `menuitem` role', () => {
    describe('When the component is rendered', () => {
      it('Then it should have `aria-current="page"` and no `aria-selected`', () => {
        render(
          <ul>
            <MenuButton selected>Home</MenuButton>
          </ul>,
        );

        const item = screen.getByRole('menuitem');
        expect(item).toHaveAttribute('aria-current', 'page');
        expect(item).not.toHaveAttribute('aria-selected');
      });
    });
  });

  describe('Given a selected MenuButton with an `option` role', () => {
    describe('When the component is rendered', () => {
      it('Then it should keep `aria-selected="true"` and have no `aria-current`', () => {
        render(
          <ul>
            <MenuButton role="option" selected>
              Home
            </MenuButton>
          </ul>,
        );

        const item = screen.getByRole('option');
        expect(item).toHaveAttribute('aria-selected', 'true');
        expect(item).not.toHaveAttribute('aria-current');
      });
    });
  });

  describe('Given a MenuButton that is not selected', () => {
    describe('When the component is rendered', () => {
      it('Then it should have neither `aria-current` nor `aria-selected`', () => {
        render(
          <ul>
            <MenuButton>Home</MenuButton>
          </ul>,
        );

        const item = screen.getByRole('menuitem');
        expect(item).not.toHaveAttribute('aria-current');
        expect(item).not.toHaveAttribute('aria-selected');
      });
    });
  });

  describe('Given a selected MenuButton with an explicit `aria-current`', () => {
    describe('When the component is rendered', () => {
      it('Then the supplied `aria-current` should be kept', () => {
        render(
          <ul>
            <MenuButton aria-current="step" selected>
              Home
            </MenuButton>
          </ul>,
        );

        expect(screen.getByRole('menuitem')).toHaveAttribute(
          'aria-current',
          'step',
        );
      });
    });
  });
});
