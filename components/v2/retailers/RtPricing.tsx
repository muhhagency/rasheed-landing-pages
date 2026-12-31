import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_PRICING } from "@/content/v2/retailersNew";

export function RtPricing({ content: c }: { content: typeof RN_PRICING }) {
  return (
    <Section id="pricing" tone="deep" labelledBy="rt-pricing" className="rt-pricing">
      <div className="rt-pricing__panel">
        <h2 id="rt-pricing" className="rt-pricing__h2">{c.h2}</h2>
        <p className="rt-pricing__body">{c.body}</p>
        <ul className="rt-pricing__list">
          {c.points.map((p) => <li key={p}><Icon name="checkCircle" />{p}</li>)}
        </ul>
      </div>
    </Section>
  );
}
