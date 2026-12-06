import type { IconName } from "@/components/v2/ui/Icon";
import { TapCeipt } from "@/components/ui/TapCeipt";
import { CONTACT } from "@/components/v2/layout/contact";

// Hub (`/`) content. Copy is verbatim from the approved canvas (Main + Mobile).
// Where desktop and mobile differ, both strings are kept and the page shows
// the right one per breakpoint.

export type HubCta = { label: string; href: string; variant: "primary" | "ghost"; icon: IconName };

export const HUB_TITLE = "Rasheed: One tap. Every receipt.";

// Plain-text version of the hero lead, for metadata.
export const HUB_DESCRIPTION =
  "Rasheed now features TapCeipt contactless technology. Tap your phone on a TapCeipt device at checkout and your receipt goes straight into Rasheed, even offline. Logging your expenses has never been easier.";

export const HUB = {
  logoAlt: "Rasheed",
  // Hub video control (header) and footer nav names, for assistive tech.
  pauseLabel: "Pause background video",
  playLabel: "Play background video",
  heroAlt: "A customer taps a phone on the TapCeipt device at a cafe counter",
  // Panel layout only: chip over the video panel. Draft copy (owner to approve);
  // the words are the ones printed on the TapCeipt device.
  panelChip: "Tap for receipt",
  news: {
    href: "/news",
    tag: "New",
    desktop: <><TapCeipt /> now sends a PDF receipt to every phone</>,
    mobile: "PDF receipts for every phone",
  },
  badge: "The paperless receipt",
  // Owner review (Dec 2026): the client's text, tightened and approved by the owner.
  headline: {
    label: "Healthy, paperless, digital receipts. One tap, no internet needed.",
    lines: ["Healthy, paperless, digital receipts.", "One tap, no internet needed."],
  },
  lead: <>Rasheed now features <TapCeipt /> contactless technology. Tap your phone on a <TapCeipt /> device at checkout and your receipt goes straight into Rasheed, even offline. Logging your expenses has never been easier.</>,
  ctaLabel: "Choose your Rasheed",
  ctas: [
    { label: "For shoppers", href: "/app", variant: "primary", icon: "arrowRight" },
    { label: "For retailers", href: "/for-retailers", variant: "ghost", icon: "arrowRight" },
    { label: "For corporates", href: "/for-corporates", variant: "ghost", icon: "arrowRight" },
  ] as HubCta[],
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
  footer: {
    copyright: "© Rasheed 2026",
    navLabel: "Footer",
    // mobileHidden: links the Mobile canvas leaves out of its slim footer.
    links: [
      { label: "News", href: "/news" },
      { label: "Support", href: `mailto:${CONTACT.infoEmail}?subject=Support`, mobileHidden: true },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: CONTACT.infoEmail, href: `mailto:${CONTACT.infoEmail}`, mobileHidden: true },
    ],
  },
};
