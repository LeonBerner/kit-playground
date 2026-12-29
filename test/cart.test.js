import assert from "node:assert/strict";
import { test } from "node:test";
import { deliveryName, total, withDelivery } from "../src/cart.js";

test("the total counts each item as often as it is in the cart", () => {
  assert.equal(total([{ price: 5, quantity: 2 }, { price: 3, quantity: 1 }]), 13);
});

const order = (price) => [{ price, quantity: 1 }];

test("a small order pays the standard delivery", () => {
  assert.equal(withDelivery(order(1000)), 5900);
});

test("a large order has free delivery", () => {
  assert.equal(withDelivery(order(60000)), 60000);
});

test("delivery is free at exactly 50000 and paid at 49999", () => {
  assert.equal(withDelivery(order(50000)), 50000);
  assert.equal(withDelivery(order(49999)), 49999 + 4900);
});

test("an empty cart costs 0", () => {
  assert.equal(withDelivery([]), 0);
});

test("a cart with total 0 pays the fee", () => {
  assert.equal(withDelivery(order(0)), 4900);
});

test("the code SHIP lowers the fee to 2900", () => {
  assert.equal(withDelivery(order(1000), "SHIP"), 3900);
});

test("the code SHIP keeps a large order free", () => {
  assert.equal(withDelivery(order(50000), "SHIP"), 50000);
});

test("the code SHIP on an empty cart costs 0", () => {
  assert.equal(withDelivery([], "SHIP"), 0);
});

test("an unknown code throws, also for an empty cart", () => {
  for (const code of ["ship", "", null, "BAD"]) {
    assert.throws(() => withDelivery(order(1000), code), { message: "unknown code" });
    assert.throws(() => withDelivery([], code), { message: "unknown code" });
    assert.throws(() => deliveryName(order(1000), code), { message: "unknown code" });
  }
});

test("deliveryName says which delivery applies", () => {
  assert.equal(deliveryName(order(1000)), "standard");
  assert.equal(deliveryName(order(1000), "SHIP"), "ship");
  assert.equal(deliveryName(order(50000)), "free");
  assert.equal(deliveryName([]), "free");
});
