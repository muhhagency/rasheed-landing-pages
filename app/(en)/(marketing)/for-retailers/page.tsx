import type { Metadata } from "next";
import { RtHeroValue } from "@/components/v2/retailers/RtHeroValue";
import { RtPaperVs } from "@/components/v2/retailers/RtPaperVs";
import { RtTap } from "@/components/v2/retailers/RtTap";
import { RtPricing } from "@/components/v2/retailers/RtPricing";
import { RtCompare } from "@/components/v2/retailers/RtCompare";
import { RtEngage } from "@/components/v2/retailers/RtEngage";
import { RtPerks } from "@/components/v2/retailers/RtPerks";
import { RtFaq } from "@/components/v2/retailers/RtFaq";
import { RtCta } from "@/components/v2/retailers/RtCta";
import { RT_META } from "@/content/v2/retailers";
import { RN_CLOSE, RN_COMPARE, RN_ENGAGE, RN_FAQ, RN_HERO, RN_PAPERLESS, RN_PRICING, RN_REWARDS, RN_TAP } from "@/content/v2/retailersNew";

export const metadata: Metadata = {
  title: RT_META.title,
  description: RT_META.description,
  alternates: { canonical: "/for-retailers" },
  openGraph: { title: RT_META.title, description: RT_META.description, url: "/for-retailers" },
};

// Retailers page, following the client's design (31 Dec 2026). The page it
// replaced is archived in app/_retailers.
export default function RetailersPage() {
  return (
    <div className="rt-new">
      <RtHeroValue content={RN_HERO} />
      <RtPaperVs content={RN_PAPERLESS} />
      <RtTap content={RN_TAP} />
      <RtPricing content={RN_PRICING} />
      <RtCompare content={RN_COMPARE} />
      <RtEngage content={RN_ENGAGE} />
      <RtPerks content={RN_REWARDS} />
      <RtFaq content={RN_FAQ} />
      <RtCta content={RN_CLOSE} />
    </div>
  );
}
