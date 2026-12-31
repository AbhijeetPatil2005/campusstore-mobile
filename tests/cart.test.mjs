import assert from 'node:assert/strict';
import { test } from 'node:test';

import { addItem, countOf, decrementItem } from '../src/utils/cart.ts';

const product = (id, price, name = `Product ${id}`) => ({
  id,
  category_id: '1',
  name,
  price,
  quantity: '1 pc',
  image: '',
});

const notebook = product('1', 50, 'Ruled Notebook');

test('adding the same product twice keeps one row with count 2', () => {
  const cart = addItem(addItem([], notebook), notebook);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].count, 2);
});

test('same name with a different id is a separate row', () => {
  const cart = addItem(addItem([], notebook), product('2', 60, 'Ruled Notebook'));
  assert.deepEqual(cart.map((item) => item.count), [1, 1]);
});

test('adding does not change the previous array or row', () => {
  const before = addItem([], notebook);
  const after = addItem(before, notebook);
  assert.equal(before[0].count, 1);
  assert.notEqual(after, before);
  assert.notEqual(after[0], before[0]);
});

test('a product that is not in the cart has count 0', () => {
  assert.equal(countOf([], '1'), 0);
});

test('decrement lowers the count, then removes the row at zero', () => {
  let cart = addItem(addItem([], notebook), notebook);
  cart = decrementItem(cart, '1');
  assert.equal(countOf(cart, '1'), 1);
  cart = decrementItem(cart, '1');
  assert.deepEqual(cart, []);
});

test('decrementing an unknown id leaves the other rows alone', () => {
  const cart = addItem([], notebook);
  assert.deepEqual(decrementItem(cart, 'missing'), cart);
});
