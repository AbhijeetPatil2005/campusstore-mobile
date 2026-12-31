import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  addItem,
  countOf,
  decrementItem,
  refreshItems,
  removeItem,
  totalCount,
  totalPrice,
} from '../src/utils/cart.ts';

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
  const cart = addItem(
    addItem([], notebook),
    product('2', 60, 'Ruled Notebook'),
  );
  assert.deepEqual(
    cart.map((item) => item.count),
    [1, 1],
  );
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

test('totals: two 50 rupee notebooks and one 30 rupee pen', () => {
  const pen = product('2', 30, 'Black Gel Pen');
  let cart = addItem(addItem(addItem([], notebook), notebook), pen);
  assert.equal(totalCount(cart), 3);
  assert.equal(totalPrice(cart), 130);

  cart = decrementItem(cart, '1');
  assert.equal(totalCount(cart), 2);
  assert.equal(totalPrice(cart), 80);
});

test('totals stay exact for prices with paise', () => {
  const cart = [
    { product: product('1', 0.1), count: 1 },
    { product: product('2', 0.2), count: 1 },
  ];
  assert.equal(totalPrice(cart), 0.3);
});

test('an empty cart totals zero', () => {
  assert.equal(totalCount([]), 0);
  assert.equal(totalPrice([]), 0);
});

test('removing one row keeps the others', () => {
  const cart = [
    { product: product('1', 80), count: 2 },
    { product: product('2', 25), count: 3 },
  ];
  assert.equal(totalCount(cart), 5);
  assert.equal(totalPrice(cart), 235);

  const rest = removeItem(cart, '1');
  assert.deepEqual(
    rest.map((item) => item.product.id),
    ['2'],
  );
  assert.equal(totalPrice(rest), 75);
});

test('a changed price reaches the cart row and keeps its count', () => {
  const cart = [{ product: product('1', 199), count: 2 }];
  const refreshed = refreshItems(cart, [product('1', 219)]);
  assert.equal(refreshed[0].count, 2);
  assert.equal(totalPrice(refreshed), 438);
  assert.equal(totalPrice(cart), 398);
});

test('refreshing with unchanged or unrelated products returns the same array', () => {
  const cart = [{ product: product('1', 199), count: 2 }];
  assert.equal(refreshItems(cart, [product('1', 199), product('2', 5)]), cart);
});
