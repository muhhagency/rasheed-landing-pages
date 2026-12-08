import type { SH_FLIP } from "@/content/v2/shoppers";
import { Badge } from "@/components/v2/ui/Badge";
import { Section } from "@/components/v2/ui/Section";

// The flip: heading and lead beside two phones. The front one plays the app's
// flip as the section scrolls in; behind it, a lucky receipt's back.
export function ShFlip({ content: c }: { content: typeof SH_FLIP }) {
  return (
    <Section id={c.id} tone="raised" labelledBy="sh-flip" className="sh-flip">
      <div className="sh-flip__head">
        <div>
          <Badge icon={c.badge.icon}>{c.badge.label}</Badge>
          <h2 id="sh-flip" className="v2-h2">{c.title}</h2>
          <p className="sh-flip__lead">{c.lead}</p>
        </div>
        {/* Ready to flip, flipping, reward: shown one after another as the
            section scrolls in (shoppers.css MOTION); at rest, the reward. */}
        <div className="sh-flip__art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="sh-flip__lucky" src={c.lucky.src} width={616} height={1256} alt={c.lucky.alt} loading="lazy" />
          <div className="sh-flip__phone" role="img" aria-label={c.phone.label}>
            {c.phone.shots.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} width={616} height={1256} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
