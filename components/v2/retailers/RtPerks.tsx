/* eslint-disable @next/next/no-img-element */
import { Reward3D } from "@/components/v2/ui/Reward3D";
import { Section } from "@/components/v2/ui/Section";
import type { RN_REWARDS } from "@/content/v2/retailersNew";
import { RtHead } from "./RtHead";

type Slip = { hello: string; earned: string; value: string; unit: string; balance: { label: string; from: string; to: string } };

// The back of the receipt as the app shows it after a flip: what this tap earned.
function PointsSlip({ slip: s, stamp }: { slip: Slip; stamp?: string }) {
  return (
    <div className="rt-perk__slip">
      <div className="rt-perk__paper">
        <span className="rt-perk__hello">{s.hello}</span>
        <img className="rt-perk__mark" src="/v2/celeb-mark.webp" alt="" width={77} height={77} loading="lazy" />
        <span className="rt-perk__earned">{s.earned}</span>
        <b className="rt-perk__value">{s.value}</b>
        <span className="rt-perk__unit">{s.unit}</span>
        <span className="rt-perk__balance">{s.balance.label} <span>{s.balance.from} <i aria-hidden="true">→</i> <b>{s.balance.to}</b></span></span>
      </div>
      {stamp && <b className="rt-perk__stamp">{stamp}</b>}
    </div>
  );
}

// Three rewards a receipt can carry: points, a special receipt that multiplies them, a gift.
export function RtPerks({ content: c }: { content: typeof RN_REWARDS }) {
  return (
    <Section id="rewards" tone="deep" labelledBy="rt-perks" className="rt-perks">
      <RtHead id="rt-perks" title={c.h2} intro={c.intro} />
      <ul className="rt-perks__grid">
        <li className="rt-perk">
          <div className="rt-perk__stage">
            <PointsSlip slip={c.base.slip} />
            <Reward3D name="coin-left" className="rt-perk__coin rt-perk__coin--a" />
          </div>
          <h3 className="rt-card__title">{c.base.title}</h3>
          <p className="rt-card__body">{c.base.body}</p>
        </li>
        <li className="rt-perk rt-perk--special">
          <div className="rt-perk__stage">
            <PointsSlip slip={c.special.slip} stamp={c.special.times} />
            <Reward3D name="coin-right" className="rt-perk__coin rt-perk__coin--b" />
            <Reward3D name="coin-stack" className="rt-perk__coins" />
          </div>
          <h3 className="rt-card__title">{c.special.title}</h3>
          <p className="rt-card__body">{c.special.body}</p>
        </li>
        <li className="rt-perk rt-perk--gift">
          <div className="rt-perk__stage">
            <div className="rt-perk__slip"><div className="rt-perk__paper"><span className="rt-perk__hello">{c.gift.hello}</span></div></div>
            <Reward3D name="gift" className="rt-perk__gift" />
          </div>
          <h3 className="rt-card__title">{c.gift.title}</h3>
          <p className="rt-card__body">{c.gift.body}</p>
        </li>
      </ul>
    </Section>
  );
}
