// New Retailers page, in review at /preview/for-retailers next to the current
// one. Layout and copy follow the client's design (31 Dec 2026), with its
// garbled lines and em dashes cleaned up. The FAQ reuses
// content/v2/retailers.tsx.
import type { ReactNode } from "react";
import { TapCeipt } from "@/components/ui/TapCeipt";
import { CONTACT } from "@/components/v2/layout/contact";
import { RT_CTA, RT_FAQ, RT_HERO, type RtLink } from "./retailers";

const CTAS: RtLink[] = [
  { label: "Book a store demo", href: CONTACT.demoHref, iconEnd: "arrowRight" },
  { label: "Chat on WhatsApp", href: CONTACT.whatsappHref, icon: "whatsapp", external: true },
];

// Rendered from the TapCeipt 3D model (transparent background).
const DEVICE = {
  front: { src: "/v2/device-front.webp", width: 800, height: 900 },
  angle: { src: "/v2/device-angle.webp", width: 800, height: 1000 },
  face: { src: "/v2/device-face.webp", width: 793, height: 1000 },
};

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
    // Desktop: the photo with its background extended up and to the left. Small screens: the photo itself.
    src: "/v2/retailers-hero-wide-2126.webp",
    srcSet: "/v2/retailers-hero-wide-2126.webp 2126w, /v2/retailers-hero-wide-3600.webp 3600w",
    smallSrcSet: "/v2/retailers-hero-1376.webp 1376w, /v2/retailers-hero-2752.webp 2752w",
    alt: "A hand holding a phone with a Rasheed Store receipt next to the TapCeipt device on a bright store counter",
    width: 2126,
    height: 1048,
  },
  trust: { title: "Trusted by innovative stores:", note: RT_HERO.partners.note, label: RT_HERO.partners.label, logos: ["BRIGHTMART", "kova.", "Palmway", "NORTHWIND", "lumen"] },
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
    device: DEVICE.angle,
  },
};

export const RN_TAP = {
  h2: "One tap. That is all.",
  alt: "A store counter: a sale on the POS, the TapCeipt device, and the itemized receipt on the customer's phone",
  pos: { title: "Your POS", lines: [["Chocolate Bar", "3.27"], ["Pita Bread x2", "2.74"], ["19 more items", "27.71"], ["VAT", "5.06"]], totalLabel: "Total", total: "38.78", pay: "Pay" },
  device: DEVICE.front,
  phone: "/v2/ph-scr-flip-receipt.webp",
  steps: [
    { title: "Ring up the sale", body: "Cashier rings up items on the POS as usual. No staff training." },
    { title: "Customer taps", body: <>Shopper holds their phone over the <TapCeipt /> device at the counter.</> },
    { title: "Receipt is on phone", body: "Clean, itemized receipt instantly appears in their Rasheed Pocket." },
  ] as { title: string; body: ReactNode }[],
  note: { strong: "No app required:", text: "Any customer can tap and receive a digital receipt instantly." },
};

export const RN_PRICING = {
  h2: ["Predictable pricing.", "Flat fixed monthly subscription."],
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
    "Fixed flat subscription (zero per-receipt fees)",
    "No phone or email collected",
    "Works offline without internet",
    "Works with any POS with no modification",
    "One-tap checkout without typing",
  ],
};

export const RN_ENGAGE = {
  label: "Chat and ads on the receipt",
  chat: {
    kicker: "Two-way receipt feedback and chat",
    title: "Talk back through the receipt.",
    body: "Customers can rate their purchase and chat directly with your store right from the receipt. Resolve complaints privately and build loyalty, with no personal numbers exchanged.",
    alt: "A phone showing a four-star rating for Rasheed Store and a short chat between the customer and the store",
    note: "Sample conversation",
    clock: "9:41",
    store: "Rasheed Store",
    branch: "Downtown branch",
    receipt: { items: "22 items", total: "38.78" },
    rate: "Rate your visit",
    stars: 4,
    placeholder: "Write a message",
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
    alt: "The end of a Rasheed Store receipt with a sample ad: Weekend bakery deal, 20% off",
    slip: { store: "Rasheed Store", totalLabel: "Total", total: "38.78" },
    offer: { value: "20% off", title: "Weekend bakery deal", sub: "Redeem inside Rasheed", flag: "Ad" },
  },
};

export const RN_REWARDS = {
  h2: "Points or gifts on every receipt.",
  intro: "Customers earn reward points or instant gifts automatically on every tap and return to your store.",
  // The slips use the live app's own wording. Sample numbers: the balance adds up on each one.
  base: {
    title: "Base tap reward",
    body: "Earned automatically with every receipt",
    slip: { hello: "Congratulations!", earned: "You earned", value: "+10", unit: "Green Points", balance: { label: "Your balance", from: "1,860", to: "1,870 pts" } },
  },
  special: {
    title: "Special receipt (multiplier)",
    body: "10 base × 5 multiplier",
    times: "×5",
    slip: { hello: "Special receipt", earned: "You earned", value: "+50", unit: "Green Points", balance: { label: "Your balance", from: "1,870", to: "1,920 pts" } },
  },
  gift: { title: "Instant gift drop", body: "Free drink or perk unlocked", hello: "Congratulations!" },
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
  image: DEVICE.face,
};
