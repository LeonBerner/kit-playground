import assert from "node:assert/strict";
import { test } from "node:test";
import { isEmpty, total } from "../src/cart.js";

test("the total counts each item as often as it is in the cart", () => {
  assert.equal(total([{ price: 5, quantity: 2 }, { price: 3, quantity: 1 }]), 13);
});

test("a cart with no items is empty", () => {
  assert.equal(isEmpty([]), true);
});

test("a cart with only quantities of 0 is empty", () => {
  assert.equal(isEmpty([{ price: 5, quantity: 0 }, { price: 3, quantity: 0 }]), true);
});

test("a cart with one item is not empty", () => {
  assert.equal(isEmpty([{ price: 5, quantity: 1 }]), false);
});

test("a cart with one item of quantity 0 and one above 0 is not empty", () => {
  assert.equal(isEmpty([{ price: 5, quantity: 0 }, { price: 3, quantity: 2 }]), false);
});
