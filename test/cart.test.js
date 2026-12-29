import assert from "node:assert/strict";
import { test } from "node:test";
import { products, total } from "../src/cart.js";

test("the total counts each item as often as it is in the cart", () => {
  assert.equal(total([{ price: 5, quantity: 2 }, { price: 3, quantity: 1 }]), 13);
});

test("the products count only the items with a quantity of more than 0", () => {
  assert.equal(
    products([
      { price: 5, quantity: 0 },
      { price: 3, quantity: 1 },
      { price: 2, quantity: 4 },
    ]),
    2,
  );
});

test("an empty cart has 0 products", () => {
  assert.equal(products([]), 0);
});
