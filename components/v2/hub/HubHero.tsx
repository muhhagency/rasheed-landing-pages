import { Badge } from "@/components/v2/ui/Badge";
import { Button } from "@/components/v2/ui/Button";
import { HubNewsPill } from "./HubNewsPill";
import type { HubCta } from "@/content/v2/hub";

export function HubHero({ news, badge, headline, lead, ctaLabel, ctas }: {
  news: { href: string; tag: string; desktop: React.ReactNode; mobile: string };
  badge: string;
  headline: { label: string; lines: string[] };
  lead: React.ReactNode;
  ctaLabel: string;
  ctas: HubCta[];
}) {
  return (
    <main id="main" className="hub-main">
      <HubNewsPill {...news} />
      <Badge icon="leaf">{badge}</Badge>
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
