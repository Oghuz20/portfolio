const { test } = require("node:test");
const assert = require("node:assert/strict");
const { loadSource } = require("../scripts/load-source.cjs");
const { normalizeMetadata, sortPosts } = loadSource("src/utils/utils.ts", {
  "next/navigation": {
    notFound() {
      throw new Error("not found");
    },
  },
});

test("legacy fields produce a usable summary, image, date, and tags", () => {
  const m = normalizeMetadata({
    title: "Example",
    description: "Legacy summary",
    image: "/image.png",
    date: "2025-02-01",
    tags: ["CNN", "Vision"],
  });
  assert.equal(m.summary, "Legacy summary");
  assert.deepEqual(m.images, ["/image.png"]);
  assert.equal(m.publishedAt, "2025-02-01");
  assert.equal(m.tag, "CNN · Vision");
});
test("canonical metadata takes precedence and uses the first gallery image as a cover", () => {
  const m = normalizeMetadata({
    summary: "Current",
    description: "Old",
    images: ["/first.png", ""],
    publishedAt: "2026-03-06",
    date: "2025-02-01",
  });
  assert.equal(m.summary, "Current");
  assert.equal(m.image, "/first.png");
  assert.equal(m.publishedAt, "2026-03-06");
});
test("missing and malformed optional metadata never invents a date or crashes", () => {
  const m = normalizeMetadata({ date: "not a date", images: "wrong", team: [null, {}], tags: 7 });
  assert.equal(m.publishedAt, undefined);
  assert.deepEqual(m.images, []);
  assert.deepEqual(m.team, []);
  assert.equal(m.tag, "");
  assert.equal(normalizeMetadata({ publishedAt: new Date("invalid") }).publishedAt, undefined);
});
test("unquoted YAML dates remain dates rather than today's date", () => {
  assert.equal(
    normalizeMetadata({ date: new Date("2025-02-01T00:00:00Z") }).publishedAt,
    "2025-02-01T00:00:00.000Z",
  );
});
test("curated projects precede secondary entries; undated entries sort deterministically", () => {
  const make = (slug, data) => ({ slug, metadata: normalizeMetadata(data) });
  const input = [
    make("z", {}),
    make("secondary", { publishedAt: "2026-04-01" }),
    make("featured", { featured: true, publishedAt: "2025-01-01" }),
    make("a", {}),
  ];
  assert.deepEqual(
    sortPosts(input).map((p) => p.slug),
    ["featured", "secondary", "a", "z"],
  );
  assert.equal(input[0].slug, "z");
});
