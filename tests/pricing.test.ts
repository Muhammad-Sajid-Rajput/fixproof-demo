import assert from "node:assert/strict";
import { test } from "node:test";
import { applyDiscount } from "../src/pricing.ts";

test("applies a 10 percent discount", () => {
  assert.equal(applyDiscount(99.99, 10), 89.99);
});

test("zero percent leaves the price unchanged", () => {
  assert.equal(applyDiscount(50, 0), 50);
});
