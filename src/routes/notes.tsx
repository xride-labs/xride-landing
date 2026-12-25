import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "../components/PageHeader";
import { notes } from "../content";
import { useSeo } from "../lib/seo";

export const Route = createFileRoute("/notes")({
  component: NotesPage,
});

function NotesPage() {
  useSeo("/notes");
  return (
    <>
      <PageHeader title="Notes from the road." dek="Things worth saying out loud, newest first." />
      <div className="shell section-follow">
        <ol className="border-b-2 border-ink">
          {notes.map((note) => (
            <li key={note.slug}>
              <article
                id={note.slug}
                aria-labelledby={`${note.slug}-title`}
                className="grid scroll-mt-8 gap-4 border-t-2 border-ink py-10 md:grid-cols-[minmax(12rem,1fr)_2fr] md:gap-12 md:py-14"
              >
                <p className="type-meta flex flex-col gap-1 text-ink-faint">
                  <time dateTime={note.dateTime}>{note.date}</time>
                  <span>{note.kind}</span>
                </p>
                <div>
                  <h2 id={`${note.slug}-title`} className="type-wide max-w-[24ch] text-heading">
                    {note.title}
                  </h2>
                  <div className="prose-xr mt-5 text-[1.0625rem] md:text-[1.125rem]">
                    {note.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {note.update && (
                    <p className="mt-8 max-w-[68ch] border-2 border-ink bg-stone px-5 py-4 text-ink-soft">
                      <strong className="text-ink">
                        Update, <time dateTime={note.update.dateTime}>{note.update.date}</time>.
                      </strong>{" "}
                      {note.update.text}
                    </p>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
