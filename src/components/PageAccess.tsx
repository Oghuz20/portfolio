import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { protectedRoutes, routes } from "@/resources";
import { isRouteEnabled } from "@/lib/route-policy";
import { RouteGuard } from "./RouteGuard";

export async function PageAccess({ path, children }: { path: string; children: ReactNode }) {
  if (!isRouteEnabled(path, routes)) notFound();
  // Public pages remain server-renderable and do not read request cookies.
  if (!protectedRoutes[path as keyof typeof protectedRoutes]) return <>{children}</>;
  const cookieStore = await cookies();
  // Preserve the existing password/cookie mechanism; do not serialize protected
  // children to an unauthenticated browser as the old client-only gate did.
  if (cookieStore.get("authToken")?.value !== "authenticated") return <RouteGuard />;
  return <>{children}</>;
}
