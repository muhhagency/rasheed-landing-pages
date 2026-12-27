import { Badge } from "@/components/v2/ui/Badge";
import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_COMPARE } from "@/content/v2/retailersNew";
import { RtTwoTone } from "./RtTwoTone";

// Rasheed against SMS, email and app receipts. Every row is "no" for the
// others and "yes" for Rasheed (client slides).
export function RtCompare({ content: c }: { content: typeof RN_COMPARE }) {
  return (
    <Section tone="up" labelledBy="rt-compare" className="rt-compare">
      <div className="v2-split--head">
        <div>
          <Badge icon="shieldCheck">{c.badge}</Badge>
          <RtTwoTone id="rt-compare" lines={c.h2} />
        </div>
        <p className="rt-intro">{c.intro}</p>
      </div>
      <div className="rt-compare__panel">
        <table className="rt-table">
          <caption className="rt-table__caption">{c.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{c.needHead}</th>
              {c.others.map((o) => <th key={o} scope="col">{o}</th>)}
              <th scope="col" className="rt-table__us">{c.us}</th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r}>
                <th scope="row">{r}</th>
                {c.others.map((o) => (
                  <td key={o}><span className="rt-table__no"><Icon name="close" /><span>{c.no}</span></span></td>
                ))}
                <td className="rt-table__us"><span className="rt-table__yes"><Icon name="check" /><span>{c.yes}</span></span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
