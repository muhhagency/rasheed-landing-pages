import { CONTACT } from "@/components/v2/layout/contact";

// App Store / Google Play button: the Design System v2 "Store button"
// (Marketing), Tone=light for the dark stage: 56px tall, radius 12, a 28px
// glyph, the store's own lead line in 12px and its name in 16px semibold.
// The visible text is the accessible name, so there is no aria-label.

const STORES = {
  appstore: { href: CONTACT.iosHref, lead: "Download on the", name: "App Store" },
  googleplay: { href: CONTACT.androidHref, lead: "Get it on", name: "Google Play" },
} as const;

// Google's official Play logo colours. Third-party trademark colours are
// deliberately not tokens: they belong to Google and must not be re-themed.
const PLAY = { blue: "#00d4ff", yellow: "#ffce00", red: "#ff3d47", green: "#00f076" } as const;

function Glyph({ store }: { store: keyof typeof STORES }) {
  if (store === "appstore") {
    return (
      <svg className="v2-store__glyph" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M17.05 12.54c-.02-2.02 1.65-2.99 1.73-3.04-.94-1.38-2.41-1.57-2.93-1.59-1.25-.13-2.44.73-3.07.73-.63 0-1.61-.71-2.64-.69-1.36.02-2.61.79-3.31 2-1.41 2.45-.36 6.07 1.01 8.05.67.97 1.47 2.06 2.52 2.02 1.01-.04 1.39-.65 2.61-.65 1.22 0 1.56.65 2.63.63 1.09-.02 1.77-.99 2.44-1.96.77-1.12 1.09-2.21 1.1-2.27-.02-.01-2.11-.81-2.13-3.21zM15.03 6.6c.56-.68.94-1.62.83-2.56-.81.03-1.79.54-2.37 1.21-.52.6-.97 1.56-.85 2.48.9.07 1.83-.46 2.39-1.13z" />
      </svg>
    );
  }
  return (
    <svg className="v2-store__glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4l.1.1 9.3-9.3v-.2L3.7 2.2l-.1.1z" fill={PLAY.blue} />
      <path d="M16.3 15.3l-3.3-3.3v-.2l3.3-3.3.1.1 3.9 2.2c1.1.6 1.1 1.6 0 2.3l-3.9 2.2h-.1z" fill={PLAY.yellow} />
      <path d="M16.4 15.2L13 11.9l-9.4 9.4c.4.4 1 .4 1.7.1l11.1-6.2z" fill={PLAY.red} />
      <path d="M16.4 8.6L5.3 2.4c-.7-.4-1.3-.3-1.7.1L13 11.9l3.4-3.3z" fill={PLAY.green} />
    </svg>
  );
}

export function StoreButton({ store }: { store: keyof typeof STORES }) {
  const s = STORES[store];
  return (
    <a className="v2-store" href={s.href} target="_blank" rel="noopener noreferrer">
      <Glyph store={store} />
      <span className="v2-store__text">
        <span className="v2-store__lead">{s.lead}</span>
        <span className="v2-store__name">{s.name}</span>
      </span>
    </a>
  );
}
