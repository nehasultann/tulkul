import type { MetadataRoute } from "next";
import { categories, products } from "@/lib/products";
import { SITE_URL } from "@/lib/contact";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/products", "/about", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...categories.map((c) => ({ url: `${SITE_URL}/products/${c.slug}` })),
    ...products.map((p) => ({ url: `${SITE_URL}/products/${p.category}/${p.slug}` })),
  ];
}
