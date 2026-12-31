import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_TAP } from "@/content/v2/retailersNew";

// Three steps, each with its own picture. The POS drawing repeats the step
// text, so it is hidden from screen readers.
export function RtTap({ content: c }: { content: typeof RN_TAP }) {
  const row = ([a, b]: string[]) => <span key={a} className="rt-pos__row"><span>{a}</span><span>{b}</span></span>;
  const pictures = [
    <span key="pos" className="rt-pos" aria-hidden="true">
      <span className="rt-pos__screen">
        <span className="rt-pos__title">{c.pos.title}</span>
        {c.pos.lines.map(row)}
        <span className="rt-pos__row rt-pos__row--total"><span>{c.pos.totalLabel}</span><span>{c.pos.total}</span></span>
        <span className="rt-pos__pay">{c.pos.pay}</span>
      </span>
      <span className="rt-pos__neck" /><span className="rt-pos__base" />
    </span>,
    // eslint-disable-next-line @next/next/no-img-element
    <img key="tap" className="rt-tap__photo" src={c.photo.src} alt={c.photo.alt} width={c.photo.width} height={c.photo.height} loading="lazy" />,
    // eslint-disable-next-line @next/next/no-img-element
    <img key="phone" className="rt-tap__phone" src={c.phone.src} alt={c.phone.alt} width={616} height={1256} loading="lazy" />,
  ];
  return (
    <Section id="how" tone="deep" labelledBy="rt-tap" className="rt-tap">
      <h2 id="rt-tap" className="v2-h2 rt-center">{c.h2}</h2>
      <ol className="rt-tap__grid">
        {c.steps.map((s, i) => (
          <li key={s.title} className="rt-card rt-tap__card">
            <div className="rt-tap__pic">
              {pictures[i]}
              <span className="rt-num rt-tap__num" aria-hidden="true">0{i + 1}</span>
            </div>
            <div className="rt-tap__text">
              <h3 className="rt-card__title">{s.title}</h3>
              <p className="rt-card__body">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="rt-tap__note"><Icon name="device" /><span><b>{c.note.strong}</b> {c.note.text}</span></p>
    </Section>
  );
}
