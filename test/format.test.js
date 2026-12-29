import assert from "node:assert/strict";
import { test } from "node:test";
import { format } from "../src/format.js";

test("the text has two decimals and a dot", () => {
  assert.equal(format(1205), "12.05");
});

test("zero cents give 0.00", () => {
  assert.equal(format(0), "0.00");
});

test("a value under ten cents keeps a leading zero in the cents", () => {
  assert.equal(format(5), "0.05");
});

test("a whole amount of money has two zero decimals", () => {
  assert.equal(format(100), "1.00");
});

test("a large value stays exact", () => {
  assert.equal(format(123456789012345), "1234567890123.45");
});
