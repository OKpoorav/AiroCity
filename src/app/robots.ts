import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // The login page has nothing to index and shouldn't compete with the
      // pages that do.
      { userAgent: "*", allow: "/", disallow: ["/api/", "/b2b-login"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
