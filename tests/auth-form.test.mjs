import assert from 'node:assert/strict';
import { test } from 'node:test';

import { validateAuthForm } from '../src/utils/auth-form.ts';

const valid = {
  name: 'Test Student',
  email: 'student@example.com',
  password: 'longenough',
  confirmPassword: 'longenough',
};
const signup = (changes) =>
  validateAuthForm('signup', { ...valid, ...changes });
const signin = (changes) =>
  validateAuthForm('signin', {
    ...valid,
    name: '',
    confirmPassword: '',
    ...changes,
  });

test('complete forms are accepted', () => {
  assert.equal(signup({}), null);
  assert.equal(signin({}), null);
});

test('blank and space-only required fields are rejected', () => {
  assert.match(signup({ name: '   ' }), /name/);
  assert.match(signup({ email: '  ' }), /email/);
  assert.match(signup({ password: '' }), /password/);
  assert.match(signup({ confirmPassword: '' }), /confirm/);
});

test('malformed emails are rejected in both modes', () => {
  for (const email of [
    'student',
    'student@',
    '@example.com',
    'a b@example.com',
    'a@b',
  ]) {
    assert.match(signup({ email }), /valid email/);
    assert.match(signin({ email }), /valid email/);
  }
});

test('spaces around an email are ignored', () => {
  assert.equal(signin({ email: '  student@example.com ' }), null);
});

test('signup needs 8 characters, sign-in does not enforce length', () => {
  assert.match(
    signup({ password: '1234567', confirmPassword: '1234567' }),
    /8/,
  );
  assert.equal(
    signup({ password: '12345678', confirmPassword: '12345678' }),
    null,
  );
  assert.equal(signin({ password: 'short' }), null);
});

test('passwords must match exactly, including spaces', () => {
  assert.match(signup({ confirmPassword: 'longenough ' }), /match/);
  const spaced = ' longenough ';
  assert.equal(signup({ password: spaced, confirmPassword: spaced }), null);
});
