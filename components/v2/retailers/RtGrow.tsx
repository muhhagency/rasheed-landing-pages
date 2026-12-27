import { Badge } from "@/components/v2/ui/Badge";
import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_GROW } from "@/content/v2/retailersNew";
import { RtTwoTone } from "./RtTwoTone";

// Receipt ads, rewards and store points: one card each, with its app screen
// rising from the card's lower edge.
export function RtGrow({ content: c }: { content: typeof RN_GROW }) {
  return (
    <Section id="grow" tone="deep" labelledBy="rt-grow" className="rt-grow">
      <div className="v2-split--head">
        <div>
          <Badge icon="megaphone">{c.badge}</Badge>
          <RtTwoTone id="rt-grow" lines={c.h2} />
        </div>
        <p className="rt-intro">{c.intro}</p>
      </div>
      <ul className="rt-grow__grid">
        {c.cards.map((k) => (
          <li key={k.title} className="rt-grow__card">
            <span className="rt-pair__icon rt-pair__icon--answer"><Icon name={k.icon} /></span>
            <h3 className="rt-grow__title">{k.title}</h3>
            <p className="rt-grow__body">{k.body}</p>
            <div className="rt-grow__stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={k.phone.src} alt={k.phone.alt} width={616} height={1256} loading="lazy" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
