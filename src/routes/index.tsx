import type { CSSProperties } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowOut, ArrowRight } from "../components/Icons";
import { buttonPrimary, buttonSecondary } from "../components/buttons";
import BenchMilestones from "../components/BenchMilestones";
import {
  REVVIE_DOWNLOAD_URL,
  REVVIE_URL,
  beliefs,
  capabilities,
  mailto,
  notes,
  revvieStatus,
} from "../content";
import { useSeo } from "../lib/seo";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const heroLines = ["Software for", "the ride, not", "the desk."];

function HomePage() {
  useSeo("/");
  const latest = notes[0];

  return (
    <>
      {/* The milestone: yellow cap carries the thesis, the face carries the way on. */}
      <section aria-labelledby="hero-title" className="shell pt-2 md:pt-4">
        <div className="stone">
          <div className="stone-cap px-5 pb-[clamp(2.5rem,5vw,4.5rem)] text-center">
            <h1 id="hero-title" className="type-display mx-auto text-display">
              {heroLines.map((line, i) => (
                <span key={line} className="stone-line-mask">
                  <span className="stone-line" style={{ "--i": i } as CSSProperties}>
                    {line}
                  </span>{" "}
                </span>
              ))}
            </h1>
          </div>

          <div className="stone-face grid md:grid-cols-[1.25fr_1fr]">
            <div className="border-b-2 border-ink p-6 md:border-b-0 md:border-r-2 md:p-10 lg:p-12">
              <p className="max-w-[40ch] text-lede">
                XRide Labs is a small, rider-led product studio in India. We build tools for
                motorcyclists, starting with Revvie: group rides, live tracking and SOS in one app.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link to="/contact" className={buttonSecondary}>
                  Write to us <ArrowRight />
                </Link>
                <Link to="/about" className="link font-medium">
                  Why we started
                </Link>
              </div>
            </div>

            <a
              href={REVVIE_DOWNLOAD_URL}
              className="group flex flex-col justify-between gap-8 p-6 transition-colors duration-300 hover:bg-cap md:p-10 lg:p-12"
            >
              <span>
                <span className="type-display block text-title">Revvie</span>
                <span className="mt-3 block max-w-[30ch] text-ink-soft group-hover:text-ink">
                  Our first product. In beta on Android, with iOS on the way.
                </span>
              </span>
              <span className="inline-flex items-center gap-2 font-display text-[1.05rem] font-[700] [font-stretch:115%]">
                Get the beta
                <ArrowRight className="size-[1.1em] transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Revvie, laid out like a route sheet. */}
      <section id="revvie" aria-labelledby="revvie-title" className="shell section scroll-mt-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-8">
            <h2 id="revvie-title" className="type-display max-w-[11ch] text-title">
              Revvie keeps the ride together.
            </h2>
            <p className="mt-6 max-w-[46ch] text-lede text-ink-soft">
              Most group rides are planned in a WhatsApp group, tracked in another app and settled
              on a spreadsheet, if anyone remembers. Revvie puts the whole ride in one place, and
              it is built to be used with gloves on.
            </p>
            <p className="mt-8 max-w-[46ch] border-2 border-ink bg-stone px-5 py-4">
              <strong className="font-display font-[700] [font-stretch:115%]">Status.</strong>{" "}
              {revvieStatus}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={REVVIE_DOWNLOAD_URL} className={buttonPrimary}>
                Get the Android beta <ArrowRight />
              </a>
              <a href={REVVIE_URL} className="link inline-flex items-center gap-1.5 font-medium">
                revvie.xride-labs.in <ArrowOut />
              </a>
            </div>
          </div>

          <div>
            <h3 className="sr-only">What Revvie does</h3>
            <ul className="border-b-2 border-ink">
              {capabilities.map((c) => (
                <li
                  key={c.name}
                  className="sheet-row grid gap-2 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8 md:py-7"
                >
                  <h4 className="type-wide text-[1.35rem] leading-tight md:text-[1.5rem]">{c.name}</h4>
                  <p className="max-w-[52ch] text-ink-soft">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What comes next, stated plainly. */}
      <section aria-labelledby="bench-title" className="border-t-2 border-ink">
        <div className="shell section grid items-center gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <h2 id="bench-title" className="type-display max-w-[14ch] text-title">
              Next on the bench: XRide Shop.
            </h2>
            <p className="mt-6 max-w-[48ch] text-lede text-ink-soft">
              Riding gear, merchandise and apparel, designed with the riding community. It is
              early. There are no products and no launch date yet, and we would rather say so than
              run a countdown.
            </p>
            <a
              href={mailto(
                "XRide Shop: keep me posted",
                "Hi XRide Labs,\n\nPlease let me know when XRide Shop has something to show.\n\nThanks,",
              )}
              className={`${buttonSecondary} mt-8`}
            >
              Email me when it is real <ArrowRight />
            </a>
          </div>
          <BenchMilestones />
        </div>
      </section>

      {/* Beliefs on the cap colour. */}
      <section aria-labelledby="beliefs-title" className="border-y-2 border-ink bg-cap">
        <div className="shell section">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h2 id="beliefs-title" className="type-display text-title">How we work</h2>
            <p className="max-w-[44ch] text-lede">
              Five things everyone at XRide Labs agrees on. They decide what we build and what we
              leave alone.
            </p>
          </div>
          <ol className="mt-14 border-b-2 border-ink">
            {beliefs.map((b) => (
              <li
                key={b.title}
                className="grid gap-3 border-t-2 border-ink py-7 md:grid-cols-[1fr_1fr] md:gap-12 md:py-9"
              >
                <h3 className="type-wide max-w-[20ch] text-heading">{b.title}</h3>
                <p className="max-w-[46ch] text-lede">{b.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Latest note. */}
      <section aria-labelledby="notes-title" className="shell section">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <h2 id="notes-title" className="type-display text-title">
              Notes
            </h2>
            <Link to="/notes" className="link mt-6 inline-flex items-center gap-2 font-medium">
              All notes <ArrowRight />
            </Link>
          </div>
          <article className="border-t-2 border-ink pt-6">
            <p className="type-meta text-ink-faint">
              <time dateTime={latest.dateTime}>{latest.date}</time> · {latest.kind}
            </p>
            <h3 className="type-wide mt-4 text-heading">
              <Link to="/notes" hash={latest.slug} className="link-quiet">
                {latest.title}
              </Link>
            </h3>
            <p className="mt-4 max-w-[58ch] text-lede text-ink-soft">{latest.body[0]}</p>
            {latest.update && (
              <p className="mt-6 max-w-[58ch] border-l-0 bg-stone px-5 py-4 text-ink-soft">
                <strong className="text-ink">Update, {latest.update.date}.</strong>{" "}
                {latest.update.text}
              </p>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
