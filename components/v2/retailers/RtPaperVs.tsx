import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_PAPERLESS } from "@/content/v2/retailersNew";
import { RtHead } from "./RtHead";
import { RtPaperSlip } from "./RtPaperSlip";

// One panel, two halves: faded paper against the TapCeipt device.
export function RtPaperVs({ content: c }: { content: typeof RN_PAPERLESS }) {
  const d = c.digital.device;
  return (
    <Section tone="deep" labelledBy="rt-vs" className="rt-vs">
      <RtHead id="rt-vs" title={c.h2} />
      <div className="rt-vs__panel">
        <article className="rt-vs__side rt-vs__side--paper">
          <div className="rt-vs__text">
            <h3 className="rt-vs__title">{c.paper.title}</h3>
            <ul className="rt-vs__list">{c.paper.items.map((t) => <li key={t}><Icon name="close" />{t}</li>)}</ul>
          </div>
          <div className="rt-vs__pic"><RtPaperSlip paper={c.paper.slip} /></div>
        </article>
        <article className="rt-vs__side rt-vs__side--digital">
          <div className="rt-vs__text">
            <h3 className="rt-vs__title">{c.digital.title}</h3>
            <ul className="rt-vs__list rt-vs__list--yes">{c.digital.items.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
          </div>
          <div className="rt-vs__pic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rt-vs__device" src={d.src} alt="" width={d.width} height={d.height} loading="lazy" />
          </div>
        </article>
      </div>
    </Section>
  );
}
