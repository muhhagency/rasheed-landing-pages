import type { Metadata } from "next";
import { HubScreen } from "@/components/v2/hub/HubScreen";
import { HUB_LAYOUT } from "../../page";
import { HUB_TITLE } from "@/content/v2/hub";

// Review-only preview of the hub with one line per audience in place of the
// stats. Not linked anywhere, not in the sitemap, and kept out of search
// results. Delete this folder once the client has decided.
export const metadata: Metadata = {
  title: `${HUB_TITLE} (preview: audiences)`,
  robots: { index: false, follow: false },
};

export default function HubAudiencesPreview() {
  return <HubScreen layout={HUB_LAYOUT} strip="audiences" />;
}
