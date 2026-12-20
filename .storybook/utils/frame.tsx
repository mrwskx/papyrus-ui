import type { Decorator } from '@storybook/react-vite';

// Layout a story needs only to be seen: width, room for floating content, the
// gap between instances. Decorators stay out of the source snippet (the React
// renderer renders `originalStoryFn`), so the snippet shows the component as an
// app would write it.
export const frame = (className: string): Decorator =>
  function Frame(Story) {
    return (
      <div className={className}>
        <Story />
      </div>
    );
  };
