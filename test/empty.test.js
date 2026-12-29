import assert from "node:assert/strict";
import { test } from "node:test";
import { isEmpty } from "../src/empty.js";

test("an empty list is empty", () => {
  assert.equal(isEmpty([]), true);
});

test("a cart whose quantities sum to 0 is empty", () => {
  assert.equal(isEmpty([{ price: 5, quantity: 0 }, { price: 3, quantity: 0 }]), true);
});

test("a cart with at least one item is not empty", () => {
  assert.equal(isEmpty([{ price: 5, quantity: 0 }, { price: 3, quantity: 1 }]), false);
});
