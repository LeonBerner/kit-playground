import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/cart.js";

test("the total counts each item as often as it is in the cart", () => {
  assert.equal(total([{ price: 5, quantity: 2 }, { price: 3, quantity: 1 }]), 13);
});

test("a discount lowers the total", () => {
  assert.equal(total([{ price: 10, quantity: 2 }], 25), 15);
});

test("a discount outside of 0 to 100 is an error", () => {
  assert.throws(() => total([], 101), RangeError);
  assert.throws(() => total([], -1), RangeError);
});
