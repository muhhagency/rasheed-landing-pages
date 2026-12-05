import type { MetadataRoute } from "next";
import { ARABIC_LIVE } from "@/components/v2/i18n";

const SITE_URL = "https://rasheedapp.com";

// Required by `output: "export"` — the sitemap is emitted at build time.
export const dynamic = "force-static";

// The five public routes. /kitchen-sink is deliberately excluded (it is also
// disallowed in robots.txt) and /signup lives outside this repo.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/app`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/for-retailers`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/for-corporates`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/news`, changeFrequency: "weekly", priority: 0.6 },
    ...(ARABIC_LIVE ? [
    { url: `${SITE_URL}/ar`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/ar/app`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ar/for-retailers`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ar/for-corporates`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ar/news`, changeFrequency: "weekly", priority: 0.6 },
    ] satisfies MetadataRoute.Sitemap : []),
  ];
}
