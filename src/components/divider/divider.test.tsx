import { render } from '../../utils/test-utils';

import { Divider } from './divider';

describe('Divider', () => {
  describe('Given no props', () => {
    describe('When the component is rendered', () => {
      it('Then it should render a `div` element', () => {
        const { container } = render(<Divider />);
        expect(container.firstChild?.nodeName).toBe('DIV');
      });
    });
  });

  describe('Given a `className`', () => {
    describe('When the component is rendered', () => {
      it('Then the supplied class should be kept', () => {
        const { container } = render(<Divider className="my-4" />);
        expect(container.firstChild).toHaveClass('my-4');
      });
    });
  });

  describe('Given an `as` prop of `hr`', () => {
    describe('When the component is rendered', () => {
      it('Then an `hr` element should be rendered', () => {
        const { container } = render(<Divider as="hr" />);
        expect(container.querySelector('hr')).toBeInTheDocument();
      });
    });
  });
});
