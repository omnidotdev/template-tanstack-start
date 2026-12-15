import { createSitemapHandler } from "@omnidotdev/providers/seo";
import { createFileRoute } from "@tanstack/react-router";

import app from "@/lib/config/app.config";

/**
 * `/sitemap.xml`: the app's public pages, named in `robots.txt`. Add each new
 * public page here. Pages users publish (profiles, posts) come from a paged
 * `fetchPage` feed; see `createSitemapHandler`
 */
const sitemap = createSitemapHandler({
  origin: app.url,
  paths: ["/", "/pricing"],
});

export const Route = createFileRoute("/sitemap.xml")({
  server: { handlers: { GET: ({ request }) => sitemap(request) } },
});
