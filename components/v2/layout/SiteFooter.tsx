import Link from "next/link";
import { SOCIALS } from "@/components/layout/SocialIcons";
import { localePath, UI, type Locale } from "@/components/v2/i18n";
import { CONTACT } from "./contact";

// The one footer for every page, the hub included: logo and slogan, then the
// slim row from the hub (copyright, links, socials). The hub drops the band
// background and padding in hub.css so it sits inside its full-screen frame.
export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const t = UI[locale];
  const f = t.footer;
  // desk: links the Mobile canvas leaves out of its slim footer.
  const links = [
    { label: t.nav.news, href: localePath(locale, "/news") },
    { label: f.support, href: `mailto:${CONTACT.infoEmail}?subject=Support`, desk: true },
    { label: f.privacy, href: "/privacy" },
    { label: f.terms, href: "/terms" },
    { label: CONTACT.infoEmail, href: `mailto:${CONTACT.infoEmail}`, desk: true },
  ];
  return (
    <footer className="v2-footer">
      <div className="v2-container">
        <div className="v2-footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/v2/logo-dark-clean.svg" alt={t.logoAlt} width={123} height={40} />
          <p className="v2-footer__tag">{f.tag}</p>
        </div>
        <div className="v2-footer__row">
          <span className="v2-footer__copy">{f.copyright}</span>
          <nav aria-label={f.navLabel} className="v2-footer__nav">
            {links.map((l) => {
              const cls = l.desk ? "v2-footer__desk-only" : undefined;
              return l.href.startsWith("/") ? (
                <Link key={l.label} href={l.href} className={cls}>{l.label}</Link>
              ) : (
                <a key={l.label} href={l.href} className={cls}>{l.label}</a>
              );
            })}
          </nav>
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
