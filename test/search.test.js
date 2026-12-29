import assert from "node:assert/strict";
import { test } from "node:test";
import { search } from "../src/search.js";

test("a search ignores upper case and spaces around the text", () => {
  const tea = { name: "Green Tea" };
  assert.deepEqual(search([tea, { name: "Cup" }], " tea "), [tea]);
});
