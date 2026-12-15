import { createRobotsHandler } from "@omnidotdev/providers/seo";
import { createFileRoute } from "@tanstack/react-router";

import app from "@/lib/config/app.config";

/**
 * `/robots.txt`: crawl the public pages, skip the signed-in app, sign-in, and
 * the API, and find the rest through the sitemap. Built from the configured
 * origin, so it follows the app to a new domain. Set `indexable: false` for an
 * app search engines should skip entirely
 */
const robots = createRobotsHandler({
  comments: [app.name, app.url],
  // Workspace pages (`/@<workspace>`) are private to each workspace
  disallow: ["/dashboard", "/profile", "/organizations", "/@", "/api/"],
  sitemaps: [`${app.url}/sitemap.xml`],
});

export const Route = createFileRoute("/robots.txt")({
  server: { handlers: { GET: robots } },
});
