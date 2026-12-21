import '@testing-library/jest-dom';

// Stub window.scrollTo for jsdom
Object.defineProperty(window, 'scrollTo', {
  value: () => {},
  writable: true,
});
