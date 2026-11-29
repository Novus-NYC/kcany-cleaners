import type { MetadataRoute } from "next"
import { org } from "@/data/site"

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${org.url}/sitemap.xml` }
}
