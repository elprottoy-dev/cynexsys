import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { navItems, projects, secondaryNav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([
    ...[...navItems, ...secondaryNav].map(({ href }) => href),
    "/services/ecommerce",
    ...products.map(({ slug }) => `/products/${slug}`),
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ]);

  return Array.from(paths, (path) => ({ url: new URL(path, site.url).href }));
}
