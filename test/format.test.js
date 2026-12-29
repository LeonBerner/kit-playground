import assert from "node:assert/strict";
import { test } from "node:test";
import { format } from "../src/format.js";

test("format writes cents as a text with two decimals and a dot", () => {
  assert.equal(format(1205), "12.05");
  assert.equal(format(0), "0.00");
  assert.equal(format(5), "0.05");
  assert.equal(format(100), "1.00");
});
