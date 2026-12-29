import { Badge } from "@/components/v2/ui/Badge";
import { Checks } from "@/components/v2/ui/Checks";
import { Section } from "@/components/v2/ui/Section";
import type { RN_GROW } from "@/content/v2/retailersNew";
import { RtTwoTone } from "./RtTwoTone";

// The receipt ad leads; rewards and store points sit beside it.
export function RtGrow({ content: c }: { content: typeof RN_GROW }) {
  return (
    <Section id="grow" tone="deep" labelledBy="rt-grow" className="rt-grow">
      <Badge icon="megaphone">{c.badge}</Badge>
      <RtTwoTone id="rt-grow" lines={c.h2} plain />
      <div className="rt-grow__grid">
        <article className="rt-grow__card rt-grow__card--ad">
          <div className="rt-grow__text">
            <h3 className="rt-grow__title rt-grow__title--lg">{c.ad.title}</h3>
            <p className="rt-grow__body">{c.ad.body}</p>
            <Checks items={c.ad.points} />
          </div>
          <div className="rt-grow__adphone">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.ad.phone.src} alt={c.ad.phone.alt} width={616} height={1256} loading="lazy" />
            <span className="rt-ad__pulse" aria-hidden="true" />
            <span className="rt-ad__pill rt-grow__tag" aria-hidden="true">{c.ad.tag}</span>
          </div>
        </article>
        {c.cards.map((k) => (
          <article key={k.title} className="rt-grow__card rt-grow__card--side">
            <div className="rt-grow__text">
              <h3 className="rt-grow__title">{k.title}</h3>
              <p className="rt-grow__body">{k.body}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rt-grow__phone" src={k.phone.src} alt={k.phone.alt} width={616} height={1256} loading="lazy" />
          </article>
        ))}
      </div>
    </Section>
  );
}
