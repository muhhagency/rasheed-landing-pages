import type { SH_CTA } from "@/content/v2/shoppers";
import { StoreButton } from "@/components/v2/ui/StoreButton";

export function ShCta({ content: c }: { content: typeof SH_CTA }) {
  return (
    <section id={c.id} aria-labelledby="sh-cta" className="sh-cta">
      <div className="v2-container">
        <div className="sh-cta__panel">
          <h2 id="sh-cta" className="sh-cta__title">{c.title}</h2>
          <p className="sh-cta__lead">{c.lead}</p>
          <div className="v2-btn-row sh-cta__btns">
            <StoreButton store="appstore" />
            <StoreButton store="googleplay" />
          </div>
          <p className="sh-cta__note">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
