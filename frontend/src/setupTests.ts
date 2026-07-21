import '@testing-library/jest-dom';
import 'jest-axe/extend-expect';
import { TextDecoder, TextEncoder } from 'util';

if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
}
if (typeof global.TextDecoder === 'undefined') {
  // @ts-expect-error -- Node's TextDecoder is not identical to the DOM lib type
  global.TextDecoder = TextDecoder;
}

// Force every test to explicitly mock fetch rather than hitting the network.
global.fetch = jest.fn(() => {
  throw new Error('fetch is not mocked in this test');
}) as jest.Mock;

beforeEach(() => {
  window.localStorage.clear();
});

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver = window.ResizeObserver ?? MockResizeObserver;

class MockIntersectionObserver {
  callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }

  observe(target: Element) {
    this.callback(
      [{ isIntersecting: true, target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver
    );
  }

  unobserve() {}
  disconnect() {}
}
window.IntersectionObserver =
  window.IntersectionObserver ??
  (MockIntersectionObserver as unknown as typeof IntersectionObserver);

// jsdom doesn't implement matchMedia at all, so this is always a fresh assignment.
window.matchMedia = (query: string) =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }) as MediaQueryList;

window.HTMLElement.prototype.scrollIntoView = jest.fn();
window.scrollTo = jest.fn();
