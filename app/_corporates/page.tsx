import type { Metadata } from "next";
import { HERO, PORTAL, WHY, POCKET, CONTROL, CAPTURE, REPORTS, ERP, HOW, NEWS, FAQ, CTA, META } from "@/content/v2/corporates";
import { CoHero } from "@/components/v2/corporates/CoHero";
import { WhySwitch } from "@/components/v2/corporates/WhySwitch";
import { BusinessPocket } from "@/components/v2/corporates/BusinessPocket";
import { Control } from "@/components/v2/corporates/Control";
import { Capture } from "@/components/v2/corporates/Capture";
import { Reports } from "@/components/v2/corporates/Reports";
import { ErpSync } from "@/components/v2/corporates/ErpSync";
import { HowItWorks } from "@/components/v2/corporates/HowItWorks";
import { NewsStrip } from "@/components/v2/corporates/NewsStrip";
import { CoFaq } from "@/components/v2/corporates/CoFaq";
import { FinalCta } from "@/components/v2/corporates/FinalCta";

export const metadata: Metadata = {
  title: META.title,
  description: META.description,
  alternates: { canonical: "/for-corporates" },
  openGraph: { title: META.title, description: META.description, url: "/for-corporates" },
};

// ARCHIVED (owner, 31 Dec 2026): a private folder, so /for-corporates is not
// built. To bring it back: move this folder to
// app/(en)/(marketing)/for-corporates, add "corporates" to NAV_KEYS in
// components/v2/layout/contact.ts, restore the corporates.css import in
// app/globals.css, the sitemap entry, and the "For corporates" button and
// audience line in content/v2/hub.tsx (see git history).
//
// The offer is app + portal only; the TapCeipt news and expo
// cards in the news strip are owner-approved.
export default function CorporatesPage() {
  return (
    <>
      <CoHero content={HERO} portal={PORTAL} />
      <WhySwitch content={WHY} />
      <BusinessPocket content={POCKET} />
      <Control content={CONTROL} portal={PORTAL} />
      <Capture content={CAPTURE} />
      <Reports content={REPORTS} />
      <ErpSync content={ERP} />
      <HowItWorks content={HOW} />
      <NewsStrip content={NEWS} />
      <CoFaq content={FAQ} />
      <FinalCta content={CTA} />
    </>
  );
}
