// New Retailers page, in review at /preview/for-retailers next to the current
// one. Copy comes from the client's two retailer flyers and slides (Dec 2026),
// without country, currency or brand names. The portal, quotes, partner logos
// and closing panel reuse content/v2/retailers.tsx.
import type { ReactNode } from "react";
import { TapCeipt } from "@/components/ui/TapCeipt";
import type { IconName } from "@/components/v2/ui/Icon";
import { RT_FAQ, RT_HERO, RT_PORTAL } from "./retailers";

export const RN_HERO = {
  badge: "For retailers",
  h1: ["Turn every receipt", "into value."],
  lead: "Digital receipts that reduce costs, improve customer experience, unlock business insights and support sustainability.",
  tags: [
    { icon: "bolt", label: "Plug-and-play" },
    { icon: "wifiSlash", label: "Works offline" },
    { icon: "device", label: "No app needed" },
  ] as { icon: IconName; label: string }[],
  image: {
    src: "/v2/tap-card-photo-1580.webp",
    srcSet: "/v2/tap-card-photo-1580.webp 1580w, /v2/tap-card-photo-3160.webp 3160w",
    alt: "A hand holding a phone with a Rasheed Store receipt up to the TapCeipt device on a café counter",
    width: 1580,
    height: 1060,
  },
  ctas: RT_HERO.ctas,
  partners: RT_HERO.partners,
};

export const RN_PAIRS = {
  badge: "Challenges and solutions",
  h2: ["Paper receipts add work", "and give nothing back."],
  problemHead: "Retail challenges",
  answerHead: "How Rasheed helps",
  rows: [
    {
      icon: "printer", problem: "Printing costs", problemBody: "Paper rolls, storage and printer upkeep add up over time.",
      answer: "Go digital and save", answerBody: "Eliminate paper receipts and the costs that come with them.",
    },
    {
      icon: "clock", problem: "Slow checkout", problemBody: "Printed receipts slow down lines and frustrate customers.",
      answer: "Speed up every sale", answerBody: "One tap and the customer is done.",
    },
    {
      icon: "receipt", problem: "Lost receipts and difficult returns", problemBody: "Faded, crumpled, lost. Try finding one when it is time for a return.",
      answer: "Better proof of purchase", answerBody: "Digital records make returns easier and more accurate.",
    },
    {
      icon: "megaphone", problem: "Weak engagement after the sale", problemBody: "The customer leaves and forgets your store.",
      answer: "Engage and retain", answerBody: "Offers, rewards and store points on every receipt.",
    },
    {
      icon: "barChart", problem: "Limited store insights", problemBody: "Paper tells you nothing once it is printed.",
      answer: "One retailer dashboard", answerBody: "Follow receipts and offers for every branch.",
    },
  ] as { icon: IconName; problem: string; problemBody: string; answer: string; answerBody: string }[],
  health: {
    strong: "Better for your team, too.",
    text: "Thermal paper is often coated with BPA or BPS, and it can't be recycled. Fewer paper receipts mean less contact for staff and customers, and less waste.",
  },
};

export const RN_HOW = {
  badge: "How it works",
  h2: ["Three simple steps.", "Plug, print, tap."],
  intro: (
    <>
      <TapCeipt /> plugs into any POS by USB. Customers tap their phone and get the receipt, even without the Rasheed
      app. No paper, no phone number, no internet.
    </>
  ),
  image: { src: "/v2/till-cafe.webp", alt: "A customer holds a phone near the TapCeipt device on a café counter", width: 1920, height: 1080 },
  steps: [
    { title: "Plug in", body: <>A quick one-time setup: <TapCeipt /> connects to your POS by USB.</> },
    { title: "Print is rerouted", body: <>The receipt goes to <TapCeipt /> instead of the thermal printer.</> },
    { title: "Tap to receive", body: "The customer taps their phone or scans the QR code and gets the receipt, with or without the app." },
  ] as { title: string; body: ReactNode }[],
  note: { icon: "shieldCheck" as IconName, strong: "Patent pending.", text: <>A patent application is filed for <TapCeipt />.</> },
};

export const RN_COMPARE = {
  badge: "Why Rasheed",
  h2: ["Digital receipts were tried.", "None of them stuck."],
  intro: "Fees, integration work, internet reliance and privacy friction kept digital receipts from scaling.",
  caption: "How Rasheed compares with SMS, email and app receipts",
  needHead: "What you need",
  others: ["SMS", "Email", "Apps"],
  us: "Rasheed",
  yes: "Yes",
  no: "No",
  rows: [
    "No messaging fees",
    "No POS integration work",
    "Works without internet",
    "No phone number or email at checkout",
  ],
};

export const RN_GROW = {
  badge: "Loyalty and campaigns",
  h2: ["Turn every checkout", "into a marketing channel."],
  intro: "The receipt is on your customer's phone. Use it to bring them back.",
  cards: [
    {
      icon: "megaphone", title: "Your ad, on every receipt", body: "Customers open the receipt right after they pay, so they see your offer at the best moment.",
      phone: { src: "/v2/front-barcode.webp", alt: "Receipt front in Rasheed with a barcode and an ad at the bottom" },
    },
    {
      icon: "gift", title: "Rewards, paid by Rasheed", body: "Customers flip the receipt and win something every time: points, vouchers or free gifts.",
      phone: { src: "/v2/ph-scr-flip-extra.webp", alt: "The back of a lucky receipt in Rasheed: +90 Green Points" },
    },
    {
      icon: "award", title: "Your own store points", body: "Run a points program with your store's name on it. No cards, no extra system.",
      phone: { src: "/v2/ph-scr-partner.webp", alt: "A store's points card in Rasheed with a QR code to redeem at the till" },
    },
  ] as { icon: IconName; title: string; body: string; phone: { src: string; alt: string } }[],
};

export const RN_PORTAL = { ...RT_PORTAL, badge: "Retailer dashboard" };

export const RN_ROLES = {
  badge: "Benefits by role",
  h2: ["Value across every role", "in your retail organization."],
  cards: [
    { icon: "trendUp", title: "CEO", body: "Drive growth with a better customer experience." },
    { icon: "calculator", title: "CFO", body: "Reduce costs and improve financial visibility." },
    { icon: "gear", title: "COO", body: "Streamline operations and speed up checkout." },
    { icon: "megaphone", title: "CMO", body: "Engage customers and boost loyalty with offers on every receipt." },
    { icon: "store", title: "Store Manager", body: "Simplify returns and improve daily store performance." },
    { icon: "leaf", title: "ESG Manager", body: "Advance sustainability goals with less paper and lower waste." },
  ] as { icon: IconName; title: string; body: string }[],
  bestFor: {
    title: "Best for",
    items: [
      { icon: "cart", label: "Supermarkets" },
      { icon: "firstAid", label: "Pharmacies" },
      { icon: "hanger", label: "Fashion retail" },
      { icon: "device", label: "Electronics" },
      { icon: "building", label: "Multi-branch retailers" },
    ] as { icon: IconName; label: string }[],
  },
};

export const RN_FAQ = {
  ...RT_FAQ,
  items: [
    {
      q: <>Does <TapCeipt /> work with my POS?</>,
      a: <>Yes. <TapCeipt /> plugs into any POS by USB. Your receipts go to it instead of the thermal printer, with no integration work.</>,
    },
    {
      q: "Does it work without internet?",
      a: <>Yes. The receipt goes from <TapCeipt /> straight to the customer&apos;s phone when they tap, with no internet needed.</>,
    },
    {
      q: "Can customers scan instead of tapping?",
      a: "Yes. They can scan the QR code to get the same receipt.",
    },
    ...RT_FAQ.items.slice(1),
  ] as { q: ReactNode; a: ReactNode }[],
};

