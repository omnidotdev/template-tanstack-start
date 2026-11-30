import { NotFoundPage } from "@omnidotdev/thornberry/not-found";

import app from "@/lib/config/app.config";

/**
 * 404 not found. Renders the shared Omni `<NotFoundPage>` (in-shell,
 * theme-aware, prominent "404", a way home) branded with this app's identity.
 *
 * The mark is the product's synced catalog logo (`bun brand:sync`), the same
 * asset the Header's `LogoLockup` shows.
 */
const NotFound = () => (
  <NotFoundPage
    appName={app.name}
    appLogo={
      <img src="/brand/mark.svg" alt="" aria-hidden className="size-7" />
    }
  />
);

export default NotFound;
