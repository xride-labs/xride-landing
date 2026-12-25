const base =
  "group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-base font-display [font-stretch:115%] font-[680] tracking-[-0.005em] transition-[background-color,color,border-color] duration-200 ease-[var(--ease-out-expo)] [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1";

export const buttonPrimary = `${base} bg-ink text-chalk border-2 border-ink hover:bg-ink-soft hover:border-ink-soft`;
export const buttonSecondary = `${base} border-2 border-ink text-ink hover:bg-ink hover:text-chalk`;
export const buttonOnDark = `${base} bg-cap text-ink border-2 border-cap hover:bg-chalk hover:border-chalk`;
