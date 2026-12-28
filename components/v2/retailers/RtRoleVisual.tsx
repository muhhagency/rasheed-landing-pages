import { Icon } from "@/components/v2/ui/Icon";
import type { RoleVisual } from "@/content/v2/retailersNew";

export function RtRoleVisual({ visual: v }: { visual: RoleVisual }) {
  switch (v.kind) {
    case "phone":
      // eslint-disable-next-line @next/next/no-img-element
      return <img className="rt-rv__phone" src={v.src} alt={v.alt} width={616} height={1256} loading="lazy" />;
    case "photo":
      // eslint-disable-next-line @next/next/no-img-element
      return <img className="rt-rv__photo" src={v.src} alt={v.alt} width={v.width} height={v.height} loading="lazy" />;
    case "gone":
      return (
        <div className="rt-rv__gone">
          <p className="rt-rv__gtitle">{v.title}</p>
          <ul>
            {v.items.map((g) => (
              <li key={g.label}><Icon name={g.icon} /><span>{g.label}</span><Icon name="close" /></li>
            ))}
          </ul>
        </div>
      );
  }
}
