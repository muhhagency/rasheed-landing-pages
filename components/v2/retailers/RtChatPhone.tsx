import { Icon } from "@/components/v2/ui/Icon";
import type { RN_ENGAGE } from "@/content/v2/retailersNew";

// Drawn sample of the receipt rating and chat, inside the shared phone frame.
export function RtChatPhone({ chat: c }: { chat: typeof RN_ENGAGE.chat }) {
  return (
    <div className="rt-chat" role="img" aria-label={c.alt}>
      <div className="rt-chat__screen">
        <span className="rt-chat__store"><Icon name="store" />{c.store}</span>
        <span className="rt-chat__rate">
          {c.rate}
          <span className="rt-chat__stars">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="starSolid" />)}</span>
        </span>
        {c.messages.map((m) => <span key={m.text} className={`rt-chat__msg rt-chat__msg--${m.from}`}>{m.text}</span>)}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="rt-chat__frame" src="/v2/phone-frame.webp" alt="" width={616} height={1256} loading="lazy" />
    </div>
  );
}
