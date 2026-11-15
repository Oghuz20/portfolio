const { test } = require("node:test");
const assert = require("node:assert/strict");
const { loadSource } = require("../scripts/load-source.cjs");

test("RSS escapes titles and omits publication dates when no date is known", async () => {
  const posts = [
    { slug: "dated", metadata: { title: "Vision & ML", summary: "Example", publishedAt: "2025-02-01" } },
    { slug: "undated", metadata: { title: "Undated", summary: "Example" } },
  ];
  const { GET } = loadSource("src/app/api/rss/route.ts", {
    "@/utils/utils": { getPosts: () => posts, sortPosts: (items) => items },
    "@/resources": { baseURL: "https://oghuz20.vercel.app", blog: { title: "AI & ML", description: "Notes & projects" },
      person: { name: "Engineer", email: "engineer@example.test", avatar: "/images/portrait.jpg" } },
    "next/server": { NextResponse: Response },
  });
  const xml = await (await GET()).text();
  assert.ok(xml.includes("Vision &amp; ML")); assert.ok(xml.includes("AI &amp; ML"));
  assert.equal((xml.match(/<pubDate>/g) || []).length, 1);
  assert.ok(!xml.includes("Invalid Date"));
});

test("sitemap excludes disabled sections and protected projects", () => {
  const { default: sitemap } = loadSource("src/app/sitemap.ts", {
    "@/resources": { baseURL: "https://oghuz20.vercel.app",
      routes: { "/": true, "/work": true, "/blog": false, "/gallery": false },
      protectedRoutes: { "/work/private": true } },
    "@/utils/utils": { getPosts: () => [
      { slug: "public", metadata: {} }, { slug: "private", metadata: {} },
    ] },
  });
  const urls = sitemap().map((entry) => entry.url);
  assert.deepEqual(urls, ["https://oghuz20.vercel.app", "https://oghuz20.vercel.app/work", "https://oghuz20.vercel.app/work/public"]);
});
