import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_COMPARE } from "@/content/v2/retailersNew";
import { RtHead } from "./RtHead";

// TapCeipt against WhatsApp, SMS and email receipts.
export function RtCompare({ content: c }: { content: typeof RN_COMPARE }) {
  return (
    <Section tone="deep" labelledBy="rt-compare" className="rt-compare">
      <RtHead id="rt-compare" title={c.h2} intro={c.intro} />
      <div className="rt-compare__panel">
        <table className="rt-table">
          <caption className="rt-table__caption">{c.caption}</caption>
          <thead>
            <tr>{c.head.map((h, i) => <th key={i} scope="col" className={i === 1 ? "rt-table__us" : undefined}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r}>
                <th scope="row">{r}</th>
                <td className="rt-table__us"><span className="rt-table__mark rt-table__mark--yes"><Icon name="checkCircle" />{c.yes}</span></td>
                <td><span className="rt-table__mark rt-table__mark--no"><Icon name="closeCircle" />{c.no}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
