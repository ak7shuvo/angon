import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Account screens hold nothing useful to a crawler.
      disallow: ["/login", "/register", "/forgot-password", "/profile", "/settings", "/contributor"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
