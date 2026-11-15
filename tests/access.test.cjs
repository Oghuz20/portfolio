const { test } = require("node:test");
const assert = require("node:assert/strict");
const { loadSource } = require("../scripts/load-source.cjs");
const { isRouteEnabled } = loadSource("src/lib/route-policy.ts");
const routes = { "/": true, "/work": true, "/blog": true, "/gallery": false };
test("route policy uses exact page names and segment boundaries", () => {
  assert.equal(isRouteEnabled("/", routes), true);
  assert.equal(isRouteEnabled("/work/alphabet-ai", routes), true);
  assert.equal(isRouteEnabled("/gallery", routes), false);
  assert.equal(isRouteEnabled("/workshop", routes), false);
  assert.equal(isRouteEnabled("/unknown", routes), false);
});
function page(cookie) {
  let cookieReads = 0;
  const Login = () => null;
  const { PageAccess } = loadSource("src/components/PageAccess.tsx", {
    "next/headers": {
      async cookies() {
        cookieReads++;
        return { get: () => (cookie ? { value: cookie } : undefined) };
      },
    },
    "next/navigation": {
      notFound() {
        throw new Error("not found");
      },
    },
    "@/resources": { routes, protectedRoutes: { "/work/private": true } },
    "@/lib/route-policy": { isRouteEnabled },
    "./RouteGuard": { RouteGuard: Login },
  });
  return { PageAccess, Login, reads: () => cookieReads };
}
test("public content is returned on the server without waiting for cookies or hydration", async () => {
  const p = page();
  const result = await p.PageAccess({ path: "/", children: "Public biography" });
  assert.equal(result.props.children, "Public biography");
  assert.equal(p.reads(), 0);
});
test("disabled routes invoke server not-found handling", async () => {
  await assert.rejects(page().PageAccess({ path: "/gallery", children: "Hidden" }), /not found/);
});
test("unauthenticated protected pages never serialize their children", async () => {
  const p = page();
  const result = await p.PageAccess({ path: "/work/private", children: "Protected body" });
  assert.equal(result.type, p.Login);
  assert.equal(result.props.children, undefined);
});
test("existing authenticated cookie continues to allow protected content", async () => {
  const p = page("authenticated");
  assert.equal(
    (await p.PageAccess({ path: "/work/private", children: "Protected body" })).props.children,
    "Protected body",
  );
});
