import assert from "node:assert/strict";
import { test } from "node:test";
import { isEmpty } from "../src/empty.js";

test("an empty list is empty", () => {
  assert.equal(isEmpty([]), true);
});

test("a list where every quantity is 0 is empty", () => {
  assert.equal(isEmpty([{ quantity: 0 }, { quantity: 0 }]), true);
});

test("a list with a quantity above 0 is not empty", () => {
  assert.equal(isEmpty([{ quantity: 0 }, { quantity: 2 }]), false);
});
