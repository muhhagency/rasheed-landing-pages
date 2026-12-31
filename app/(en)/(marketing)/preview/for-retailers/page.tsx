import type { Metadata } from "next";
import { RtHeroValue } from "@/components/v2/retailers/RtHeroValue";
import { RtPaperVs } from "@/components/v2/retailers/RtPaperVs";
import { RtTap } from "@/components/v2/retailers/RtTap";
import { RtPricing } from "@/components/v2/retailers/RtPricing";
import { RtCompare } from "@/components/v2/retailers/RtCompare";
import { RtEngage } from "@/components/v2/retailers/RtEngage";
import { RtPerks } from "@/components/v2/retailers/RtPerks";
import { RtPortal } from "@/components/v2/retailers/RtPortal";
import { RtFaq } from "@/components/v2/retailers/RtFaq";
import { RtCta } from "@/components/v2/retailers/RtCta";
import { RT_META } from "@/content/v2/retailers";
import { RN_CLOSE, RN_COMPARE, RN_ENGAGE, RN_FAQ, RN_HERO, RN_PAPERLESS, RN_PORTAL, RN_PRICING, RN_REWARDS, RN_TAP } from "@/content/v2/retailersNew";

// Review-only: the new Retailers page, to compare with /for-retailers. Not
// linked, not in the sitemap, kept out of search. Once the owner decides,
// move it to /for-retailers (and drop the old sections) or delete it.
export const metadata: Metadata = {
  title: `${RT_META.title} (preview: new page)`,
  robots: { index: false, follow: false },
};

export default function RetailersNewPreview() {
  return (
    <div className="rt-new">
      <RtHeroValue content={RN_HERO} />
      <RtPaperVs content={RN_PAPERLESS} />
      <RtTap content={RN_TAP} />
      <RtPricing content={RN_PRICING} />
      <RtCompare content={RN_COMPARE} />
      <RtEngage content={RN_ENGAGE} />
      <RtPerks content={RN_REWARDS} />
      <RtPortal content={RN_PORTAL} />
      <RtFaq content={RN_FAQ} />
      <RtCta content={RN_CLOSE} />
    </div>
  );
}
