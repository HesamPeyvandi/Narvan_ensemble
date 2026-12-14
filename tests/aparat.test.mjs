import assert from "node:assert/strict";
import { test } from "node:test";
import { aparatHash } from "../src/lib/aparat.ts";

test("شناسه از iframe، script و لینک", () => {
  for (const s of [
    '<iframe src="https://www.aparat.com/video/video/embed/videohash/Ps93B/vt/frame"></iframe>',
    '<script src="https://www.aparat.com/embed/Ps93B?data[rnddiv]=1"></script>',
    "https://www.aparat.com/v/Ps93B",
  ]) assert.equal(aparatHash(s), "Ps93B");
});
test("دامنه‌های دیگر رد می‌شوند", () => assert.equal(aparatHash("https://example.com/v/x"), null));
