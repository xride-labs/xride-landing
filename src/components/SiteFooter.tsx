import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowOut, ArrowRight, Milestone } from "./Icons";
import { EMAIL, REVVIE_URL, mailto } from "../content";

const company = [
  { to: "/about", label: "About" },
  { to: "/notes", label: "Notes" },
  { to: "/contact", label: "Contact" },
] as const;

const legal = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/refund", label: "Refund Policy" },
] as const;

export default function SiteFooter({ showClose = true }: { showClose?: boolean }) {
  return (
    <footer className="on-asphalt bg-asphalt text-chalk">
      {showClose && (
        <div className="shell border-b border-asphalt-line pb-16 pt-20 md:pb-24 md:pt-28">
          <h2 className="type-display max-w-[16ch] text-title">
            Riding with an idea? Write to us.
          </h2>
          <p className="mt-6 max-w-[46ch] text-lede text-asphalt-text">
            Riders, clubs, partners, press. We are a small team and we read every message.
          </p>
          <div className="mt-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
            <a
              href={mailto()}
              className="type-wide break-all text-[clamp(1.4rem,3.4vw,2.6rem)] text-cap underline decoration-2 underline-offset-[0.2em] transition-[text-underline-offset] duration-200 hover:underline-offset-[0.3em]"
            >
              {EMAIL}
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 font-medium link">
              Or use the contact form <ArrowRight />
            </Link>
          </div>
        </div>
      )}

      <div className="shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-16">
        <div>
          <Link to="/" className="type-wide inline-flex items-center gap-2.5 text-[1.2rem]">
            <Milestone />
            XRide Labs
          </Link>
          <p className="mt-4 max-w-[34ch] text-[0.95rem] text-asphalt-text">
            A rider-led product studio. Registered business operating out of India.
          </p>
        </div>

        <FooterList title="Company">
          {company.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="link-quiet">
                {l.label}
              </Link>
            </li>
          ))}
        </FooterList>

        <FooterList title="Legal">
          {legal.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="link-quiet">
                {l.label}
              </Link>
            </li>
          ))}
        </FooterList>

        <FooterList title="Elsewhere">
          <li>
            <a href={REVVIE_URL} className="link-quiet inline-flex items-center gap-1.5">
              Revvie <ArrowOut className="size-[0.9em]" />
            </a>
          </li>
          <li>
            <a href={mailto()} className="link-quiet">
              {EMAIL}
            </a>
          </li>
        </FooterList>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-asphalt-line py-6 text-[0.875rem] text-asphalt-text sm:flex-row sm:justify-between">
        <p>© 2026 XRide Labs</p>
        <p>Built by riders, for riders.</p>
      </div>
    </footer>
  );
}

function FooterList({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="type-meta text-asphalt-text">{title}</h2>
      <ul className="mt-4 flex flex-col gap-2.5 text-[0.98rem]">{children}</ul>
    </div>
  );
}
