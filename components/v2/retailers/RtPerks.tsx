import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_REWARDS } from "@/content/v2/retailersNew";

// Points, an instant gift and the next tier.
export function RtPerks({ content: c }: { content: typeof RN_REWARDS }) {
  return (
    <Section id="rewards" tone="deep" labelledBy="rt-perks" className="rt-perks">
      <h2 id="rt-perks" className="v2-h2 rt-center">{c.h2}</h2>
      <p className="rt-sub">{c.intro}</p>
      <ul className="rt-perks__grid">
        <li className="rt-card rt-perks__card">
          <span className="rt-perks__coin"><b>{c.base.value}</b>{c.base.unit}</span>
          <div><h3 className="rt-card__title">{c.base.title}</h3><p className="rt-card__body">{c.base.body}</p></div>
        </li>
        <li className="rt-card rt-perks__card rt-perks__card--gift">
          <span className="rt-perks__coin rt-perks__coin--gift"><Icon name="gift" /></span>
          <div><h3 className="rt-card__title">{c.gift.title}</h3><p className="rt-card__body">{c.gift.body}</p></div>
        </li>
        <li className="rt-card rt-card--mint rt-perks__card rt-perks__card--tier">
          <h3 className="rt-card__title">{c.tier.title}</h3>
          <span className="rt-perks__bar" aria-hidden="true"><span style={{ inlineSize: `${c.tier.percent}%` }} /></span>
          <p className="rt-card__body rt-perks__meta"><span>{c.tier.body}</span><span>{c.tier.progress}</span></p>
        </li>
      </ul>
    </Section>
  );
}
