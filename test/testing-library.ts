// Loaded after happydom.ts: Testing Library needs `document` when it is imported.
import { afterEach } from 'bun:test';

import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
  localStorage.clear();
});
