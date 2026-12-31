import type { RN_PAPERLESS } from "@/content/v2/retailersNew";

// A fading thermal receipt (decorative: the list beside it says it in words).
export function RtPaperSlip({ paper: p }: { paper: typeof RN_PAPERLESS.paper.slip }) {
  const row = ([a, b]: string[]) => <span key={a} className="rt-slip__row"><span>{a}</span><span>{b}</span></span>;
  return (
    <div className="rt-slip" aria-hidden="true">
      <div className="rt-slip__paper">
        <div className="rt-slip__ink">
          <span className="rt-slip__store">{p.store}</span>
          <span className="rt-slip__meta">{p.meta}</span>
          <span className="rt-slip__rule" />
          {p.lines.map(row)}
          <span className="rt-slip__rule" />
          {p.totals.map(row)}
          <span className="rt-slip__bars" />
        </div>
      </div>
    </div>
  );
}
