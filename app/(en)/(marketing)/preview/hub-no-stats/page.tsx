import type { Metadata } from "next";
import { HubScreen } from "@/components/v2/hub/HubScreen";
import { HUB_LAYOUT } from "../../page";
import { HUB_TITLE } from "@/content/v2/hub";

// Review-only preview of the hub without the stats row (Website Comments
// V 1.0, item 9). Not linked anywhere, not in the sitemap, and kept out of
// search results. Delete this folder once the client has decided.
export const metadata: Metadata = {
  title: `${HUB_TITLE} (preview: no stats)`,
  robots: { index: false, follow: false },
};

export default function HubNoStatsPreview() {
  return <HubScreen layout={HUB_LAYOUT} stats={false} />;
}
