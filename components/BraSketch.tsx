/**
 * Simple line sketches of bra styles / padding levels for the fit guide.
 * Torso outline in ink, bra in rose. Each `kind` changes the cup shape and fill.
 */
type Spec = { top: number; depth: number; inner: number; fill: number; pad?: boolean; strapX: number };

const SPECS: Record<string, Spec> = {
  bralette: { top: 70, depth: 32, inner: 72, fill: 0.3, strapX: 46 },
  balconette: { top: 80, depth: 26, inner: 80, fill: 0.5, strapX: 38 },
  plunge: { top: 66, depth: 42, inner: 96, fill: 0.5, strapX: 50 },
  demi: { top: 76, depth: 30, inner: 82, fill: 0.5, strapX: 44 },
  full: { top: 60, depth: 46, inner: 66, fill: 0.5, strapX: 44 },
  wireless: { top: 70, depth: 34, inner: 74, fill: 0.35, strapX: 46 },
  unlined: { top: 70, depth: 34, inner: 74, fill: 0.25, strapX: 46 },
  lined: { top: 70, depth: 34, inner: 74, fill: 0.5, strapX: 46 },
  pushup: { top: 72, depth: 36, inner: 76, fill: 0.7, strapX: 46, pad: true },
  plus2: { top: 70, depth: 42, inner: 76, fill: 0.9, strapX: 44, pad: true },
};

export default function BraSketch({ kind, className = "" }: { kind: string; className?: string }) {
  const s = SPECS[kind] ?? SPECS.demi;
  const bottom = s.top + s.depth;
  // left cup: outer edge at x=34, inner edge at x=80
  const cup = `M34 ${s.top} C 34 ${bottom + 2}, 58 ${bottom + 8}, 80 ${bottom + 2} L 80 ${s.inner} C 66 ${s.top + 4}, 48 ${s.top - 2}, 34 ${s.top} Z`;
  const fill = `rgba(176,58,106,${s.fill})`;

  return (
    <svg viewBox="0 0 160 170" className={className} aria-hidden>
      <g fill="none" stroke="#1C1017" strokeWidth="1.6" strokeLinecap="round">
        <path d="M62 8 C 60 30, 52 40, 30 48 C 16 54, 12 80, 14 120 L 14 166" />
        <path d="M98 8 C 100 30, 108 40, 130 48 C 144 54, 148 80, 146 120 L 146 166" />
        <path d="M62 8 C 68 22, 92 22, 98 8" />
        <path d="M34 166 C 36 140, 34 120, 30 100" />
        <path d="M126 166 C 124 140, 126 120, 130 100" />
      </g>
      <g stroke="#B03A6A" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path d={cup} fill={fill} />
        <path d={cup} fill={fill} transform="translate(160 0) scale(-1 1)" />
        {/* band */}
        <path d={`M14 ${bottom - 2} L 34 ${bottom}`} fill="none" />
        <path d={`M146 ${bottom - 2} L 126 ${bottom}`} fill="none" />
        {/* straps */}
        <path d={`M${s.strapX} ${s.top + 2} L 56 22`} fill="none" />
        <path d={`M${160 - s.strapX} ${s.top + 2} L 104 22`} fill="none" />
        {s.pad && (
          <>
            <path d={`M44 ${bottom - 10} C 54 ${bottom - 2}, 66 ${bottom - 2}, 76 ${bottom - 6}`} fill="none" strokeWidth="1.1" />
            <path d={`M116 ${bottom - 10} C 106 ${bottom - 2}, 94 ${bottom - 2}, 84 ${bottom - 6}`} fill="none" strokeWidth="1.1" />
          </>
        )}
      </g>
    </svg>
  );
}
