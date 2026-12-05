import { expect, test } from 'bun:test';

import { getNextAppearance, getNextDesign } from './controls';

test('cycles practice designs in their intended order', () => {
  expect(getNextDesign('natural')).toBe('elegance');
  expect(getNextDesign('elegance')).toBe('care');
  expect(getNextDesign('care')).toBe('natural');
});

test('cycles appearance preferences in their intended order', () => {
  expect(getNextAppearance('light')).toBe('dark');
  expect(getNextAppearance('dark')).toBe('system');
  expect(getNextAppearance('system')).toBe('light');
});
