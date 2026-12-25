type IconProps = { className?: string };

/** Right arrow, 2px stroke, square caps. Decorative: always paired with text. */
export function ArrowRight({ className = "size-[1.1em]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" className={className} aria-hidden="true" focusable="false">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

/** Diagonal arrow for links that leave the site. */
export function ArrowOut({ className = "size-[1em]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" className={className} aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function MenuIcon({ open, className = "size-5" }: IconProps & { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" className={className} aria-hidden="true" focusable="false">
      {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
    </svg>
  );
}

/**
 * The XRide Labs milestone: an Indian highway kilometre stone with a yellow
 * cap. Used as the brand glyph next to the wordmark and as list markers.
 */
export function Milestone({ className = "h-[1.35em] w-auto" }: IconProps) {
  return (
    <svg viewBox="0 0 20 26" className={className} aria-hidden="true" focusable="false">
      <path d="M1 25V10a9 9 0 0 1 18 0v15Z" fill="#fff" stroke="currentColor" strokeWidth="2" />
      <path d="M2 10a8 8 0 0 1 16 0v1H2Z" fill="var(--color-cap)" />
      <path d="M1 11h18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
