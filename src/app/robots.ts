import type { MetadataRoute } from "next";

import { site } from "@/content/site";

/** /robots.txt: everything is open to crawlers except the form endpoint. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
