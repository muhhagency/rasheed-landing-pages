import type { IconName } from "@/components/v2/ui/Icon";
import { TapCeipt } from "@/components/ui/TapCeipt";

// Hub (`/`) content. Copy is verbatim from the approved canvas (Main + Mobile).
// Where desktop and mobile differ, both strings are kept and the page shows
// the right one per breakpoint.

export type HubCta = { label: string; href: string; variant: "primary" | "ghost"; icon: IconName };

export const HUB_TITLE = "Rasheed: Get your receipt into your Pocket with a single tap";

// Plain-text version of the hero lead, for metadata.
export const HUB_DESCRIPTION =
  "Now Rasheed features TapCeipt technology to enhance your expense logging experience. Just tap your phone on a TapCeipt device at checkout and the receipt goes directly into the proper Pocket, categorized and organized. Built for individuals and stores.";

export const HUB = {
  logoAlt: "Rasheed",
  // Hub video control names, for assistive tech.
  pauseLabel: "Pause background video",
  playLabel: "Play background video",
  heroAlt: "A customer taps a phone on the TapCeipt device at a cafe counter",
  // Panel layout only: chip over the video panel. Draft copy (owner to approve);
  // the words are the ones printed on the TapCeipt device.
  panelChip: "Tap for receipt",
  badge: "The paperless receipt",
  // Headline and lead: Website Comments V 1.0 (Dec 2026), client wording with
  // spelling and grammar fixed.
  headline: {
    label: "Get your receipt into your Pocket with a single tap.",
    // The non-breaking space keeps "your Pocket" together on phones.
    lines: ["Get your receipt into your\u00a0Pocket", "with a single tap."],
  },
  lead: <>Now Rasheed features <TapCeipt /> technology to enhance your expense logging experience. Just tap your phone on a <TapCeipt /> device at checkout and the receipt goes directly into the proper Pocket, categorized and organized. Built for individuals and stores.</>,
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
