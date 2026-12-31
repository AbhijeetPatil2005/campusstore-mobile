import assert from 'node:assert/strict';
import { test } from 'node:test';

import { displayName, initials, memberSince } from '../src/utils/profile.ts';

test('uses the name from metadata', () => {
  assert.equal(
    displayName({ user_metadata: { full_name: ' Asha Test ' } }),
    'Asha Test',
  );
});

test('falls back when the name is missing, blank or not text', () => {
  for (const user_metadata of [
    undefined,
    {},
    { full_name: '  ' },
    { full_name: 42 },
  ]) {
    assert.equal(displayName({ user_metadata }), 'CampusStore student');
  }
});

test('initials use the first two words', () => {
  assert.equal(initials('asha test student'), 'AT');
  assert.equal(initials('Asha'), 'A');
});

test('missing or broken dates are handled', () => {
  assert.equal(memberSince({ created_at: '' }), 'Not available');
  assert.equal(memberSince({ created_at: 'nonsense' }), 'Not available');
  assert.match(
    memberSince({ created_at: '2026-12-15T10:00:00Z' }),
    /December 2026/,
  );
});
