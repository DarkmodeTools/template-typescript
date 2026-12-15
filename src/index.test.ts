import assert from "node:assert/strict";
import { test } from "node:test";
import { identity } from "./index.ts";

test("identity returns its input", () => {
  assert.equal(identity(42), 42);
});
