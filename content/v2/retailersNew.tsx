// New Retailers page, in review at /preview/for-retailers next to the current
// one. Copy comes from the client's two retailer flyers and slides (Dec 2026),
// without country, currency or brand names. The portal, quotes, partner logos
// and closing panel reuse content/v2/retailers.tsx.
import type { ReactNode } from "react";
import { TapCeipt } from "@/components/ui/TapCeipt";
import type { IconName } from "@/components/v2/ui/Icon";
import { RT_CTA, RT_FAQ, RT_HERO, RT_PORTAL, RT_PROOF, RT_STEPS } from "./retailers";

export const RN_HERO = {
  badge: "For retailers",
  h1: ["Turn every receipt", "into value."],
  lead: (
    <>
      Plug <TapCeipt /> into your POS. Customers tap their phone and leave with the receipt, your offer and a reason to
      come back.
    </>
  ),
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

export const RN_SWAP = {
  badge: "Challenges and solutions",
  h2: ["Paper receipts add work", "and give nothing back."],
  paper: {
    store: "Rasheed Store",
    meta: "Downtown branch",
    lines: [["Chocolate Bar", "3.27"], ["Pita Bread x2", "2.74"], ["19 more items", "27.71"]],
    totals: [["Subtotal", "33.72"], ["VAT", "5.06"], ["Total", "38.78"]],
  },
  phone: { src: "/v2/front-barcode.webp", alt: "The same receipt in the Rasheed app, sharp and complete, with a barcode and an offer" },
  problemLabel: "Challenge:",
  rows: [
    { problem: "Printing costs", answer: "Go digital and save", body: "No paper rolls to buy or store, and no printer to keep running." },
    { problem: "Slow checkout", answer: "Speed up every sale", body: "One tap and the customer is done." },
    { problem: "Lost receipts and difficult returns", answer: "Better proof of purchase", body: "Paper fades and gets lost. The digital receipt stays on the customer's phone." },
    { problem: "Weak engagement after the sale", answer: "Engage and retain", body: "Offers, rewards and store points on every receipt." },
    { problem: "Limited store insights", answer: "One retailer dashboard", body: "Follow receipts and offers for every branch." },
  ],
  health: {
    strong: "Better for your team, too.",
    text: "Thermal paper is often coated with BPA or BPS, and it can't be recycled. Fewer paper receipts mean less contact for staff and customers, and less waste.",
  },
};

export const RN_HOW = {
  badge: "How it works",
  h2: ["Three simple steps.", "Plug, print, tap."],
  intro: <>Nothing changes for your cashier. The POS prints as usual, and <TapCeipt /> hands over the receipt.</>,
  posLabel: "Your POS",
  posTotal: "38.78",
  usb: "USB",
  printer: "Thermal printer",
  device: { src: "/v2/tapceipt-front.webp", width: 642, height: 728 },
  photo: { src: "/v2/till-tap-close.webp", alt: "A phone held next to the TapCeipt device", width: 704, height: 570 },
  steps: [
    { title: "Plug in", body: <>A quick one-time setup: <TapCeipt /> connects to any POS by USB.</> },
    { title: "Print is rerouted", body: <>The receipt goes to <TapCeipt /> instead of the thermal printer.</> },
    { title: "Tap to receive", body: "The customer taps their phone or scans the QR code. No app and no internet needed." },
  ] as { title: string; body: ReactNode }[],
  note: { strong: "Patent pending.", text: <>A patent application is filed for <TapCeipt />.</> },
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
  ad: {
    title: "Your ad, on every receipt",
    body: "Customers open the receipt right after they pay, so they see your offer at the best moment.",
    points: ["One ad per receipt, opened by the person who just paid", "Invite customers back with an offer for their next visit"],
    tag: "Your ad here",
    phone: { src: "/v2/front-barcode.webp", alt: "Receipt front in Rasheed with a barcode and an ad at the bottom" },
  },
  cards: [
    {
      title: "Rewards, paid by Rasheed",
      body: "Customers flip the receipt and win something every time: points, vouchers or free gifts.",
      phone: { src: "/v2/ph-scr-flip-extra.webp", alt: "The back of a lucky receipt in Rasheed: +90 Green Points" },
    },
    {
      title: "Your own store points",
      body: "Run a points program with your store's name on it. No cards, no extra system.",
      phone: { src: "/v2/ph-scr-partner.webp", alt: "A store's points card in Rasheed with a QR code to redeem at the till" },
    },
  ],
};

export const RN_PORTAL = { ...RT_PORTAL, badge: "Retailer dashboard", h2: "See every branch without leaving your desk." };

export const RN_BAND = {
  lines: ["Let every receipt create value.", "Simpler today. Greener tomorrow."],
  image: { src: "/v2/till-band.webp", width: 920, height: 660 },
};

export type RoleVisual =
  | { kind: "phone"; src: string; alt: string }
  | { kind: "photo"; src: string; alt: string; width: number; height: number }
  | { kind: "gone"; title: string; items: { icon: IconName; label: string }[] };

export type Role = { icon: IconName; role: string; title: string; body: string; visual: RoleVisual };

export const RN_ROLES = {
  badge: "Benefits by role",
  h2: ["Value across every role", "in your retail organization."],
  tabsLabel: "Choose a role",
  roles: [
    {
      icon: "trendUp", role: "CEO", title: "Give customers a reason to come back.",
      body: "The visit does not end at the till. Every receipt carries your brand, your offer and a reward.",
      visual: { kind: "phone", src: "/v2/ph-scr-flip-extra.webp", alt: "A reward on the back of a receipt in Rasheed" },
    },
    {
      icon: "calculator", role: "CFO", title: "Stop paying for paper.",
      body: "Rolls, storage and printer upkeep add up over time. A digital receipt needs none of them.",
      visual: {
        kind: "gone", title: "Off your cost list",
        items: [{ icon: "receipt", label: "Paper rolls" }, { icon: "cube", label: "Roll storage" }, { icon: "printer", label: "Printer upkeep" }],
      },
    },
    {
      icon: "gear", role: "COO", title: "Nothing to print, tear or reload.",
      body: "The cashier uses the POS as usual, the customer taps, and the line keeps moving.",
      visual: { kind: "photo", ...RN_HOW.photo },
    },
    {
      icon: "megaphone", role: "CMO", title: "Reach customers who just paid.",
      body: "Put your offer on the receipt they open right after the purchase.",
      visual: { kind: "phone", src: "/v2/front-barcode.webp", alt: "A receipt in Rasheed with an ad at the bottom" },
    },
    {
      icon: "store", role: "Store Manager", title: "Start returns with proof, not a search.",
      body: "The receipt is on the customer's phone, even months later, with its barcode and every item.",
      visual: { kind: "phone", src: "/v2/ph-scr-details.webp", alt: "A saved receipt in Rasheed with its barcode, tax invoice and items" },
    },
    {
      icon: "leaf", role: "ESG Manager", title: "Less paper with every sale.",
      body: "Each digital receipt is one less thermal slip that can't be recycled.",
      visual: {
        kind: "gone", title: "Less of this in your stores",
        items: [{ icon: "receipt", label: "Thermal paper" }, { icon: "drop", label: "BPA and BPS coatings" }, { icon: "warning", label: "Waste that can't be recycled" }],
      },
    },
  ] as Role[],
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

// The event is a sample, so its date stays a visible placeholder.
export const RN_PROOF = {
  ...RT_PROOF,
  event: {
    ...RT_PROOF.event,
    month: "[MMM]",
    day: "[00]",
    title: <>See <TapCeipt /> live at [Event name]</>,
    meta: "[City] · [Venue], Hall [0] · [00:00 to 00:00]",
  },
};

export const RN_CLOSE = { ...RT_CTA, stepsTitle: "What happens next", steps: RT_STEPS.steps };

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

