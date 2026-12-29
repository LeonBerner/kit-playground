import assert from "node:assert/strict";
import { test } from "node:test";
import { price } from "../src/price.js";

test("the price is the unchanged Norwegian krone text of the amount", () => {
  const expected = new Intl.NumberFormat("nb-NO", { style: "currency", currency: "NOK" }).format(1234.5);
  assert.equal(price(123450), expected);
});

test("a price of 0 is the text gratis", () => {
  assert.equal(price(0), "gratis");
});
