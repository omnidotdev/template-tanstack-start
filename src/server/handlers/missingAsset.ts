import { defineEventHandler, setResponseHeader, setResponseStatus } from "h3";

/**
 * Answers `/assets/*` requests this build has no file for (files it does have
 * are served before this runs).
 *
 * During a deploy the old server can be asked for the new build's files. A CDN
 * may hold on to that 404, or tell browsers to, unless the answer says not to,
 * which leaves the app broken long after the deploy finished.
 */
export default defineEventHandler((event) => {
  setResponseStatus(event, 404);
  setResponseHeader(event, "cache-control", "no-store");
  setResponseHeader(event, "content-type", "text/plain; charset=utf-8");
  return "Not found";
});
