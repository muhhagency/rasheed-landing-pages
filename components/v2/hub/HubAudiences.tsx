import Link from "next/link";
import { Icon, type IconName } from "@/components/v2/ui/Icon";

// One line per audience, in the stats row's place, with the same thin dividers.
export function HubAudiences({ label, items }: {
  label: string;
  items: { icon: IconName; title: string; text: string; href: string }[];
}) {
  return (
    <nav aria-label={label} className="hub-aud">
      <ul className="hub-aud__list">
        {items.map((a) => (
          <li key={a.href}>
            <Link href={a.href} className="hub-aud__item">
              <span className="hub-aud__icon"><Icon name={a.icon} /></span>
              <span className="hub-aud__title">{a.title}<Icon name="arrowRight" /></span>
              <span className="hub-aud__text">{a.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
