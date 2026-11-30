import { Button } from "@omnidotdev/thornberry/button";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import authClient from "@/lib/auth/authClient";
import { safeReturnPath } from "@/lib/auth/returnTo";

/**
 * Sign-in handoff. A signed-in page reached while signed out (an email link,
 * say) sends the visitor here with the page in `redirect`; this starts Omni
 * sign-in and returns them to that page afterwards. Only a same-origin path is
 * honored (see safeReturnPath); anything else lands on the home page
 */
export const Route = createFileRoute("/signin")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => {
    const redirect = safeReturnPath(search.redirect);

    return redirect ? { redirect } : {};
  },
  beforeLoad: ({ context, search }) => {
    if (context.auth) throw redirect({ href: search.redirect ?? "/" });
  },
  component: SignInPage,
});

function SignInPage() {
  const { redirect: returnTo } = Route.useSearch();
  const [failed, setFailed] = useState(false);

  // sign-in is client-only (it navigates to the identity provider), so it
  // starts from an effect; the button covers a redirect that fails
  const startSignIn = useCallback(
    () =>
      authClient.signIn
        .social({
          provider: "omni",
          callbackURL: returnTo ?? "/",
          disableRedirect: false,
        })
        .catch(() => setFailed(true)),
    [returnTo],
  );

  useEffect(() => {
    startSignIn();
  }, [startSignIn]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      {failed ? (
        <>
          <p className="text-muted-foreground text-sm">
            Sign in to view this page.
          </p>
          <Button onClick={startSignIn}>Sign in</Button>
        </>
      ) : (
        <p className="flex items-center gap-2 text-muted-foreground text-sm">
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          Redirecting to sign in...
        </p>
      )}
    </main>
  );
}
