import { Badge } from "@/components/v2/ui/Badge";
import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_PAIRS } from "@/content/v2/retailersNew";
import { RtTwoTone } from "./RtTwoTone";

// Each retail challenge beside the way Rasheed solves it.
export function RtPairs({ content: c }: { content: typeof RN_PAIRS }) {
  return (
    <Section tone="down" labelledBy="rt-pairs" className="rt-pairs">
      <Badge icon="swap">{c.badge}</Badge>
      <RtTwoTone id="rt-pairs" lines={c.h2} />
      <div className="rt-pairs__heads" aria-hidden="true">
        <span>{c.problemHead}</span>
        <span className="rt-pairs__heads-accent">{c.answerHead}</span>
      </div>
      <ul className="rt-pairs__list">
        {c.rows.map((r) => (
          <li key={r.problem} className="rt-pair">
            <div className="rt-pair__side">
              <span className="rt-pair__icon"><Icon name={r.icon} /></span>
              <div>
                <h3 className="rt-pair__title">{r.problem}</h3>
                <p className="rt-pair__body">{r.problemBody}</p>
              </div>
            </div>
            <div className="rt-pair__side rt-pair__side--answer">
              <span className="rt-pair__icon rt-pair__icon--answer"><Icon name="check" /></span>
              <div>
                <p className="rt-pair__title">{r.answer}</p>
                <p className="rt-pair__body">{r.answerBody}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="rt-pairs__health">
        <Icon name="leaf" />
        <span><b>{c.health.strong}</b> {c.health.text}</span>
      </p>
    </Section>
  );
}
