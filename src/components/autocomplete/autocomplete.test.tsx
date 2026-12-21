import {
  act,
  fireEvent,
  render,
  screen,
  userEvent,
  waitFor,
} from '@/utils/test-utils';

import { Autocomplete } from './autocomplete';

describe('Autocomplete', () => {
  describe('Given an autocomplete with a set of options', () => {
    const options = ['Apple', 'Banana', 'Cherry'];

    describe('When the user opens the combobox menu', () => {
      it('Then all options should be displayed', async () => {
        render(<Autocomplete options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.click(input);

        expect(screen.getByText('Apple')).toBeVisible();
        expect(screen.getByText('Banana')).toBeVisible();
        expect(screen.getByText('Cherry')).toBeVisible();
      });
    });

    describe('When the user types in a search term', () => {
      it('Then the matching options should be displayed', async () => {
        render(<Autocomplete options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.type(input, 'a');

        await waitFor(() => {
          expect(screen.getByText('Apple')).toBeVisible();
          expect(screen.getByText('Banana')).toBeVisible();
          expect(screen.queryByText('Cherry')).not.toBeInTheDocument();
        });
      });
    });

    describe('When the user selects an option', () => {
      it('Then the input should be updated with the selected option', async () => {
        render(<Autocomplete options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.click(input);

        const option1 = screen.getByText('Apple');
        await userEvent.click(option1);

        expect(input).toHaveValue('Apple');
      });
    });

    describe("When the user types in a search term that doesn't match any of the autocomplete options", () => {
      it('Then no options should be displayed', async () => {
        render(<Autocomplete options={options} />);
        const input = screen.getByRole('combobox');
        await userEvent.type(input, 'Cucumber');

        await waitFor(() => {
          expect(screen.queryByRole('option')).not.toBeInTheDocument();
        });
      });
    });

    describe('When the user types in a search term and clears the input', () => {
      it('Then all options should be displayed again', async () => {
        render(<Autocomplete options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.type(input, 'a');

        await waitFor(() => {
          expect(screen.getByText('Apple')).toBeInTheDocument();
          expect(screen.getByText('Banana')).toBeInTheDocument();
          expect(screen.queryByText('Cherry')).not.toBeInTheDocument();
        });

        await userEvent.clear(input);

        await waitFor(() => {
          expect(screen.getByText('Apple')).toBeInTheDocument();
          expect(screen.getByText('Banana')).toBeInTheDocument();
          expect(screen.getByText('Cherry')).toBeInTheDocument();
        });
      });
    });

    describe('When the user types in a search term and the input is blurred', () => {
      it('Then the value of the input should be empty', async () => {
        render(<Autocomplete options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.type(input, 'a');

        act(() => {
          fireEvent.blur(input);
        });

        expect(input).toHaveValue('');
      });
    });

    describe('When options are updated', () => {
      it('Then the new options should be displayed', async () => {
        const { rerender } = render(<Autocomplete options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.click(input);

        rerender(<Autocomplete options={['Cucumber', 'Pineapple']} />);

        expect(screen.getByText('Cucumber')).toBeInTheDocument();
        expect(screen.getByText('Pineapple')).toBeInTheDocument();
      });
    });
  });

  describe('Given an autocomplete with a set of options and a default value', () => {
    const options = ['Apple', 'Banana', 'Cherry'];
    const defaultValue = options[1];

    describe('When the user clicks on the combobox input', () => {
      it('Then the combobox menu should open and the selected option should be highlighted', async () => {
        render(<Autocomplete defaultValue={defaultValue} options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.click(input);

        const textElement = screen.getByText('Banana');
        const optionsElements = screen.getAllByRole('option');

        const optionElement = optionsElements.find(el =>
          el.contains(textElement),
        );

        expect(optionElement).toHaveAttribute('aria-selected', 'true');
      });
    });

    describe('When the user clears the input', () => {
      it('Then the value of the input should be empty and all options should be displayed', async () => {
        render(<Autocomplete defaultValue={defaultValue} options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.click(input);
        await userEvent.clear(input);

        expect(input).toHaveValue('');

        await waitFor(() => {
          expect(screen.getByText('Apple')).toBeInTheDocument();
          expect(screen.getByText('Banana')).toBeInTheDocument();
          expect(screen.getByText('Cherry')).toBeInTheDocument();
        });
      });
    });

    describe('When the user types in a search term and the input is blurred', () => {
      it('Then the value of the input should match the selected option', async () => {
        render(<Autocomplete defaultValue={defaultValue} options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.type(input, 'a');

        act(() => {
          fireEvent.blur(input);
        });

        expect(input).toHaveValue(defaultValue);
      });
    });

    describe('When the user clears the input and the input is blurred', () => {
      it('Then the value of the input should be empty', async () => {
        render(<Autocomplete defaultValue={defaultValue} options={options} />);

        const input = screen.getByRole('combobox');
        await userEvent.clear(input);

        act(() => {
          fireEvent.blur(input);
        });

        expect(input).toHaveValue('');
      });
    });
  });

  describe('Given an autocomplete with a `className`', () => {
    describe('When it is rendered', () => {
      it("Then it should apply the className to the root element and keep the input's own class", () => {
        const { container } = render(<Autocomplete className="my-4" />);
        expect(container.firstChild).toHaveClass('my-4');
        expect(screen.getByRole('combobox')).toHaveClass('input-base');
        expect(screen.getByRole('combobox')).not.toHaveClass('my-4');
      });
    });
  });

  describe('Given an autocomplete with an open listbox', () => {
    const options = ['Apple', 'Banana', 'Cherry'];

    afterEach(() => {
      vi.restoreAllMocks();
    });

    const renderOpen = async (onBlur?: () => void) => {
      render(
        <>
          <Autocomplete options={options} onBlur={onBlur} />
          <p>Outside text</p>
          <button type="button">Outside button</button>
        </>,
      );

      const input = screen.getByRole('combobox');
      await userEvent.click(input);
      expect(screen.getByRole('listbox')).toBeInTheDocument();

      return input;
    };

    const waitForClose = () =>
      waitFor(() => {
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
      });

    describe('When the user presses a non-focusable area outside', () => {
      it('Then the listbox should close and focus should leave the input', async () => {
        // Floating UI returns focus after an outside press only where
        // `focus({ preventScroll })` is supported, which it detects by the
        // option being read. jsdom never reads it; browsers do.
        // eslint-disable-next-line @typescript-eslint/unbound-method -- called below with an explicit `this`
        const { focus } = HTMLElement.prototype;
        vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(
          function readPreventScroll(
            this: HTMLElement,
            focusOptions?: FocusOptions,
          ) {
            void focusOptions?.preventScroll;
            focus.call(this, focusOptions);
          },
        );

        const input = await renderOpen();

        await userEvent.click(screen.getByText('Outside text'));
        await waitForClose();

        expect(input).not.toHaveFocus();
      });
    });

    describe('When the user presses a focusable element outside', () => {
      it('Then the listbox should close and that element should be focused', async () => {
        await renderOpen();

        const button = screen.getByText('Outside button');
        await userEvent.click(button);
        await waitForClose();

        expect(button).toHaveFocus();
      });
    });

    describe('When the user presses Escape', () => {
      it('Then the listbox should close and the input should keep focus', async () => {
        const input = await renderOpen();

        await userEvent.keyboard('{Escape}');
        await waitForClose();

        expect(input).toHaveFocus();
      });
    });

    describe('When the user clicks an option', () => {
      it('Then the listbox should close and the input should keep focus', async () => {
        const input = await renderOpen();

        await userEvent.click(screen.getByRole('option', { name: 'Apple' }));
        await waitForClose();

        expect(input).toHaveFocus();
      });

      it('Then the input should never lose focus', async () => {
        const onBlur = vi.fn();
        await renderOpen(onBlur);

        await userEvent.click(screen.getByRole('option', { name: 'Apple' }));

        expect(onBlur).not.toHaveBeenCalled();
      });
    });

    describe('When the user chooses an option with the keyboard', () => {
      it('Then the listbox should close and the input should keep focus', async () => {
        const input = await renderOpen();

        await userEvent.keyboard('{ArrowDown}{Enter}');
        await waitForClose();

        expect(input).toHaveFocus();
      });
    });
  });
});
