import { Badge } from "@/components/v2/ui/Badge";
import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_ROLES } from "@/content/v2/retailersNew";
import { RtTwoTone } from "./RtTwoTone";

// Benefits by role, then the kinds of store Rasheed suits best.
export function RtRoles({ content: c }: { content: typeof RN_ROLES }) {
  return (
    <Section id="roles" tone="up" labelledBy="rt-roles" className="rt-roles">
      <Badge icon="users">{c.badge}</Badge>
      <RtTwoTone id="rt-roles" lines={c.h2} />
      <ul className="rt-roles__grid">
        {c.cards.map((k) => (
          <li key={k.title} className="rt-role">
            <span className="rt-pair__icon rt-pair__icon--answer"><Icon name={k.icon} /></span>
            <div>
              <h3 className="rt-role__title">{k.title}</h3>
              <p className="rt-role__body">{k.body}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="rt-best">
        <h3 className="rt-best__title">{c.bestFor.title}</h3>
        <ul className="rt-tags rt-best__tags">
          {c.bestFor.items.map((t) => (
            <li key={t.label}><Icon name={t.icon} />{t.label}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
