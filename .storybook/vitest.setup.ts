// storybook-dark-mode marks <body> `.light` on load and relies on the manager,
// absent in story tests, to swap it. Clearing it lets each browser instance's
// prefers-color-scheme pick the theme, as it does in an app.
beforeEach(() => {
  document.body.classList.remove('light', 'dark');
});
