import { SkipLink } from "@/components/layout/SkipLink";
import { HubMedia } from "./HubMedia";
import { HubPanel } from "./HubPanel";
import { HubHeader } from "./HubHeader";
import { HubHero } from "./HubHero";
import { HubStats } from "./HubStats";
import { SiteFooter } from "@/components/v2/layout/SiteFooter";
import { HUB } from "@/content/v2/hub";

// The hub screen: one full-viewport hero that routes to the three audiences,
// with its own minimal shell (no PageShell). Rendered by `/` and by the
// review-only preview at /preview/hub-no-stats.
// layout "fullscreen": the video fills the screen behind the text.
// layout "panel": the video sits in a rounded panel beside the text.
export function HubScreen({ layout, stats }: { layout: "fullscreen" | "panel"; stats: boolean }) {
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
    <div className={`tone-stage hub hub--${layout}`}>
      <SkipLink />
      {layout === "fullscreen" && <HubMedia alt={HUB.heroAlt} />}
      <div className="hub-frame">
        <HubHeader logoAlt={HUB.logoAlt} pauseLabel={HUB.pauseLabel} playLabel={HUB.playLabel} />
        {layout === "fullscreen" ? hero : (
          <div className="hub-body">
            {hero}
            <HubPanel alt={HUB.heroAlt} chip={HUB.panelChip} />
          </div>
        )}
        {stats && <HubStats label={HUB.statsLabel} items={HUB.stats} />}
        <SiteFooter />
      </div>
    </div>
  );
}
