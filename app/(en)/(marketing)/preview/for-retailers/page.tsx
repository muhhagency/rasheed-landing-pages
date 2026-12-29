import type { Metadata } from "next";
import { RtHeroValue } from "@/components/v2/retailers/RtHeroValue";
import { RtSwap } from "@/components/v2/retailers/RtSwap";
import { RtHow } from "@/components/v2/retailers/RtHow";
import { RtCompare } from "@/components/v2/retailers/RtCompare";
import { RtGrow } from "@/components/v2/retailers/RtGrow";
import { RtPortal } from "@/components/v2/retailers/RtPortal";
import { RtBand } from "@/components/v2/retailers/RtBand";
import { RtRoles } from "@/components/v2/retailers/RtRoles";
import { RtProof } from "@/components/v2/retailers/RtProof";
import { RtFaq } from "@/components/v2/retailers/RtFaq";
import { RtClose } from "@/components/v2/retailers/RtClose";
import { RT_META } from "@/content/v2/retailers";
import { RN_BAND, RN_CLOSE, RN_COMPARE, RN_FAQ, RN_GROW, RN_HERO, RN_HOW, RN_PORTAL, RN_PROOF, RN_ROLES, RN_SWAP } from "@/content/v2/retailersNew";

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
      <RtSwap content={RN_SWAP} />
      <RtHow content={RN_HOW} />
      <RtCompare content={RN_COMPARE} />
      <RtGrow content={RN_GROW} />
      <RtPortal content={RN_PORTAL} />
      <RtBand content={RN_BAND} />
      <RtRoles content={RN_ROLES} />
      <RtProof content={RN_PROOF} />
      <RtFaq content={RN_FAQ} />
      <RtClose content={RN_CLOSE} />
    </div>
  );
}
