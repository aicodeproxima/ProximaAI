// Tests for the model picker's pinned-first ordering, per-category search and long-press pins
// (src/lib/modelPicker.js and the pins half of src/lib/modelFavorites.js). Run: node scripts/test-model-picker.mjs
import assert from "node:assert/strict";
import { sortPinnedFirst, searchModels } from "../src/lib/modelPicker.js";
import { createModelFavoritesSetting, readModelFavoritesSetting, normalizeModelPins, toggleModelPin, getCategoryPinnedIds } from "../src/lib/modelFavorites.js";

let n = 0, failed = 0;
const test = (name, fn) => {
  try { fn(); n++; console.log("ok -", name); }
  catch (e) { failed++; console.log("FAIL -", name, "\n   ", e.message.split("\n").filter(Boolean).slice(0, 4).join(" | ")); }
};
const M = (...ids) => ids.map((id, i) => ({ id, name: id.toUpperCase(), provider: `P${i % 3}` }));

test("sortPinnedFirst floats pinned ids to the top, registry order inside each group", () => {
  const list = M("a", "b", "c", "d", "e");
  const out = sortPinnedFirst(list, ["c", "a"]);
  assert.deepEqual(out.map(m => m.id), ["a", "c", "b", "d", "e"]);
});

test("sortPinnedFirst with no pins returns the same list order", () => {
  const list = M("a", "b", "c");
  assert.deepEqual(sortPinnedFirst(list, []), list);
  assert.deepEqual(sortPinnedFirst(list), list);
});

test("sortPinnedFirst keeps unknown pinned ids out of the result", () => {
  const list = M("a", "b");
  assert.deepEqual(sortPinnedFirst(list, ["zzz", "a"]).map(m => m.id), ["a", "b"]);
});

test("sortPinnedFirst accepts a Set of ids (the picker passes one)", () => {
  const list = M("a", "b", "c", "d");
  const out = sortPinnedFirst(list, new Set(["d", "b"]));
  assert.deepEqual(out.map(m => m.id), ["b", "d", "a", "c"]);
});

test("searchModels matches the display name case-insensitively", () => {
  const list = M("magi-2", "Magi-1 24B", "seedream 5.5", "qwen");
  assert.deepEqual(searchModels(list, "MAGI").map(m => m.id), ["magi-2", "Magi-1 24B"]);
  assert.deepEqual(searchModels(list, "seedream").map(m => m.id), ["seedream 5.5"]);
});

test("searchModels matches the provider and an empty query returns everything", () => {
  const list = [{ id: "a", name: "Alpha", provider: "Google" }, { id: "b", name: "Beta", provider: "ByteDance" }];
  assert.deepEqual(searchModels(list, "bytedance").map(m => m.id), ["b"]);
  assert.equal(searchModels(list, "   "), list);
  assert.equal(searchModels(list, ""), list);
});

test("searchModels with no match returns an empty list", () => {
  assert.deepEqual(searchModels(M("a", "b"), "zzzz"), []);
});

test("pins live in the favorites setting and travel with it", () => {
  const pins = normalizeModelPins({ image: ["google/nano-banana-2/text-to-image"], t2v: ["sand-ai/magi-2/text-to-video"] });
  const setting = createModelFavoritesSetting({ image: ["google/nano-banana-2/text-to-image"] }, 42, pins);
  const back = readModelFavoritesSetting(setting);
  assert.deepEqual(back.pins.image, ["google/nano-banana-2/text-to-image"]);
  assert.deepEqual(back.pins.t2v, ["sand-ai/magi-2/text-to-video"]);
  assert.equal(back.updatedAt, 42);
});

test("a legacy setting without pins reads back as empty pins", () => {
  const back = readModelFavoritesSetting({ version: 1, updatedAt: 7, byType: { image: ["google/nano-banana-2/text-to-image"] } });
  assert.deepEqual(back.pins.image, []);
  assert.deepEqual(back.byType.image, ["google/nano-banana-2/text-to-image"]);
});

test("toggleModelPin pins and unpins in registry order, dedupes and keeps unknown ids", () => {
  let pins = emptyPins();
  pins = toggleModelPin(pins, "t2v", "sand-ai/magi-2/text-to-video");
  pins = toggleModelPin(pins, "t2v", "bytedance/seedance-2.5-flash/text-to-video");
  assert.deepEqual([...getCategoryPinnedIds(pins, "t2v")].sort(),
    ["bytedance/seedance-2.5-flash/text-to-video", "sand-ai/magi-2/text-to-video"]);
  pins = toggleModelPin(pins, "t2v", "sand-ai/magi-2/text-to-video");
  assert.ok(!getCategoryPinnedIds(pins, "t2v").includes("sand-ai/magi-2/text-to-video"));
  pins = toggleModelPin(pins, "t2v", "not-a-real-model");
  assert.ok(!getCategoryPinnedIds(pins, "t2v").includes("not-a-real-model"));
});

function emptyPins() {
  return Object.fromEntries(["image", "i2i", "i23d", "t2v", "i2v", "v2v", "avatar"].map(t => [t, []]));
}

console.log(`\n${n} passed, ${failed} failed`);
if (failed) process.exit(1);
