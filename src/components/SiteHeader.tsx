import { useEffect, useId, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowOut, MenuIcon, Milestone } from "./Icons";
import { REVVIE_URL } from "../content";

const links = [
  { to: "/about", label: "About" },
  { to: "/notes", label: "Notes" },
  { to: "/contact", label: "Contact" },
] as const;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative z-20">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-chalk"
      >
        Skip to content
      </a>
      <div className="shell flex items-center justify-between gap-6 py-5 md:py-7">
        <Link
          to="/"
          className="type-wide flex items-center gap-2.5 text-[1.125rem] no-underline md:text-[1.25rem]"
          aria-label="XRide Labs, home"
        >
          <Milestone />
          <span>XRide Labs</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[0.98rem] font-medium">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="link-quiet"
                  activeProps={{ "aria-current": "page", className: "!decoration-current decoration-2" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={REVVIE_URL}
                className="inline-flex items-center gap-1.5 border-2 border-ink px-4 py-2 font-display font-[680] [font-stretch:115%] transition-colors duration-200 hover:bg-ink hover:text-chalk"
              >
                Revvie <ArrowOut />
                <span className="sr-only">(opens revvie.xride-labs.in)</span>
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex items-center gap-2 border-2 border-ink px-3.5 py-2 font-display text-[0.95rem] font-[680] [font-stretch:115%] md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id={menuId}
        aria-label="Main"
        hidden={!open}
        className="border-y-2 border-ink bg-cap md:hidden"
      >
        <ul className="shell flex flex-col py-2">
          {links.map((l) => (
            <li key={l.to} className="border-b border-ink/20 last:border-b-0">
              <Link
                to={l.to}
                className="type-wide block py-4 text-[1.5rem]"
                activeProps={{ "aria-current": "page" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={REVVIE_URL} className="type-wide flex items-center gap-2 py-4 text-[1.5rem]">
              Revvie <ArrowOut />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
