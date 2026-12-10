// Locales for the redesign. English lives at the root, Arabic under /ar.
export type Locale = "en" | "ar";

// Arabic is hidden until the Arabic pass (owner review, Dec 2026). Its pages
// sit in app/_ar (a private folder, so not routed) and content/v2/ar. While
// this is false the language switch renders nothing and the sitemap lists
// English only. To bring Arabic back: move app/_ar back to app/(ar), drop the
// two tsconfig excludes, set this to true and restore the hreflang alternates.
export const ARABIC_LIVE = false;

// Prefix a site path for a locale: ("ar", "/app") -> "/ar/app", ("ar", "/") -> "/ar".
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  if (path === "/") return "/ar";
  return path.startsWith("/") ? `/ar${path}` : path;
}

// Shared interface strings (header, footer, controls). Page copy lives in content/v2.
export const UI = {
  en: {
    skip: "Skip to content",
    logoAlt: "Rasheed",
    home: "Rasheed home",
    navMain: "Main",
    nav: { app: "Individuals", retailers: "Retailers", corporates: "Corporates", news: "News" },
    getApp: "Get the app",
    bookDemo: "Book a demo",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    lang: "Language",
    // The one footer on every page: a single row with logo and slogan, links,
    // copyright and socials. Slogan from Website Comments V 1.0.
    footer: {
      tag: "For more value, less waste.",
      navLabel: "Footer",
      support: "Support",
      privacy: "Privacy",
      terms: "Terms",
      copyright: "© Rasheed 2026",
      socialOn: (s: string) => `Rasheed on ${s}`,
    },
    pause: "Pause",
    play: "Play",
  },
  ar: {
    skip: "انتقل إلى المحتوى",
    logoAlt: "رشيد",
    home: "الصفحة الرئيسية لرشيد",
    navMain: "القائمة الرئيسية",
    nav: { app: "الأفراد", retailers: "المتاجر", corporates: "الشركات", news: "الأخبار" },
    getApp: "حمّل التطبيق",
    bookDemo: "احجز عرضًا",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
    lang: "اللغة",
    footer: {
      tag: "نقرة واحدة. كل إيصالاتك.",
      navLabel: "تذييل الصفحة",
      support: "الدعم",
      privacy: "الخصوصية",
      terms: "الشروط",
      copyright: "© رشيد 2026",
      socialOn: (s: string) => `رشيد على ${s}`,
    },
    pause: "إيقاف",
    play: "تشغيل",
  },
} as const;
