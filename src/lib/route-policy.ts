// Public page policy; Next.js still validates whether a dynamic slug actually exists.
export function isRouteEnabled(pathname: string, routes: Record<string, boolean>): boolean {
  if (Object.hasOwn(routes, pathname)) return routes[pathname];
  return ["/work", "/blog"].some((parent) => routes[parent] && pathname.startsWith(`${parent}/`));
}
