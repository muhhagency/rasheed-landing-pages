import { Button } from "@/components/v2/ui/Button";
import { CONTACT } from "@/components/v2/layout/contact";
import type { RN_CLOSE } from "@/content/v2/retailersNew";

// Final call to action, with what happens after the demo is booked.
export function RtClose({ content: c }: { content: typeof RN_CLOSE }) {
  return (
    <section aria-labelledby="rt-cta" className="rt-cta">
      <div className="v2-container">
        <div className="rt-cta__panel rt-close">
          <div>
            <h2 id="rt-cta" className="rt-cta__h2">{c.h2}</h2>
            <p className="rt-cta__lead">{c.lead}</p>
            <div className="v2-btn-row v2-btn-row--stack rt-cta__ctas">
              {c.ctas.map((b, i) => (
                <Button key={b.label} href={b.href} icon={b.icon} external={b.external} variant={i === 0 ? "primary" : "ghost"}>{b.label}</Button>
              ))}
            </div>
            <p className="rt-cta__call">
              {c.callPre} <a href={CONTACT.phoneHref}><bdi dir="ltr">{CONTACT.phoneLabel}</bdi></a>
            </p>
          </div>
          <div className="rt-close__next">
            <h3 className="rt-close__title">{c.stepsTitle}</h3>
            <ol className="rt-close__steps">
              {c.steps.map((s, i) => (
                <li key={i}>
                  <span className="rt-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h4 className="rt-close__step">{s.title}</h4>
                    <p className="rt-close__body">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
