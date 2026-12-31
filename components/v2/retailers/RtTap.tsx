import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_TAP } from "@/content/v2/retailersNew";
import { RtHead } from "./RtHead";

// One counter scene: the sale on the POS, the tap, the receipt on the phone.
// Each step sits under its part of the scene.
export function RtTap({ content: c }: { content: typeof RN_TAP }) {
  return (
    <Section id="how" tone="deep" labelledBy="rt-tap" className="rt-tap">
      <RtHead id="rt-tap" title={c.h2} />
      <div className="rt-scene">
        <div className="rt-scene__stage" role="img" aria-label={c.alt}>
          <div className="rt-scene__spot">
            <div className="rt-pos">
              <div className="rt-pos__screen">
                <span className="rt-pos__title">{c.pos.title}</span>
                {c.pos.lines.map(([a, b]) => <span key={a} className="rt-pos__row rt-pos__row--line"><span>{a}</span><span>{b}</span></span>)}
                <span className="rt-pos__row rt-pos__row--total"><span>{c.pos.totalLabel}</span><span>{c.pos.total}</span></span>
                <span className="rt-pos__pay">{c.pos.pay}</span>
              </div>
              <span className="rt-pos__neck" /><span className="rt-pos__base" />
            </div>
          </div>
          <span className="rt-scene__cable"><span /></span>
          <div className="rt-scene__spot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rt-scene__device" src={c.device.src} alt="" width={c.device.width} height={c.device.height} loading="lazy" />
          </div>
          <span className="rt-scene__waves"><span /><span /><span /></span>
          <div className="rt-scene__spot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rt-scene__phone" src={c.phone} alt="" width={616} height={1256} loading="lazy" />
          </div>
        </div>
        <ol className="rt-scene__steps">
          {c.steps.map((s, i) => (
            <li key={s.title}>
              <span className="rt-scene__num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="rt-card__title">{s.title}</h3>
                <p className="rt-card__body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p className="rt-tap__note"><Icon name="device" /><span><b>{c.note.strong}</b> {c.note.text}</span></p>
    </Section>
  );
}
