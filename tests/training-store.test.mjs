import test from "node:test";
import assert from "node:assert/strict";
import { parseTraining } from "../lib/training-store.ts";

test("invalid stored data starts with empty lists", () => {
  assert.deepEqual(parseTraining("{broken"), { plan: [], saved: [], done: [] });
});

test("plan IDs are unique and limited to five", () => {
  const result = parseTraining(JSON.stringify({ plan: [1, 1, 2, 3, 4, 5, 6, -1, "7"], saved: [2, 2, 8], done: [1, 6, 99] }));
  assert.deepEqual(result, { plan: [1, 2, 3, 4, 5], saved: [2, 8], done: [1] });
});

test("missing lists are handled safely", () => {
  assert.deepEqual(parseTraining("{}"), { plan: [], saved: [], done: [] });
});
