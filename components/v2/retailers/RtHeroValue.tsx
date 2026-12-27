import { Badge } from "@/components/v2/ui/Badge";
import { Button } from "@/components/v2/ui/Button";
import { Icon } from "@/components/v2/ui/Icon";
import { Marquee } from "@/components/v2/ui/Marquee";
import type { RN_HERO } from "@/content/v2/retailersNew";

export function RtHeroValue({ content: c }: { content: typeof RN_HERO }) {
  return (
    <section className="rt-hero rt-hero--value" aria-labelledby="rt-hero">
      <div className="rt-hero__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="rt-hero__img" src={c.image.src} srcSet={c.image.srcSet} sizes="(max-width: 900px) 100vw, 70vw" alt={c.image.alt} width={c.image.width} height={c.image.height} fetchPriority="high" />
        <div className="rt-hero__fade" aria-hidden="true" />
        <div className="rt-hero__scrim" aria-hidden="true" />
      </div>
      <div className="v2-container rt-hero__inner">
        <div className="rt-hero__main">
          <Badge icon="store">{c.badge}</Badge>
          <h1 id="rt-hero" className="v2-h1 rt-two">
            <span>{c.h1[0]}</span> <span className="rt-two__accent">{c.h1[1]}</span>
          </h1>
          <p className="rt-hero__lead">{c.lead}</p>
          <ul className="rt-tags">
            {c.tags.map((t) => (
              <li key={t.label}><Icon name={t.icon} />{t.label}</li>
            ))}
          </ul>
          <div className="v2-btn-row v2-btn-row--stack rt-hero__ctas">
            {c.ctas.map((b, i) => (
              <Button key={b.label} href={b.href} icon={b.icon} external={b.external} variant={i === 0 ? "primary" : "ghost"}>{b.label}</Button>
            ))}
          </div>
        </div>
        <div className="rt-partners">
          <p className="rt-partners__head">
            <span className="rt-partners__title">{c.partners.title}</span>
            <span className="rt-partners__note">{c.partners.note}</span>
          </p>
          <Marquee
            label={c.partners.label}
            pauseLabel={c.partners.pauseLabel}
            playLabel={c.partners.playLabel}
            variant="logos"
            seconds={40}
            items={c.partners.logos.map((l, i) => (
              <span key={l} className={`rt-logo rt-logo--${i}`} lang="en" dir="ltr">{l}</span>
            ))}
          />
        </div>
      </div>
    </section>
  );
}
