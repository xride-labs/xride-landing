import type { ReactNode } from "react";
import PageHeader from "./PageHeader";

export type LegalSectionData = {
  title: string;
  body: ReactNode;
};

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function LegalLayout({
  title,
  lastUpdated,
  lastUpdatedIso,
  intro,
  sections,
}: {
  title: string;
  lastUpdated: string;
  lastUpdatedIso: string;
  intro: ReactNode;
  sections: LegalSectionData[];
}) {
  return (
    <>
      <PageHeader
        title={title}
        meta={
          <p className="type-meta">
            Last updated <time dateTime={lastUpdatedIso}>{lastUpdated}</time>
          </p>
        }
      />
      <div className="shell section-follow grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-8">
            <h2 className="type-meta text-ink-faint">On this page</h2>
            <ol className="mt-4 flex flex-col gap-2 text-[0.95rem] text-ink-soft">
              {sections.map((s) => (
                <li key={s.title}>
                  <a href={`#${slug(s.title)}`} className="link-quiet">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div>
          <p className="max-w-[68ch] border-2 border-ink bg-stone px-5 py-4 text-[0.95rem] text-ink-soft">
            <strong className="font-semibold text-ink">A note on names.</strong> Zoomies is the
            former name of Revvie. Where this document says Zoomies, it refers to Revvie, the
            same product operated by XRide Labs.
          </p>
          <div className="prose-xr mt-10 text-[1.05rem]">{intro}</div>
          {sections.map((s) => (
            <section key={s.title} id={slug(s.title)} className="mt-14 scroll-mt-8">
              <h2 className="type-wide text-heading">{s.title}</h2>
              <div className="prose-xr mt-5 text-[1.05rem]">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
