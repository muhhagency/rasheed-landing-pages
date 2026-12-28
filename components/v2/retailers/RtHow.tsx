import { Badge } from "@/components/v2/ui/Badge";
import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_HOW } from "@/content/v2/retailersNew";
import { RtTwoTone } from "./RtTwoTone";

type Content = typeof RN_HOW;

function Pos({ c }: { c: Content }) {
  return (
    <span className="rt-pos">
      <span className="rt-pos__label">{c.posLabel}</span>
      <span className="rt-pos__line" /><span className="rt-pos__line rt-pos__line--short" />
      <span className="rt-pos__total">{c.posTotal}</span>
    </span>
  );
}

function Device({ c }: { c: Content }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="rt-dev" src={c.device.src} alt="" width={c.device.width} height={c.device.height} loading="lazy" />;
}

// Three steps, each with its own picture. The first two are diagrams that the
// step text already describes, so they are hidden from screen readers.
export function RtHow({ content: c }: { content: Content }) {
  const pictures = [
    <div key="plug" className="rt-how__pic rt-how__pic--plug" aria-hidden="true">
      <Device c={c} />
      <span className="rt-how__cable"><span className="rt-how__usb"><Icon name="plug" />{c.usb}</span></span>
      <Pos c={c} />
    </div>,
    <div key="route" className="rt-how__pic rt-how__pic--route" aria-hidden="true">
      <Pos c={c} />
      <span className="rt-how__path rt-how__path--off" />
      <span className="rt-how__printer"><Icon name="printer" /><span>{c.printer}</span></span>
      <span className="rt-how__path rt-how__path--on"><Icon name="receipt" /></span>
      <Device c={c} />
    </div>,
    <div key="tap" className="rt-how__pic rt-how__pic--photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.photo.src} alt={c.photo.alt} width={c.photo.width} height={c.photo.height} loading="lazy" />
    </div>,
  ];
  return (
    <Section id="how" tone="raised" labelledBy="rt-how" className="rt-how">
      <div className="v2-split--head">
        <div>
          <Badge icon="plug">{c.badge}</Badge>
          <RtTwoTone id="rt-how" lines={c.h2} plain />
        </div>
        <p className="rt-intro">{c.intro}</p>
      </div>
      <ol className="rt-how__grid">
        {c.steps.map((s, i) => (
          <li key={s.title} className="rt-how__card">
            {pictures[i]}
            <div className="rt-how__text">
              <span className="rt-num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="rt-how__title">{s.title}</h3>
                <p className="rt-how__body">{s.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="rt-how__note"><Icon name="shieldCheck" /><span><b>{c.note.strong}</b> {c.note.text}</span></p>
    </Section>
  );
}
