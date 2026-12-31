import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_PAPERLESS } from "@/content/v2/retailersNew";
import { RtPaperSlip } from "./RtPaperSlip";

// Paper receipts against TapCeipt receipts, side by side.
export function RtPaperVs({ content: c }: { content: typeof RN_PAPERLESS }) {
  return (
    <Section tone="deep" labelledBy="rt-vs" className="rt-vs">
      <h2 id="rt-vs" className="v2-h2 rt-center">{c.h2}</h2>
      <div className="rt-vs__grid">
        <article className="rt-card rt-vs__card">
          <div className="rt-vs__pic"><RtPaperSlip paper={c.paper.slip} /></div>
          <div className="rt-vs__text">
            <h3 className="rt-card__title">{c.paper.title}</h3>
            <ul className="rt-vs__list">{c.paper.items.map((t) => <li key={t}><Icon name="close" />{t}</li>)}</ul>
          </div>
        </article>
        <article className="rt-card rt-card--mint rt-vs__card">
          <div className="rt-vs__pic" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rt-vs__device" src={c.digital.device.src} alt="" width={c.digital.device.width} height={c.digital.device.height} loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rt-vs__phone" src={c.digital.phone} alt="" width={616} height={1256} loading="lazy" />
          </div>
          <div className="rt-vs__text">
            <h3 className="rt-card__title">{c.digital.title}</h3>
            <ul className="rt-vs__list rt-vs__list--yes">{c.digital.items.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
          </div>
        </article>
      </div>
    </Section>
  );
}
