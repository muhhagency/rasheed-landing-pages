import { Section } from "@/components/v2/ui/Section";
import type { RN_ENGAGE } from "@/content/v2/retailersNew";
import { RtChatPhone } from "./RtChatPhone";

// Two cards: feedback and chat, and the receipt ad.
export function RtEngage({ content: c }: { content: typeof RN_ENGAGE }) {
  return (
    <Section id="engage" tone="deep" label={c.label} className="rt-engage">
      <div className="rt-engage__grid">
        <article className="rt-card rt-engage__card">
          <div className="rt-engage__text">
            <p className="rt-engage__kicker">{c.chat.kicker}</p>
            <h2 className="rt-engage__title">{c.chat.title}</h2>
            <p className="rt-card__body">{c.chat.body}</p>
            <p className="rt-engage__note">{c.chat.note}</p>
          </div>
          <div className="rt-engage__phone"><RtChatPhone chat={c.chat} /></div>
        </article>
        <article className="rt-card rt-engage__card">
          <div className="rt-engage__text">
            <p className="rt-engage__kicker">{c.ad.kicker}</p>
            <h2 className="rt-engage__title">{c.ad.title}</h2>
            <p className="rt-card__body">{c.ad.body}</p>
          </div>
          <div className="rt-engage__phone">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.ad.phone.src} alt={c.ad.phone.alt} width={616} height={1256} loading="lazy" />
            <span className="rt-engage__ring" aria-hidden="true"><span className="rt-ad__pill">{c.ad.tag}</span></span>
          </div>
        </article>
      </div>
    </Section>
  );
}
