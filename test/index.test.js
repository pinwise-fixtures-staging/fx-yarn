import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pickName } from '../src/index.js';

test('pickName keeps only the name', () => {
  assert.deepEqual(pickName({ name: 'Ada', role: 'admin' }), { name: 'Ada' });
});
