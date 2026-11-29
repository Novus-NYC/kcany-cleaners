import type { MetadataRoute } from "next"
import { news } from "@/data/content"
import { nav, org } from "@/data/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...nav.map((n) => n.href), "/membership"]
  return [
    ...pages.map((p) => ({ url: `${org.url}${p}`, changeFrequency: "monthly" as const })),
    ...news.map((n) => ({ url: `${org.url}/news/${n.slug}`, lastModified: n.published })),
  ]
}
