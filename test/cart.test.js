import assert from "node:assert/strict";
import { test } from "node:test";
import { count, total } from "../src/cart.js";

test("the total counts each item as often as it is in the cart", () => {
  assert.equal(total([{ price: 5, quantity: 2 }, { price: 3, quantity: 1 }]), 13);
});

test("the count is the sum of all quantities", () => {
  assert.equal(count([{ price: 5, quantity: 2 }, { price: 3, quantity: 3 }]), 5);
});

test("the count of an empty cart is 0", () => {
  assert.equal(count([]), 0);
});
