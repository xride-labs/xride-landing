import type { ReactNode } from "react";

/**
 * Inner-page title band: the milestone's yellow cap, aligned to the page
 * grid, with a shallow arch on its top edge.
 */
export default function PageHeader({
  title,
  dek,
  meta,
}: {
  title: string;
  dek?: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <div className="shell pt-2 md:pt-4">
      <div className="rounded-t-[50%_clamp(2.5rem,6vw,5.5rem)] border-2 border-ink bg-cap px-[clamp(1.25rem,4vw,3.5rem)] pb-10 pt-[clamp(4rem,8vw,7rem)] md:pb-14">
        <h1 className="type-display max-w-[18ch] text-display">{title}</h1>
        {dek && <div className="mt-6 max-w-[52ch] text-lede">{dek}</div>}
        {meta && <div className="mt-6">{meta}</div>}
      </div>
    </div>
  );
}
