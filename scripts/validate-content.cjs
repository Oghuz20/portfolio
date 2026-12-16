const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { loadSource } = require("./load-source.cjs");
const { getPosts } = loadSource("src/utils/utils.ts", {
  "next/navigation": {
    notFound() {
      throw new Error("Missing content directory");
    },
  },
});
const root = path.resolve(__dirname, "..");
const projects = getPosts(["src", "app", "work", "projects"]);
const blogs = getPosts(["src", "app", "blog", "posts"]);
const routes = new Set([
  "/",
  "/about",
  "/work",
  "/blog",
  ...projects.map((post) => `/work/${post.slug}`),
  ...blogs.map((post) => `/blog/${post.slug}`),
]);
let assets = 0,
  links = 0;
for (const post of [...projects, ...blogs]) {
  assert.ok(post.metadata.title && post.metadata.summary, `Missing title/summary: ${post.slug}`);
  if (post.metadata.publishedAt) assert.ok(Number.isFinite(Date.parse(post.metadata.publishedAt)));
  for (const image of new Set([post.metadata.image, ...post.metadata.images].filter(Boolean))) {
    if (!image.startsWith("/")) continue;
    assert.ok(fs.existsSync(path.join(root, "public", image)), `Missing image: ${image}`);
    assets++;
  }
  const references = [...post.content.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]);
  for (const href of references) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const target = href.split("#")[0];
    assert.ok(
      routes.has(target) || fs.existsSync(path.join(root, "public", target)),
      `Broken link: ${href}`,
    );
    links++;
  }
}
assert.deepEqual(projects.map((post) => post.slug).sort(), [
  "alphabet-ai",
  "crisisalign",
  "geovision-ai",
  "landslide-detection",
  "pdf-document-intelligence",
]);
console.log(
  `Content checks passed: ${projects.length} projects, ${blogs.length} posts, ${assets} asset references, ${links} internal links.`,
);
