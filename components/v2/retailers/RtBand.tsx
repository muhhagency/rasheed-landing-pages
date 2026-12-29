import type { CSSProperties } from "react";
import type { RN_BAND } from "@/content/v2/retailersNew";

// Full-width photo with the tagline; words light up in order on scroll.
export function RtBand({ content: c }: { content: typeof RN_BAND }) {
  let i = 0;
  return (
    <section className="rt-band" aria-labelledby="rt-band">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="rt-band__img" src={c.image.src} alt="" width={c.image.width} height={c.image.height} loading="lazy" />
      <div className="rt-band__scrim" aria-hidden="true" />
      <div className="v2-container">
        <h2 id="rt-band" className="rt-band__h2">
          {c.lines.map((l) => (
            <span key={l} className="rt-band__line">
              {l.split(" ").map((w) => [<span key={i} className="rt-band__word" style={{ "--i": i++ } as CSSProperties}>{w}</span>, " "])}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
