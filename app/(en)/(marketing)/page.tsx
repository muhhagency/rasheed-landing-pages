import type { Metadata } from "next";
import { HubScreen, type HubStrip } from "@/components/v2/hub/HubScreen";
import { HUB_TITLE, HUB_DESCRIPTION } from "@/content/v2/hub";

export const metadata: Metadata = {
  title: HUB_TITLE,
  description: HUB_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: HUB_TITLE, description: HUB_DESCRIPTION, url: "/" },
};

// Hub layout. "fullscreen": the video fills the screen behind the text.
// "panel": the video sits in a rounded panel beside the text.
export const HUB_LAYOUT: "fullscreen" | "panel" = "fullscreen";
// What sits above the footer: "stats", "audiences" (one line per audience) or
// "none" (Website Comments V 1.0). Review previews: /preview/hub-no-stats and
// /preview/hub-audiences.
const HUB_STRIP: HubStrip = "stats";

// Hub (`/`).
export default function HubPage() {
  return <HubScreen layout={HUB_LAYOUT} strip={HUB_STRIP} />;
}
