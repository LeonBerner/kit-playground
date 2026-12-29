import assert from "node:assert/strict";
import { test } from "node:test";
import { lines, total } from "../src/cart.js";

test("the total counts each item as often as it is in the cart", () => {
  assert.equal(total([{ price: 5, quantity: 2 }, { price: 3, quantity: 1 }]), 13);
});

test("an empty cart has no lines", () => {
  assert.equal(lines([]), 0);
});

test("a line with the quantity 0 still counts as a line", () => {
  assert.equal(lines([{ price: 5, quantity: 2 }, { price: 3, quantity: 0 }]), 2);
});
