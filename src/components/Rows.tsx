import type { ReactNode } from "react";

/** Long-form page section: heading in the left column, prose on the right. */
export function Row({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="grid gap-4 border-t-2 border-ink py-10 md:grid-cols-[minmax(12rem,1fr)_2fr] md:gap-12 md:py-14">
      <h2 className="type-wide max-w-[16ch] text-heading">{title}</h2>
      <div className="prose-xr text-[1.0625rem] md:text-[1.125rem]">{children}</div>
    </section>
  );
}
