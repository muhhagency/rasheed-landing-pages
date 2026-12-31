// New Retailers page, in review at /preview/for-retailers next to the current
// one. Layout and copy follow the client's design (31 Dec 2026), with its
// garbled lines and em dashes cleaned up. The dashboard and FAQ reuse
// content/v2/retailers.tsx.
import type { ReactNode } from "react";
import { TapCeipt } from "@/components/ui/TapCeipt";
import { CONTACT } from "@/components/v2/layout/contact";
import { RT_CTA, RT_FAQ, RT_HERO, RT_PORTAL, type RtLink } from "./retailers";

const CTAS: RtLink[] = [
  { label: "Book a store demo", href: CONTACT.demoHref, iconEnd: "arrowRight" },
  { label: "Chat on WhatsApp", href: CONTACT.whatsappHref, icon: "whatsapp", external: true },
];

export const RN_HERO = {
  badge: "For retailers",
  h1: ["Make every checkout", "a customer moment."],
  lead: (
    <>
      Stop printing thermal rolls and asking for phone numbers. <TapCeipt /> connects with any POS to send itemized
      digital receipts to your customers&apos; phones in one tap. No internet needed, and zero friction.
    </>
  ),
  ctas: CTAS,
  // Naming the authorities was approved by the owner for this page (31 Dec 2026).
  compliance: "ZATCA & Ministry of Commerce compliant (Simplified Tax Invoice ready)",
  image: {
    src: "/v2/tap-card-photo-1580.webp",
    srcSet: "/v2/tap-card-photo-1580.webp 1580w, /v2/tap-card-photo-3160.webp 3160w",
    alt: "A hand holding a phone with a Rasheed Store receipt up to the TapCeipt device on a counter",
    width: 1580,
    height: 1060,
  },
  trust: { title: "Trusted by innovative stores:", note: RT_HERO.partners.note, logos: ["BRIGHTMART", "kova.", "Palmway", "NORTHWIND", "lumen"] },
};

export const RN_PAPERLESS = {
  h2: "Go paperless. Better for your store and the planet.",
  paper: {
    title: "Traditional paper receipts",
    items: ["Recurring roll and printer spend", "Slower counter handoffs", "Staff BPA/BPS handling concerns", "Zero post-checkout connection"],
    slip: {
      store: "Rasheed Store",
      meta: "Downtown branch",
      lines: [["Chocolate Bar", "3.27"], ["Pita Bread x2", "2.74"], ["19 more items", "27.71"]],
      totals: [["Subtotal", "33.72"], ["VAT", "5.06"], ["Total", "38.78"]],
    },
  },
  digital: {
    title: <><TapCeipt /> digital receipts</>,
    items: ["Zero roll, ink, or printer costs", "Faster offline NFC tap on any POS", "No BPA/BPS handling for staff", "Built-in chat, ads, points and gifts"],
    device: { src: "/v2/tapceipt-front.webp", width: 642, height: 728 },
    phone: "/v2/front-barcode.webp",
  },
};

export const RN_TAP = {
  h2: "One tap. That is all.",
  pos: { title: "Your POS", lines: [["Chocolate Bar", "3.27"], ["Pita Bread x2", "2.74"]], totalLabel: "Total", total: "38.78", pay: "Pay" },
  photo: { src: "/v2/till-tap-close.webp", alt: "A phone held next to the TapCeipt device", width: 704, height: 570 },
  phone: { src: "/v2/front-barcode.webp", alt: "An itemized Rasheed Store receipt in the Rasheed app" },
  steps: [
    { title: "Ring up the sale", body: "Cashier rings up items on the POS as usual. No staff training." },
    { title: "Customer taps", body: <>Shopper holds their phone over the <TapCeipt /> device at the counter.</> },
    { title: "Receipt is on phone", body: "Clean, itemized receipt instantly appears in their Rasheed Pocket." },
  ] as { title: string; body: ReactNode }[],
  note: { strong: "No app required:", text: "Any customer can tap and receive a digital receipt instantly." },
};

export const RN_PRICING = {
  h2: "Predictable pricing. Flat fixed monthly subscription.",
  body: "No per-receipt fees. No SMS or WhatsApp message tolls. One flat subscription fee covers unlimited receipts, unlimited taps, and full hardware support, no matter how many customers you serve.",
  points: ["Unlimited receipts", "Zero per-message fees", "Fixed monthly cost", "ZATCA-compatible & Ministry of Commerce compliant"],
};

export const RN_COMPARE = {
  h2: <>Why <TapCeipt /> beats WhatsApp, SMS &amp; Email receipts.</>,
  intro: "Skip variable per-message fees, POS rewrites, and asking for customer data.",
  caption: "How TapCeipt compares with WhatsApp, SMS and email receipts",
  head: ["Capability", <><TapCeipt /> (NFC)</>, "WhatsApp / SMS / Email"] as ReactNode[],
  yes: "Yes",
  no: "No",
  rows: [
    { need: "Fixed flat subscription (zero per-receipt fees)", other: "Variable per-send costs" },
    { need: "No phone or email collected" },
    { need: "Works offline without internet" },
    { need: "Works with any POS with no modification" },
    { need: "One-tap checkout without typing" },
  ] as { need: string; other?: string }[],
};

export const RN_ENGAGE = {
  label: "Chat and ads on the receipt",
  chat: {
    kicker: "Two-way receipt feedback and chat",
    title: "Talk back through the receipt.",
    body: "Customers can rate their purchase and chat directly with your store right from the receipt. Resolve complaints privately and build loyalty, with no personal numbers exchanged.",
    alt: "A phone showing a five-star rating for Rasheed Store and a short chat between the customer and the store",
    note: "Sample conversation",
    store: "Rasheed Store",
    rate: "Rate your visit",
    messages: [
      { from: "customer", text: "One item was missing from my bag." },
      { from: "store", text: "Sorry about that! We kept it for you at the counter." },
      { from: "customer", text: "Great, I will pass by today." },
    ] as { from: "customer" | "store"; text: string }[],
  },
  ad: {
    kicker: "Your ad, on every receipt",
    title: "Turn the receipt into an ad channel.",
    body: "Showcase seasonal promos, next-visit discounts, and rewards right on the digital receipt.",
    tag: "Your ad here",
    phone: { src: "/v2/front-barcode.webp", alt: "A receipt in Rasheed with an ad at the bottom" },
  },
};

export const RN_REWARDS = {
  h2: "Points or gifts on every receipt.",
  intro: "Customers earn reward points or instant gifts automatically on every tap and return to your store.",
  base: { value: "+10", unit: "pts", title: "Base tap reward", body: "Earned automatically with every receipt" },
  gift: { title: "Instant gift drop", body: "Free drink or perk unlocked" },
  tier: { title: "Bonus tier · 100 pts goal", body: "Unlocks: 10% off next visit", progress: "75/100 pts", percent: 75 },
};

export const RN_PORTAL = { ...RT_PORTAL, badge: "Retailer dashboard", h2: "See every branch without leaving your desk." };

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
    {
      q: "How is it priced?",
      a: "You pay one flat monthly subscription. It covers unlimited receipts, unlimited taps and full hardware support, with no per-receipt or per-message fees. Ask for a quote for your stores and checkouts.",
    },
    ...RT_FAQ.items.slice(2),
  ] as { q: ReactNode; a: ReactNode }[],
};

export const RN_CLOSE = {
  ...RT_CTA,
  h2: <>See <TapCeipt /> at your counter.</>,
  lead: "Book an in-store demo or chat with our team on WhatsApp today.",
  ctas: CTAS,
};
