import { Button } from "@/components/v2/ui/Button";
import { Icon } from "@/components/v2/ui/Icon";
import { Marquee } from "@/components/v2/ui/Marquee";
import type { RN_HERO } from "@/content/v2/retailersNew";

export function RtHeroValue({ content: c }: { content: typeof RN_HERO }) {
  return (
    <section className="rt-hero rt-hero--value" aria-labelledby="rt-hero">
      <div className="rt-hero__media">
        <picture>
          <source media="(max-width: 900px)" srcSet={c.image.smallSrcSet} sizes="130vw" />
          <img className="rt-hero__img" src={c.image.src} srcSet={c.image.srcSet} sizes="(max-width: 1439px) 121vw, 2163px" alt={c.image.alt} width={c.image.width} height={c.image.height} fetchPriority="high" />
        </picture>
        <div className="rt-hero__fade" aria-hidden="true" />
        <div className="rt-hero__scrim" aria-hidden="true" />
      </div>
      <div className="v2-container rt-hero__inner">
        <div className="rt-hero__main">
          <p className="rt-eyebrow">{c.badge}</p>
          <h1 id="rt-hero" className="v2-h1 rt-hero__title">
            <span>{c.h1[0]}</span> <span>{c.h1[1]}</span>
          </h1>
          <p className="rt-hero__lead">{c.lead}</p>
          <div className="v2-btn-row v2-btn-row--stack rt-hero__ctas">
            {c.ctas.map((b, i) => (
              <Button key={b.label} href={b.href} icon={b.icon} iconEnd={b.iconEnd} external={b.external} variant={i === 0 ? "primary" : "ghost"}>{b.label}</Button>
            ))}
          </div>
          <p className="rt-hero__proof"><Icon name="checkCircle" />{c.compliance}</p>
        </div>
      </div>
      <div className="rt-trust">
        <div className="v2-container rt-trust__row">
          <p className="rt-trust__title">{c.trust.title} <span className="rt-trust__note">{c.trust.note}</span></p>
          <Marquee
            label={c.trust.label}
            variant="logos"
            seconds={32}
            items={c.trust.logos.map((l, i) => <span key={l} className={`rt-trust__logo rt-trust__logo--${i}`}>{l}</span>)}
          />
        </div>
      </div>
    </section>
  );
}
