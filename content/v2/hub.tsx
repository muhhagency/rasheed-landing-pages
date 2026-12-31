import type { IconName } from "@/components/v2/ui/Icon";
import { TapCeipt } from "@/components/ui/TapCeipt";

// Hub (`/`) content. Copy is verbatim from the approved canvas (Main + Mobile).
// Where desktop and mobile differ, both strings are kept and the page shows
// the right one per breakpoint.

export type HubCta = { label: string; href: string; variant: "primary" | "ghost"; icon: IconName };

export const HUB_TITLE = "Rasheed: Hand over receipts without the thermal roll";

// Plain-text version of the hero lead, for metadata.
export const HUB_DESCRIPTION =
  "TapCeipt delivers instant, itemized digital receipts with a single tap, bringing a modern, healthier shopping experience that cuts paper waste and checkout friction.";

export const HUB = {
  logoAlt: "Rasheed",
  // Hub video control names, for assistive tech.
  pauseLabel: "Pause background video",
  playLabel: "Play background video",
  heroAlt: "A customer taps a phone on the TapCeipt device at a cafe counter",
  // Panel layout only: chip over the video panel. Draft copy (owner to approve);
  // the words are the ones printed on the TapCeipt device.
  panelChip: "Tap for receipt",
  badge: "Zero-paper checkout",
  // Eyebrow, headline and lead: client's Router Page note (31 Dec 2026).
  headline: {
    label: "Hand over receipts without the thermal roll.",
    lines: ["Hand over receipts", "without the thermal roll."],
  },
  lead: <><TapCeipt /> delivers instant, itemized digital receipts with a single tap, bringing a modern, healthier shopping experience that cuts paper waste and checkout friction.</>,
  ctaLabel: "Choose your Rasheed",
  ctas: [
    { label: "For individuals", href: "/app", variant: "primary", icon: "arrowRight" },
    { label: "For retailers", href: "/for-retailers", variant: "ghost", icon: "arrowRight" },
    { label: "For corporates", href: "/for-corporates", variant: "ghost", icon: "arrowRight" },
  ] as HubCta[],
  // Review preview (/preview/hub-audiences): one line per audience in place of
  // the stats. Each line is that page's own hero headline.
  audiences: {
    label: "Who Rasheed is for",
    items: [
      { icon: "user", title: "Individuals", text: "Keep all your expenses in a private diary that stays on your phone.", href: "/app" },
      { icon: "store", title: "Retailers", text: "Every checkout, a customer moment.", href: "/for-retailers" },
      { icon: "building", title: "Corporates", text: "Team spending, without the paperwork.", href: "/for-corporates" },
    ] as { icon: IconName; title: string; text: string; href: string }[],
  },
  statsLabel: "Rasheed in numbers",
  stats: [
    { value: "[000K+]", label: "People using Rasheed" },
    { value: "[0.0M+]", label: "Receipts captured" },
    {
      value: "[000+]",
      label: <><TapCeipt /> devices<span className="hub-desk-only"> at checkouts</span></>,
    },
    { value: "[00K kg]", label: "Receipt paper saved", accent: true },
  ],
};
