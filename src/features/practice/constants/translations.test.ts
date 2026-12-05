import { expect, test } from 'bun:test';

import { resources } from './translations';

test('German and English translation resources expose the same keys', () => {
  expect(Object.keys(resources.de.translation).sort()).toEqual(
    Object.keys(resources.en.translation).sort(),
  );
});
