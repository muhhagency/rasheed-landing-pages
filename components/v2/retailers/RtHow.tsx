import { Badge } from "@/components/v2/ui/Badge";
import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_HOW } from "@/content/v2/retailersNew";
import { RtTwoTone } from "./RtTwoTone";

export function RtHow({ content: c }: { content: typeof RN_HOW }) {
  return (
    <Section id="how" tone="raised" labelledBy="rt-how" className="rt-till">
      <div className="v2-split--head">
        <div>
          <Badge icon="plug">{c.badge}</Badge>
          <RtTwoTone id="rt-how" lines={c.h2} />
        </div>
        <p className="rt-intro">{c.intro}</p>
      </div>
      <div className="rt-till__stage rt-till__stage--cafe">
        <div className="rt-till__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} loading="lazy" />
          <div className="rt-till__fade" aria-hidden="true" />
        </div>
        <ol className="rt-till__steps">
          {c.steps.map((s, i) => (
            <li key={s.title}>
              <span className="rt-num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="rt-till__title">{s.title}</h3>
                <p className="rt-till__body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="rt-chip rt-till__note">
          <span className="rt-chip__icon"><Icon name={c.note.icon} /></span>
          <span><b>{c.note.strong}</b> {c.note.text}</span>
        </p>
      </div>
    </Section>
  );
}
