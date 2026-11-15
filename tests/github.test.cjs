const { test } = require("node:test");
const assert = require("node:assert/strict");
const { loadSource } = require("../scripts/load-source.cjs");
const { getRepo, getReposForPortfolio } = loadSource("src/lib/github.ts");

test("network failures do not throw into project rendering", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error("offline");
  });
  assert.equal(await getRepo("alphabet-ai"), null);
  assert.deepEqual(await getReposForPortfolio(), []);
});
test("HTTP errors and malformed metadata are handled as missing optional data", async (t) => {
  const stub = t.mock.method(globalThis, "fetch", async () => ({ ok: false }));
  assert.equal(await getRepo("alphabet-ai"), null);
  stub.mock.mockImplementation(async () => ({ ok: true, json: async () => ({}) }));
  assert.equal(await getRepo("alphabet-ai"), null);
  assert.deepEqual(await getReposForPortfolio(), []);
});
test("one failed detail request does not hide successfully fetched opt-in repositories", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) => {
    if (url.includes("/users/"))
      return { ok: true, json: async () => [{ name: "good" }, { name: "bad" }] };
    if (url.endsWith("/bad")) throw new Error("timeout");
    return {
      ok: true,
      json: async () => ({
        name: "good",
        full_name: "Oghuz20/good",
        html_url: "https://github.com/Oghuz20/good",
        topics: ["show-on-portfolio"],
      }),
    };
  });
  assert.equal((await getReposForPortfolio())[0].name, "good");
});
