import type { Metadata } from "next";
import { RtHeroValue } from "@/components/v2/retailers/RtHeroValue";
import { RtPairs } from "@/components/v2/retailers/RtPairs";
import { RtHow } from "@/components/v2/retailers/RtHow";
import { RtCompare } from "@/components/v2/retailers/RtCompare";
import { RtGrow } from "@/components/v2/retailers/RtGrow";
import { RtPortal } from "@/components/v2/retailers/RtPortal";
import { RtRoles } from "@/components/v2/retailers/RtRoles";
import { RtProof } from "@/components/v2/retailers/RtProof";
import { RtFaq } from "@/components/v2/retailers/RtFaq";
import { RtCta } from "@/components/v2/retailers/RtCta";
import { RT_CTA, RT_META, RT_PROOF } from "@/content/v2/retailers";
import { RN_COMPARE, RN_FAQ, RN_GROW, RN_HERO, RN_HOW, RN_PAIRS, RN_PORTAL, RN_ROLES } from "@/content/v2/retailersNew";

// Review-only: the new Retailers page, to compare with /for-retailers. Not
// linked, not in the sitemap, kept out of search. Once the owner decides,
// move it to /for-retailers (and drop the old sections) or delete it.
export const metadata: Metadata = {
  title: `${RT_META.title} (preview: new page)`,
  robots: { index: false, follow: false },
};

export default function RetailersNewPreview() {
  return (
    <>
      <RtHeroValue content={RN_HERO} />
      <RtPairs content={RN_PAIRS} />
      <RtHow content={RN_HOW} />
      <RtCompare content={RN_COMPARE} />
      <RtGrow content={RN_GROW} />
      <RtPortal content={RN_PORTAL} />
      <RtRoles content={RN_ROLES} />
      <RtProof content={RT_PROOF} />
      <RtFaq content={RN_FAQ} />
      <RtCta content={RT_CTA} />
    </>
  );
}
