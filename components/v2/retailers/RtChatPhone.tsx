import { Icon } from "@/components/v2/ui/Icon";
import type { RN_ENGAGE } from "@/content/v2/retailersNew";

// Drawn sample of the store chat inside the shared phone frame: the receipt it
// belongs to with its rating, the conversation, and the message field.
// "Rate your visit" and the colours follow the app's own feedback screen.
export function RtChatPhone({ chat: c }: { chat: typeof RN_ENGAGE.chat }) {
  return (
    <div className="rt-chat" role="img" aria-label={c.alt}>
      <div className="rt-chat__screen">
        <div className="rt-chat__top">
          <span className="rt-chat__clock">{c.clock}</span>
          <span className="rt-chat__head">
            <Icon name="chevronLeft" />
            <span className="rt-chat__avatar"><Icon name="store" /></span>
            <span className="rt-chat__name"><b>{c.store}</b>{c.branch}</span>
          </span>
        </div>
        <div className="rt-chat__body">
          <div className="rt-chat__card">
            <span className="rt-chat__receipt"><Icon name="receipt" /><span>{c.receipt.items}</span><b>{c.receipt.total}</b></span>
            <span className="rt-chat__rate">{c.rate}</span>
            <span className="rt-chat__stars">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="starSolid" className={i < c.stars ? undefined : "rt-chat__off"} />)}</span>
          </div>
          {c.messages.map((m) => <span key={m.text} className={`rt-chat__msg rt-chat__msg--${m.from}`}>{m.text}</span>)}
        </div>
        <div className="rt-chat__write"><span>{c.placeholder}</span><span className="rt-chat__send"><Icon name="arrowUp" /></span></div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="rt-chat__frame" src="/v2/phone-frame.webp" alt="" width={616} height={1256} loading="lazy" />
    </div>
  );
}
