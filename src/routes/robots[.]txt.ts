import { createRobotsHandler } from "@omnidotdev/providers/seo";
import { createFileRoute } from "@tanstack/react-router";

import app from "@/lib/config/app.config";

/**
 * `/robots.txt`: crawl the public pages, skip the signed-in app, sign-in, and
 * the API, and find the rest through the sitemap on the same host. Set
 * `indexable: false` for an app search engines should skip entirely
 */
const robots = createRobotsHandler({
  comments: [app.name],
  // Workspace pages (`/@<workspace>`) are private to each workspace
  disallow: ["/dashboard", "/profile", "/organizations", "/@", "/api/"],
  sitemaps: ["/sitemap.xml"],
});

export const Route = createFileRoute("/robots.txt")({
  server: { handlers: { GET: robots } },
});
