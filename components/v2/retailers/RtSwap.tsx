import { Badge } from "@/components/v2/ui/Badge";
import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_SWAP } from "@/content/v2/retailersNew";
import { RtPaperSlip } from "./RtPaperSlip";
import { RtTwoTone } from "./RtTwoTone";

// Paper turns into the digital receipt beside the five challenges it solves.
export function RtSwap({ content: c }: { content: typeof RN_SWAP }) {
  return (
    <Section tone="down" labelledBy="rt-swap" className="rt-swap">
      <Badge icon="swap">{c.badge}</Badge>
      <RtTwoTone id="rt-swap" lines={c.h2} plain />
      <div className="rt-swap__grid">
        <div className="rt-swap__stage">
          <RtPaperSlip paper={c.paper} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="rt-swap__phone" src={c.phone.src} alt={c.phone.alt} width={616} height={1256} loading="lazy" />
        </div>
        <div>
          <ul className="rt-swap__list">
            {c.rows.map((r) => (
              <li key={r.problem} className="rt-swap__item">
                <p className="rt-swap__problem"><span className="v2-sr">{c.problemLabel} </span>{r.problem}</p>
                <h3 className="rt-swap__answer">{r.answer}</h3>
                <p className="rt-swap__body">{r.body}</p>
              </li>
            ))}
          </ul>
          <p className="rt-swap__health">
            <Icon name="leaf" />
            <span><b>{c.health.strong}</b> {c.health.text}</span>
          </p>
        </div>
      </div>
    </Section>
  );
}
