import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPrice } from "../src/pricing.ts";

test("formats a price with two decimals", () => {
  assert.equal(formatPrice(89.99), "$89.99");
  assert.equal(formatPrice(5), "$5.00");
});
