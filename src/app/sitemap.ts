import { getPosts } from "@/utils/utils";
import { baseURL, routes as routesConfig, protectedRoutes } from "@/resources";

export default function sitemap() {
  const content = ["blog", "work"].flatMap((section) => {
    if (!routesConfig[`/${section}` as keyof typeof routesConfig]) return [];
    return getPosts(["src", "app", section, section === "blog" ? "posts" : "projects"])
      .filter(
        (post) => !protectedRoutes[`/${section}/${post.slug}` as keyof typeof protectedRoutes],
      )
      .map((post) => ({
        url: `${baseURL}/${section}/${post.slug}`,
        lastModified: post.metadata.publishedAt,
      }));
  });
  const pages = Object.entries(routesConfig)
    .filter(([, enabled]) => enabled)
    .map(([route]) => ({ url: `${baseURL}${route === "/" ? "" : route}` }));
  return [...pages, ...content];
}
