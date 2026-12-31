import type { SH_BUDGET, SH_POCKETS } from "@/content/v2/shoppers";
import { Badge } from "@/components/v2/ui/Badge";
import { Section } from "@/components/v2/ui/Section";
import { ShPhones } from "./ShPhones";

type Content = typeof SH_POCKETS | typeof SH_BUDGET;

// App screens (see ShPhones) beside a heading and lead. Used by the Pockets
// and Plan budgets sections; `flip` puts the phones on the inline-start side.
export function ShPhoneSplit({ content: c, tone, flip = false }: { content: Content; tone: "down" | "up"; flip?: boolean }) {
  const headingId = `sh-${c.id}`;
  const phone = (
    <div className="sh-art sh-art--phones">
      <div className="sh-art__stage">
        <div className={`sh-glow ${flip ? "sh-glow--green" : "sh-glow--violet"}`} />
        <ShPhones shots={c.phones} />
      </div>
    </div>
  );
  const text = (
    <div>
      <Badge icon={c.badge.icon}>{c.badge.label}</Badge>
      <h2 id={headingId} className="v2-h2">{c.title}</h2>
      <p className="v2-lead">{c.lead}</p>
    </div>
  );
  return (
    <Section id={c.id} tone={tone} labelledBy={headingId} className="sh-tight">
      <div className="v2-split">{flip ? <>{phone}{text}</> : <>{text}{phone}</>}</div>
    </Section>
  );
}
