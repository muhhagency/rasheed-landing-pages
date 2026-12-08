import { Button } from "@/components/v2/ui/Button";
import type { HubCta } from "@/content/v2/hub";

export function HubHero({ badge, headline, lead, ctaLabel, ctas }: {
  badge: string;
  headline: { label: string; lines: string[] };
  lead: React.ReactNode;
  ctaLabel: string;
  ctas: HubCta[];
}) {
  return (
    <main id="main" className="hub-main">
      <p className="hub-kicker">{badge}</p>
      <h1 className="v2-h1 hub-h1">
        {headline.lines.map((l) => <span key={l} className="hub-h1__line">{l}</span>)}
      </h1>
      <p className="hub-lead">{lead}</p>
      <nav aria-label={ctaLabel} className="hub-ctas">
        {ctas.map((c) => (
          <Button key={c.href} href={c.href} variant={c.variant} iconEnd={c.icon}>{c.label}</Button>
        ))}
      </nav>
    </main>
  );
}
