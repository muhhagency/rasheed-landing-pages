import { Icon } from "@/components/v2/ui/Icon";
import { HubMedia } from "./HubMedia";

// Panel layout: the hub video inside a rounded Design System v2 panel, with
// a chip floating over its corner. Used when HUB_LAYOUT is "panel".
export function HubPanel({ alt, chip }: { alt: string; chip: string }) {
  return (
    <div className="hub-panel">
      <HubMedia alt={alt} />
      <div className="hub-panel__chip" aria-hidden="true">
        <span className="hub-panel__chip-icon"><Icon name="nfc" /></span>
        <span>{chip}</span>
      </div>
    </div>
  );
}
