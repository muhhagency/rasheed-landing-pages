import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_PRICING } from "@/content/v2/retailersNew";

// Full-width band: the price promise on one side, what it covers on the other.
export function RtPricing({ content: c }: { content: typeof RN_PRICING }) {
  return (
    <Section id="pricing" tone="raised" labelledBy="rt-pricing" className="rt-pricing">
      <div className="rt-pricing__grid">
        <div>
          <h2 id="rt-pricing" className="v2-h2 rt-pricing__h2"><span>{c.h2[0]}</span> <span>{c.h2[1]}</span></h2>
          <p className="rt-pricing__body">{c.body}</p>
        </div>
        <ul className="rt-pricing__list">
          {c.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}
        </ul>
      </div>
    </Section>
  );
}
