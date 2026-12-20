// Runs before every test file (vitest.config.ts `setupFiles`), so matchers and
// jsdom gaps apply whether or not a test imports test-utils.
import '@testing-library/jest-dom/vitest';
import 'jest-axe/extend-expect';

// jsdom doesn't implement scrollIntoView.
window.HTMLElement.prototype.scrollIntoView = vi.fn();
