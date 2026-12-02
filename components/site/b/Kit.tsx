import Image from "next/image";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

// Direction B building blocks: dark stage, light sheet, one card style.
// Every page is assembled from these, so the pages stay consistent.

/** Decorative art exported from Figma ("v2.1 · Landing · direction B"). */
export const ART = {
  hubHero: { src: "/v21/hub-hero.webp", w: 2668, h: 980 },
  consumerHero: { src: "/v21/consumer-hero.webp", w: 1216, h: 1258 },
  retailerHero: { src: "/v21/retailer-hero.webp", w: 1356, h: 1297 },
  corporateHero: { src: "/v21/corporate-hero.webp", w: 1402, h: 1098 },
  doorYou: { src: "/v21/door-you.webp", w: 810, h: 496 },
  doorRetail: { src: "/v21/door-retail.webp", w: 810, h: 496 },
  doorCorp: { src: "/v21/door-corp.webp", w: 810, h: 496 },
  station1: { src: "/v21/station-1.webp", w: 760, h: 640 },
  station2: { src: "/v21/station-2.webp", w: 760, h: 640 },
  station3: { src: "/v21/station-3.webp", w: 760, h: 640 },
  pocketPersonal: { src: "/v21/pocket-personal.webp", w: 811, h: 596 },
  pocketShared: { src: "/v21/pocket-shared.webp", w: 811, h: 596 },
  pocketFallah: { src: "/v21/pocket-fallah.webp", w: 811, h: 596 },
  greenScore: { src: "/v21/green-score.webp", w: 1248, h: 616 },
  offersHub: { src: "/v21/offers-hub.webp", w: 1248, h: 616 },
  cabinet: { src: "/v21/cabinet.webp", w: 2560, h: 888 },
  retailPortal: { src: "/v21/retail-portal.webp", w: 2560, h: 1168 },
  loyalty: { src: "/v21/loyalty.webp", w: 2560, h: 656 },
  teamPocket: { src: "/v21/team-pocket.webp", w: 2560, h: 888 },
  corpPortal: { src: "/v21/corp-portal.webp", w: 2560, h: 1168 },
  reports: { src: "/v21/reports.webp", w: 2560, h: 728 },
} as const;
export type Art = (typeof ART)[keyof typeof ART];

export function Pic({ art, alt, priority, className }: { art: Art; alt: string; priority?: boolean; className?: string }) {
  return <Image src={art.src} width={art.w} height={art.h} alt={alt} priority={priority} className={className} />;
}

export function Stage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`b-stage ${className}`}>
      <span className="b-ring b-ring--a" aria-hidden="true" />
      <span className="b-ring b-ring--b" aria-hidden="true" />
      <div className="b-wrap b-stage__in">{children}</div>
    </section>
  );
}

export function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="b-sheet">
      <span className="b-grab" aria-hidden="true" />
      {children}
    </div>
  );
}

export function SecHead({ kicker, title, body, id }: { kicker?: ReactNode; title: ReactNode; body?: ReactNode; id?: string }) {
  return (
    <header className="b-head" id={id}>
      {kicker ? <p className="b-kicker">{kicker}</p> : null}
      <h2 className="b-h2">{title}</h2>
      {body ? <p className="b-lead">{body}</p> : null}
    </header>
  );
}

export function Badge({ name, ring = true }: { name: IconName; ring?: boolean }) {
  return (
    <span className={`b-badge${ring ? " b-badge--ring" : ""}`} aria-hidden="true">
      <Icon name={name} />
    </span>
  );
}

/** Icon in mint rings, for cards without a picture. */
export function Orbit({ name }: { name: IconName }) {
  return (
    <span className="b-orbit" aria-hidden="true">
      <Badge name={name} ring={false} />
    </span>
  );
}

export function Num({ n }: { n: number }) {
  return (
    <span className="b-num" aria-hidden="true">
      {n}
    </span>
  );
}

type CardProps = {
  art?: Art;
  artAlt?: string;
  visual?: ReactNode;
  icon?: IconName;
  kicker?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  cta?: ReactNode;
  href?: string;
  short?: boolean;
};

/** The one card: dark top with art, light sheet with text, mint badge. */
export function Card({ art, artAlt = "", visual, icon, kicker, title, body, cta, href, short }: CardProps) {
  const inner = (
    <>
      <div className={`b-card__top${art ? " b-card__top--art" : ""}${short ? " b-card__top--short" : ""}`}>
        {art ? <Pic art={art} alt={artAlt} /> : visual}
      </div>
      <div className="b-card__sheet">
        <span className="b-grab b-grab--sm" aria-hidden="true" />
        {icon ? <Badge name={icon} /> : null}
        {kicker ? <p className="b-card__kicker">{kicker}</p> : null}
        <h3 className="b-card__title">{title}</h3>
        {body ? <p className="b-card__body">{body}</p> : null}
        {cta ? <span className="b-card__cta">{cta} <span aria-hidden="true">→</span></span> : null}
      </div>
    </>
  );
  return href ? (
    <a href={href} className="b-card b-card--link ui-focusable">
      {inner}
    </a>
  ) : (
    <article className="b-card">{inner}</article>
  );
}

/** A picture-only card (portal previews, photos). */
export function Panel({ art, alt, icon, label }: { art: Art; alt: string; icon?: IconName; label?: string }) {
  return (
    <figure className="b-panel">
      <Pic art={art} alt={alt} />
      {icon ? <Badge name={icon} /> : null}
      {label ? <figcaption className="b-panel__label">{label}</figcaption> : null}
    </figure>
  );
}

export function Grid({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 | 4 }) {
  return <div className={`b-grid b-grid--${cols}`}>{children}</div>;
}

const TRUST: [IconName, string][] = [
  ["shield", "KSA data protection"],
  ["lock", "Bank-grade encryption"],
  ["plant", "Aligned with Vision 2030 & Saudi Green Initiative"],
  ["eye", "No data selling"],
  ["user", "Guest-first — try before you sign up"],
];

/** The five trust points, tucked into a pocket. */
export function TrustPocket() {
  return (
    <section className="b-trust" aria-label="Trust">
      <svg className="b-trust__lip" viewBox="0 0 1280 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 0C256 0 282 70 640 70C998 70 1024 0 1280 0V70H0Z" fill="currentColor" />
      </svg>
      <ul className="b-trust__list">
        {TRUST.map(([icon, label]) => (
          <li key={label}>
            <Badge name={icon} ring={false} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Closing({ title, body, children, id }: { title: ReactNode; body: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section className="b-closing" id={id}>
      <span className="b-ring b-ring--a" aria-hidden="true" />
      <h2>{title}</h2>
      <p>{body}</p>
      <div className="b-actions b-actions--center">{children}</div>
    </section>
  );
}

export function Faq({ items }: { items: { q: ReactNode; a: ReactNode }[] }) {
  return (
    <div className="b-faq">
      {items.map((item, i) => (
        <details key={i} className="b-faq__item" open={i === 0}>
          <summary className="ui-focusable">
            <span>{item.q}</span>
            <span className="b-faq__sign" aria-hidden="true" />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
