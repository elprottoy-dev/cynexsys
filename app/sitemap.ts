import type { MetadataRoute } from "next";
import { storeTemplates } from "@/lib/ecommerce";
import { navItems, secondaryNav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const ecommerce = "/services/ecommerce";
  const paths = [...navItems, ...secondaryNav].map(({ href }) => href);
  paths.push(ecommerce, ...storeTemplates.map(({ slug }) => `${ecommerce}/${slug}`));
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));
}
