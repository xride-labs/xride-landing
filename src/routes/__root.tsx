import { useEffect, useRef } from "react";
import { Link, Outlet, createRootRoute, useRouterState } from "@tanstack/react-router";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { buttonPrimary } from "../components/buttons";
import { ArrowRight } from "../components/Icons";

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  // After client-side navigation, move focus to the new page so screen
  // reader and keyboard users start at the top of the content.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter showClose={pathname !== "/contact"} />
    </div>
  );
}

function NotFound() {
  useEffect(() => {
    document.title = "Page not found — XRide Labs";
  }, []);
  return (
    <div className="shell section">
      <h1 className="type-display max-w-[14ch] text-display">Wrong turn.</h1>
      <p className="mt-6 max-w-[48ch] text-lede text-ink-soft">
        Page not found (404). It may have moved, or the link may be mistyped.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link to="/" className={buttonPrimary}>
          Back to the start <ArrowRight />
        </Link>
        <Link to="/contact" className="link self-center font-medium">
          Report a broken link
        </Link>
      </div>
    </div>
  );
}
