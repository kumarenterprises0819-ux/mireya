/** Expandable rows (Shipping & Returns, Details, ...) — native <details>, no JS needed. */
export default function Accordion({
  items,
}: {
  items: { title: string; body: React.ReactNode; open?: boolean; right?: React.ReactNode }[];
}) {
  return (
    <div className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((it) => (
        <details key={it.title} open={it.open} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-heading text-[18px] font-medium tracking-heading text-rose [&::-webkit-details-marker]:hidden">
            <span>{it.title}</span>
            <span className="flex items-center gap-3">
              {it.right}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-open:rotate-180" aria-hidden>
                <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </summary>
          <div className="pb-5 font-heading text-[15px] font-normal leading-relaxed text-rose/90">{it.body}</div>
        </details>
      ))}
    </div>
  );
}
