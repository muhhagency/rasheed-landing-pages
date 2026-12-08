import type { Metadata } from "next";
import { SkipLink } from "@/components/layout/SkipLink";
import { HubMedia } from "@/components/v2/hub/HubMedia";
import { HubPanel } from "@/components/v2/hub/HubPanel";
import { HubHeader } from "@/components/v2/hub/HubHeader";
import { HubHero } from "@/components/v2/hub/HubHero";
import { HubStats } from "@/components/v2/hub/HubStats";
import { SiteFooter } from "@/components/v2/layout/SiteFooter";
import { HUB, HUB_TITLE, HUB_DESCRIPTION } from "@/content/v2/hub";

export const metadata: Metadata = {
  title: HUB_TITLE,
  description: HUB_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: HUB_TITLE, description: HUB_DESCRIPTION, url: "/" },
};

// Hub layout. "fullscreen": the video fills the screen behind the text.
// "panel" (chosen by the owner, Dec 2026): the video sits in a rounded panel beside the text.
const HUB_LAYOUT: "fullscreen" | "panel" = "fullscreen";
// Website Comments V 1.0: a version without the stats row. Set false to hide it.
const HUB_STATS = true;

// Hub (`/`): one full-viewport hero that routes to the three audiences.
// It renders its own minimal shell (no PageShell).
export default function HubPage() {
  const hero = (
    <HubHero
      badge={HUB.badge}
      headline={HUB.headline}
      lead={HUB.lead}
      ctaLabel={HUB.ctaLabel}
      ctas={HUB.ctas}
    />
  );
  return (
    <div className={`tone-stage hub hub--${HUB_LAYOUT}`}>
      <SkipLink />
      {HUB_LAYOUT === "fullscreen" && <HubMedia alt={HUB.heroAlt} />}
      <div className="hub-frame">
        <HubHeader logoAlt={HUB.logoAlt} pauseLabel={HUB.pauseLabel} playLabel={HUB.playLabel} />
        {HUB_LAYOUT === "fullscreen" ? hero : (
          <div className="hub-body">
            {hero}
            <HubPanel alt={HUB.heroAlt} chip={HUB.panelChip} />
          </div>
        )}
        {HUB_STATS && <HubStats label={HUB.statsLabel} items={HUB.stats} />}
        <SiteFooter />
      </div>
    </div>
  );
}
