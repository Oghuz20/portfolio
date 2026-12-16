const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { loadSource } = require("../scripts/load-source.cjs");
const root = path.resolve(__dirname, "..");
const example = JSON.parse(
  fs.readFileSync(path.join(root, "src/resources/pdf-document-demo.json"), "utf8"),
);
const { normalizeMetadata, getPosts, sortPosts } = loadSource("src/utils/utils.ts", {
  "next/navigation": {
    notFound() {
      throw new Error("Missing project data");
    },
  },
});

test("approved media, synthetic PDF, and authored JSON retain their exact source bytes", () => {
  const approved = {
    "public/images/projects/pdf-document-intelligence-answer.png":
      "2409a1ea38c59c95bc2608b6cf181c85a4d2a2ad7c088502782a77cc6a066d94",
    "public/videos/pdf-document-intelligence-demo.mp4":
      "d9e31ccc9258a66ad06b58bc5094d75ab233bb35ecb1f02d711c14b688647635",
    "public/demos/pdf-document-intelligence/synthetic_energy_brief.pdf":
      "a64b214fdcd5796514f1598e6a575c78515d63b0227e72c3d509aabc0c3b5f91",
    "src/resources/pdf-document-demo.json":
      "24f0f8e7c409978362e4dda804c3a1aaa6082c5bd1b739616bfc5b2cab53ae27",
  };
  for (const [file, hash] of Object.entries(approved)) {
    assert.equal(
      createHash("sha256")
        .update(fs.readFileSync(path.join(root, file)))
        .digest("hex"),
      hash,
      file,
    );
  }
});

test("precomputed example clearly identifies saved data and exposes no chat or upload controls", (t) => {
  const network = t.mock.method(globalThis, "fetch", () => {
    throw new Error("Demo must not fetch");
  });
  const { PdfDocumentDemo } = loadSource("src/components/work/PdfDocumentDemo.tsx", {
    "@/resources/pdf-document-demo.json": example,
    "./PdfDocumentDemo.module.scss": {},
  });
  const html = renderToStaticMarkup(createElement(PdfDocumentDemo));
  assert.ok(
    html.includes(
      "Precomputed example — displays saved illustrative data. No model or backend request is made.",
    ),
  );
  assert.ok(html.includes(example.question));
  assert.ok(html.includes(example.answer));
  assert.ok(html.includes(example.citations[0].snippet));
  assert.ok(html.includes("Physical PDF page 1"));
  assert.ok(html.includes('aria-expanded="false"'));
  assert.ok(html.includes('hidden=""'));
  assert.ok(html.includes(`/demos/pdf-document-intelligence/${example.source_pdf}`));
  assert.equal((html.match(/<button /g) || []).length, 1);
  assert.ok(!/<(input|textarea|form)[ >]/.test(html));
  assert.equal(network.mock.callCount(), 0);
  assert.equal(example.demo_type, "precomputed_static_example");
  assert.equal(example.citations.length, 1);
});

test("four featured projects have explicit ordering and technology labels", () => {
  const projects = sortPosts(getPosts(["src", "app", "work", "projects"]));
  const featured = projects.filter((post) => post.metadata.featured);
  assert.deepEqual(
    featured.map((post) => [post.slug, post.metadata.featuredOrder]),
    [
      ["landslide-detection", 1],
      ["crisisalign", 2],
      ["pdf-document-intelligence", 3],
      ["geovision-ai", 4],
    ],
  );
  for (const project of featured) {
    assert.ok(project.metadata.image);
    assert.ok(project.metadata.summary);
    assert.ok(project.metadata.technologies.length > 0);
    assert.ok(project.metadata.link.startsWith("https://github.com/Oghuz20/"));
  }
  assert.deepEqual(
    projects.filter((post) => !post.metadata.featured).map((post) => post.slug),
    ["alphabet-ai"],
  );
  for (const project of featured.slice(1)) {
    assert.equal(project.metadata.publishedAt, undefined);
  }
});

test("optional project ranks and technology metadata remain safe for older content", () => {
  assert.deepEqual(normalizeMetadata({}).technologies, []);
  assert.equal(normalizeMetadata({ featuredOrder: -1 }).featuredOrder, undefined);
  assert.equal(normalizeMetadata({ featuredOrder: "2" }).featuredOrder, undefined);
  assert.deepEqual(normalizeMetadata({ technologies: [" MiniLM ", null, ""] }).technologies, [
    "MiniLM",
  ]);
});
