import { siteUrl } from "./site-config";

export default function robots() {
  return {
    rules: [
      // Search + AI crawlers that can cite you: allow everything.
      { userAgent: "*", allow: "/" },
      // Block training-only crawlers while keeping search-and-cite bots above.
      { userAgent: "CCBot", disallow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
