/**
 * Two kilometre stones on one road: Revvie is painted and standing,
 * XRide Shop is marked out but not painted yet.
 */
export default function BenchMilestones() {
  const text = {
    fontFamily: "var(--font-display)",
    fontStretch: "120%",
    fontWeight: 800,
  } as const;

  return (
    <svg
      viewBox="0 0 420 300"
      className="h-auto w-full max-w-[30rem] justify-self-center text-ink"
      role="img"
      aria-label="Two milestones on one road. The first, Revvie, is painted and marked beta. The second, XRide Shop, is only outlined: not built yet."
    >
      {/* road */}
      <path d="M0 268h420" stroke="currentColor" strokeWidth="3" />
      <path d="M12 286h40M92 286h40M172 286h40M252 286h40M332 286h40" stroke="currentColor" strokeWidth="3" opacity=".35" />

      {/* Revvie: painted stone */}
      <g transform="translate(36 48)">
        <path d="M0 220V80a80 80 0 0 1 160 0v140Z" fill="#fff" />
        <path d="M2 80a78 78 0 0 1 156 0v8H2Z" fill="var(--color-cap)" />
        <path d="M0 220V80a80 80 0 0 1 160 0v140" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M0 88h160" stroke="currentColor" strokeWidth="3" />
        <text x="80" y="140" textAnchor="middle" fontSize="27" fill="currentColor" style={text}>
          REVVIE
        </text>
        <text x="80" y="178" textAnchor="middle" fontSize="17" fill="currentColor" style={{ ...text, fontWeight: 650 }}>
          BETA
        </text>
      </g>

      {/* XRide Shop: marked out, not painted */}
      <g transform="translate(232 48)">
        <path
          d="M0 220V80a80 80 0 0 1 160 0v140"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="10 8"
          opacity=".7"
        />
        <path d="M0 88h160" stroke="currentColor" strokeWidth="3" strokeDasharray="10 8" opacity=".7" />
        <text x="80" y="140" textAnchor="middle" fontSize="27" fill="currentColor" opacity=".75" style={text}>
          SHOP
        </text>
        <text x="80" y="178" textAnchor="middle" fontSize="17" fill="currentColor" opacity=".75" style={{ ...text, fontWeight: 650 }}>
          NO DATE
        </text>
      </g>
    </svg>
  );
}
