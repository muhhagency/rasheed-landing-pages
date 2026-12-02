"use client";

import { useEffect, useRef } from "react";

// The big statement. Words start muted and darken one by one as they cross
// a line 40% up from the bottom of the viewport. Reduced motion: full colour.
export function Tagline({ lines, kicker }: { lines: string[]; kicker?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".b-word"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.dataset.on = "true"));
      return;
    }
    el.dataset.armed = "true";
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.on = "true";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -40% 0px", threshold: 1 }
    );
    words.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);

  return (
    <div className="b-tagline">
      {kicker ? <p className="b-kicker">{kicker}</p> : null}
      <h2 ref={ref} className="b-tagline__text">
        {lines.map((line, i) => (
          <span key={i} className="b-tagline__line">
            {line.split(" ").map((w, j) => (
              <span key={j} className="b-word">
                {w}{" "}
              </span>
            ))}
          </span>
        ))}
      </h2>
    </div>
  );
}
