import Link from "next/link";
import { SOCIALS } from "@/components/layout/SocialIcons";
import { localePath, UI, type Locale } from "@/components/v2/i18n";
import { CONTACT } from "./contact";

// The one footer for every page, the hub included: a single thin row with the
// logo and slogan, the links, then copyright and socials. The hub drops the
// band background in hub.css so it sits inside its full-screen frame.
export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const t = UI[locale];
  const f = t.footer;
  // hide: where a link drops out so the row stays on one line (wide: under
  // 1180px, desk: on phones, as in the Mobile canvas).
  const links: { label: string; href: string; hide?: "desk" | "wide" }[] = [
    { label: t.nav.news, href: localePath(locale, "/news") },
    { label: f.support, href: `mailto:${CONTACT.infoEmail}?subject=Support`, hide: "desk" },
    { label: f.privacy, href: "/privacy" },
    { label: f.terms, href: "/terms" },
    { label: CONTACT.infoEmail, href: `mailto:${CONTACT.infoEmail}`, hide: "wide" },
  ];
  return (
    <footer className="v2-footer">
      <div className="v2-container v2-footer__row">
        <div className="v2-footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/v2/logo-dark-clean.svg" alt={t.logoAlt} width={123} height={40} />
          <p className="v2-footer__tag">{f.tag}</p>
        </div>
        <nav aria-label={f.navLabel} className="v2-footer__nav">
          {links.map((l) => {
            const cls = l.hide ? `v2-footer__${l.hide}-only` : undefined;
            return l.href.startsWith("/") ? (
              <Link key={l.label} href={l.href} className={cls}>{l.label}</Link>
            ) : (
              <a key={l.label} href={l.href} className={cls}>{l.label}</a>
            );
          })}
        </nav>
        <div className="v2-footer__end">
          <span className="v2-footer__copy">{f.copyright}</span>
          <div className="v2-footer__socials">
            {SOCIALS.map(({ key, label, href, Icon: S }) => (
              <a key={key} href={href} aria-label={f.socialOn(label)} target="_blank" rel="noopener noreferrer"><S /></a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
