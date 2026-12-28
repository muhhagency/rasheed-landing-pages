import { Badge } from "@/components/v2/ui/Badge";
import { Icon } from "@/components/v2/ui/Icon";
import { Section } from "@/components/v2/ui/Section";
import type { RN_ROLES } from "@/content/v2/retailersNew";
import { RtRoleTabs } from "./RtRoleTabs";
import { RtRoleVisual } from "./RtRoleVisual";
import { RtTwoTone } from "./RtTwoTone";

// Benefits by role, then the kinds of store Rasheed suits best.
export function RtRoles({ content: c }: { content: typeof RN_ROLES }) {
  return (
    <Section id="roles" tone="up" labelledBy="rt-roles" className="rt-roles">
      <Badge icon="users">{c.badge}</Badge>
      <RtTwoTone id="rt-roles" lines={c.h2} plain />
      <RtRoleTabs
        label={c.tabsLabel}
        tabs={c.roles.map((r) => ({
          id: r.role.toLowerCase().replace(/ /g, "-"),
          label: <><Icon name={r.icon} />{r.role}</>,
          panel: (
            <>
              <div className="rt-tabs__text">
                <h3 className="rt-tabs__title">{r.title}</h3>
                <p className="rt-tabs__body">{r.body}</p>
              </div>
              <div className="rt-tabs__visual"><RtRoleVisual visual={r.visual} /></div>
            </>
          ),
        }))}
      />
      <div className="rt-best">
        <h3 className="rt-best__title">{c.bestFor.title}</h3>
        <ul className="rt-tags">
          {c.bestFor.items.map((t) => (
            <li key={t.label}><Icon name={t.icon} />{t.label}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
