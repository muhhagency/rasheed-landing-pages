import { Section } from "@/components/v2/ui/Section";
import type { RN_ENGAGE } from "@/content/v2/retailersNew";
import { RtChatPhone } from "./RtChatPhone";

// Chat as the large feature, the receipt ad beside it.
export function RtEngage({ content: c }: { content: typeof RN_ENGAGE }) {
  const { slip, offer } = c.ad;
  return (
    <Section id="engage" tone="deep" label={c.label} className="rt-engage">
      <div className="rt-engage__grid">
        <article className="rt-card rt-engage__card rt-engage__card--chat">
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
          <div className="rt-adslip" role="img" aria-label={c.ad.alt}>
            <div className="rt-adslip__paper">
              <span className="rt-adslip__store">{slip.store}</span>
              <span className="rt-adslip__total"><span>{slip.totalLabel}</span><span>{slip.total}</span></span>
              <div className="rt-adslip__ad">
                <span className="rt-adslip__tag">{c.ad.tag}</span>
                <span className="rt-adslip__value">{offer.value}</span>
                <span className="rt-adslip__title">{offer.title}</span>
                <span className="rt-adslip__sub">{offer.sub}</span>
                <span className="rt-adslip__flag">{offer.flag}</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
