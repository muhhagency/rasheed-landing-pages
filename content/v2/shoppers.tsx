import type { IconName } from "@/components/v2/ui/Icon";
import { TapCeipt } from "@/components/ui/TapCeipt";
import { CONTACT } from "@/components/v2/layout/contact";
import type { FlipKind } from "./receiptFlip";

// Shoppers (`/app`) content. Copy is verbatim from the approved canvas (Shoppers board).

export const SHOPPERS_TITLE = "Rasheed for shoppers";

// Plain-text version of the hero lead, for metadata.
export const SHOPPERS_DESCRIPTION =
  "Rasheed is not just a digital receipts wallet, it's your friendly budgeting and expenses tracker that enables you to log every expense in an easy way and see exactly where your money goes.";

export type ShCta = { label: string; href: string; variant: "primary" | "ghost"; icon: IconName };

const GET_APP: ShCta = { label: "Get the app", href: CONTACT.appHref, variant: "primary", icon: "download" };

// "See how it works" jumps down from the hero to the capture section.
const HERO_CTAS: ShCta[] = [GET_APP, { label: "See how it works", href: "#capture", variant: "ghost", icon: "arrowDown" }];

export const SH_HERO = {
  // Owner review (Dec 2026): headline and lead from the client's review document.
  headline: "Keep all your expenses in a private diary that stays on your phone.",
  lead: "Rasheed is not just a digital receipts wallet, it's your friendly budgeting and expenses tracker that enables you to log every expense in an easy way and see exactly where your money goes.",
  ctas: HERO_CTAS,
  note: <>Free on <a href={CONTACT.iosHref} target="_blank" rel="noopener noreferrer">iPhone</a> and <a href={CONTACT.androidHref} target="_blank" rel="noopener noreferrer">Android</a>. Start without an account.</>,
  // Back to front: Statistics, Home, then a TapCeipt receipt's front (still).
  art: {
    stats: "/v2/ph-scr-stats.webp",
    home: "/v2/ph-scr-home-v2.webp",
    front: "/v2/front-barcode.webp",
    label:
      "The Rasheed app: the Statistics screen with total expenses, budget and a monthly comparison, the home screen with 9,318 left to spend this month above the All pockets card, and the front of a Rasheed Store receipt with its items, total and barcode",
  },
  earned: { kicker: "You earned", value: "+10 Green Points" },
  saved: { title: "Expense saved", sub: "Corner Café · Coffee" },
};

export const SH_CAPTURE = {
  id: "capture",
  badge: { icon: "receipt" as IconName, label: "Log it your way" },
  title: "Flexible ways to log your expense, tailored to your daily routine.",
  feature: {
    tag: "No internet",
    title: "Tap it",
    body: <>Just tap your phone on a <TapCeipt /> device at checkout and the receipt goes directly into the right Pocket, categorized and organized.</>,
    // Generated scene with the real TapCeipt face print and the real app receipt screen composited in.
    image: {
      src: "/v2/tap-card-photo-1580.webp",
      srcSet: "/v2/tap-card-photo-1580.webp 1580w, /v2/tap-card-photo-3160.webp 3160w",
      sizes: "(max-width: 900px) 100vw, 680px",
      width: 1580, height: 1060,
      alt: "A hand holding a phone with a Rasheed Store receipt up to the TapCeipt device, which reads Tap for receipt, on a café counter",
    },
  },
  ways: [
    { icon: "pencil", title: "Write it", body: "Type it in. It takes a few seconds." },
    { icon: "mic", title: "Say it", body: "Say it out loud. Rasheed saves it." },
    { icon: "camera", title: "Capture it", body: "Take a photo of a paper receipt. Rasheed reads it." },
    { icon: "upload", title: "Upload it", body: "Add a PDF, image or bill. Rasheed organizes it." },
  ] as { icon: IconName; title: string; body: string }[],
};

export type { FlipKind };

export const SH_FLIP = {
  id: "flip",
  badge: { icon: "flip" as IconName, label: "Flip and win" },
  title: "Flip your receipt. Win something every time.",
  lead: <>Every <TapCeipt /> receipt has a back. Flip it to see your reward. There is always something, and sometimes it is big.</>,
  // v2 app screens, played in order as the section scrolls into view (Website
  // Comments V 1.0, item 27). The last one is the resting state.
  phone: {
    label: "The receipt flip in the Rasheed app: a Rasheed Store receipt saved to Essentials with Flip to reveal, the receipt flipping over, then the reward: +10 Green Points",
    shots: ["/v2/ph-scr-flip-ready.webp", "/v2/ph-scr-flip-flipping.webp", "/v2/ph-scr-flip-points.webp"],
  },
  cards: [
    { kind: "points", kicker: "Every receipt", title: "Green Points", body: "Get points on every receipt. They go straight to your balance." },
    { kind: "extra", kicker: "Lucky receipt", title: "Extra points", body: "Some receipts give you more, up to nine times your usual points." },
    { kind: "voucher", kicker: "Better", title: "Vouchers", body: "A discount at a store. It waits in My Gifts. Show the QR code when you pay." },
    { kind: "gift", kicker: "The big one", title: "Free gifts", body: "Sometimes you win a real product. We deliver it, or you pick it up." },
  ] as { kind: FlipKind; kicker: string; title: string; body: string }[],
};

export const SH_GIFTS = {
  id: "gifts",
  badge: { icon: "gift" as IconName, label: "Gifts marketplace" },
  title: "Use your points to get real gifts.",
  lead: "Every receipt gives you Green Points. Use them to get real products. We deliver them, or you pick them up from the store.",
  checks: [
    "Get Green Points on every receipt",
    "Choose a gift. We deliver it, or you pick it up, depending on the gift.",
    "Find all your gifts and vouchers in My Gifts",
  ],
  phone: {
    src: "/v2/ph-scr-allgifts.webp",
    alt: "The Rasheed app showing All gifts: an oud perfume set, wireless headphones, a skincare set and a game controller, each priced in points",
  },
  balance: { label: "Green Points", value: "1,870", unit: "pts", note: "+10 from your last receipt" },
  delivery: { thumb: "/v2/thumb-headphones.webp", title: "Wireless headphones", sub: "Delivery · On the way" },
};

export const SH_SPENDING = {
  id: "spending",
  badge: { icon: "pie" as IconName, label: "Track spending" },
  title: "See every detail of what you buy.",
  lead: "Each expense keeps its items, total and tax invoice. Rasheed puts it in a category and a Pocket, so you always know where your money goes.",
  checks: [
    "See every item and the tax invoice in one tap",
    "Change the category, Pocket or payment method any time",
    "Pockets show what you spent and what is left this month",
  ],
  phones: [
    { src: "/v2/ph-scr-home-v2.webp", alt: "Rasheed home screen with 9,318 left to spend this month, the All pockets card, add expense buttons and recent expenses" },
    { src: "/v2/ph-scr-details.webp", alt: "Receipt details with items, tax invoice, category and payment" },
  ],
};

export const SH_SHARED = {
  id: "shared-pocket",
  badge: { icon: "users" as IconName, label: "Shared Pocket" },
  title: "Share your expenses with your family.",
  lead: "Make a Shared Pocket for your family. Everyone adds what they spend, and you all see one budget. Add your kids too, so they learn good spending habits.",
  checks: [
    "Invite your family to one Shared Pocket",
    "Every expense shows up in one place, for everyone",
    "Add your kids so they learn to plan and spend well",
  ],
  // v2 app screens (front first), made brand-neutral from the Figma file.
  phones: [
    { src: "/v2/ph-scr-shared-v2.webp", alt: "A Shared Pocket called Family in the Rasheed app: 2,480 spent with 2,520 left this month, and its members: you as owner, your partner as admin, an older kid and a younger kid who is invited" },
    { src: "/v2/ph-scr-invite.webp", alt: "Inviting people to the Family Pocket in Rasheed with a QR code, a 7-day invite code and Share link and Copy code buttons" },
  ],
  chip: { title: "2,480 of 5,000", sub: "Spent together this month" },
};

// Owner review (Dec 2026): two new sections. Copy approved by the owner.
export const SH_POCKETS = {
  id: "pockets",
  badge: { icon: "wallet" as IconName, label: "Organize Pockets" },
  title: "A Pocket for every purpose.",
  lead: "Keep your expenses apart. Make Pockets for home, work and one just for you, each with its own budget.",
  // v2 app screens (front first): the Pockets list, then two Pockets' home views.
  phones: [
    { src: "/v2/ph-scr-pockets.webp", alt: "The Pockets screen in Rasheed: three Pockets called Essentials, Family and Work, each with what was spent, what is left and its monthly cycle" },
    { src: "/v2/ph-scr-home-essentials.webp", alt: "Rasheed home for the Essentials Pocket: 3,038 left, the Essentials card and recent expenses" },
    { src: "/v2/ph-scr-home-work.webp", alt: "Rasheed home for the Work Pocket: 3,760 left, the Work card and recent expenses" },
  ],
};

export const SH_BUDGET = {
  id: "budgeting",
  badge: { icon: "sliders" as IconName, label: "Plan budgets" },
  title: "Plan your month before you spend it.",
  lead: "Set a budget for each Pocket and split it into Slices for groceries, bills or fuel. Choose its cycle, and always see how much is left.",
  // v2 app screens (front first): Slices, then the Pocket's budget alerts.
  phones: [
    { src: "/v2/ph-scr-slices-v2.webp", alt: "Splitting a 5,000 budget into Slices in Rasheed: Groceries 1,500 and Coffee 500, with 3,000 left to share out" },
    { src: "/v2/ph-scr-alerts.webp", alt: "Budget alerts for the Essentials Pocket in Rasheed, switched on at 50, 80 and 100 percent of 5,000" },
  ],
};

export const SH_STATS = {
  id: "statistics",
  badge: { icon: "barChart" as IconName, label: "Statistics" },
  title: "See your spending clearly.",
  lead: "See your month by category and by store. Compare it with last month and with your budget.",
  checks: [
    "See your top store and top category",
    "Compare this month with last month",
    "Know how much of your budget is left",
  ],
  // v2 app screens (front first): the month overview, then where it went.
  phones: [
    { src: "/v2/ph-scr-stats-v2.webp", alt: "Rasheed Stats for the Essentials Pocket: 4,210 spent in October, top store, top slice, daily average and a chart comparing October with September" },
    { src: "/v2/ph-scr-stats-slices.webp", alt: "Where it went in Rasheed: a ring chart of 4,210 by Groceries, Restaurants, Transport and Other, with Groceries 232 left and Restaurants 210 over" },
  ],
};

export const SH_VOICES = {
  title: "What people say",
  note: "Sample quotes",
  // Marquee region name and its Pause/Play button labels.
  marquee: { label: "testimonials", pause: "Pause", play: "Play" },
  quotes: [
    { quote: "Now I know where my money goes every month. I check it every Friday.", initials: "NA", name: "[Name]", role: "Rasheed user" },
    { quote: "I flipped a receipt and won a free gift. Now I always tap.", initials: "SA", name: "[Name]", role: "Rasheed user" },
    { quote: "Our family shares one Pocket now. My kids add their own expenses and think before they buy.", initials: "KF", name: "[Name]", role: "Rasheed user" },
    { quote: "I just say what I paid and Rasheed saves it. It takes two seconds.", initials: "RM", name: "[Name]", role: "Rasheed user" },
    { quote: "The monthly statistics showed me where I spend too much. Now I plan before I buy.", initials: "YT", name: "[Name]", role: "Rasheed user" },
  ],
};

export const SH_FAQ = {
  id: "faq",
  badge: { icon: "help" as IconName, label: "FAQ" },
  title: "Common questions.",
  more: "Have another question?",
  email: CONTACT.infoEmail,
  items: [
    { q: "Do I need an account to start?", a: "No. Download Rasheed and start right away. When you sign up later, your expenses stay with you." },
    { q: <>What if a store doesn&apos;t have <TapCeipt />?</>, a: "Add the expense yourself. Type it, say it, take a photo of the paper receipt, or upload a file." },
    { q: "What do I get when I flip a receipt?", a: "One of four things: Green Points, extra points, a voucher or a free gift. You always get something." },
    { q: "How do I use a voucher?", a: "Open it in My Gifts and show the QR code when you pay. The cashier scans it. That is all." },
    { q: "Does Rasheed work without internet?", a: <>Yes. Tap your phone on a <TapCeipt /> device and the receipt is saved on your phone, even offline. It syncs when you&apos;re back online.</> },
  ] as { q: React.ReactNode; a: React.ReactNode }[],
};

export const SH_CTA = {
  id: "get-app",
  title: "Start using Rasheed today.",
  lead: "Log your first expense in seconds. No registration needed.",
  note: <>Free on <a href={CONTACT.iosHref} target="_blank" rel="noopener noreferrer">iPhone</a> and <a href={CONTACT.androidHref} target="_blank" rel="noopener noreferrer">Android</a></>,
};
