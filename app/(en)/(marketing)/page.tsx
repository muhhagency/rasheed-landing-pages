import type { Metadata } from "next";
import { HubScreen } from "@/components/v2/hub/HubScreen";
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
// Website Comments V 1.0: a version without the stats row. Set false to hide
// it. /preview/hub-no-stats always shows the hub without stats, for review.
const HUB_STATS = true;

// Hub (`/`).
export default function HubPage() {
  return <HubScreen layout={HUB_LAYOUT} stats={HUB_STATS} />;
}
