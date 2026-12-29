import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "../src/cart.js";

test("the total counts each item as often as it is in the cart", () => {
  assert.equal(total([{ price: 5, quantity: 2 }, { price: 3, quantity: 1 }]), 13);
});

const cart = [{ price: 5, quantity: 2 }, { price: 3, quantity: 1 }];

test("the code SAVE10 takes 10 % off the total", () => {
  assert.equal(total([{ price: 100, quantity: 2 }], "SAVE10"), 180);
});

test("without a code the total stays the same", () => {
  assert.equal(total(cart), 13);
});

test("a discount that is not a whole number rounds the total down", () => {
  assert.equal(total(cart, "SAVE10"), 11);
});

test("an unknown code, also an empty one, throws", () => {
  assert.throws(() => total(cart, "SAVE20"), { message: "unknown discount code" });
  assert.throws(() => total(cart, ""), { message: "unknown discount code" });
});
