"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { id: string; label: ReactNode; panel: ReactNode };

// Tabs with roving focus: arrow keys, Home and End move between roles.
export function RtRoleTabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent) {
    const n = tabs.length;
    const next = { ArrowDown: on + 1, ArrowRight: on + 1, ArrowUp: on - 1, ArrowLeft: on - 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next + n) % n;
    setOn(i);
    refs.current[i]?.focus();
  }

  return (
    <div className="rt-tabs">
      <div className="rt-tabs__list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`rt-tab-${t.id}`}
            aria-controls={`rt-panel-${t.id}`}
            aria-selected={i === on}
            tabIndex={i === on ? 0 : -1}
            className="rt-tabs__tab"
            onClick={() => setOn(i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="rt-tabs__panels">
        {tabs.map((t, i) => (
          <div key={t.id} role="tabpanel" id={`rt-panel-${t.id}`} aria-labelledby={`rt-tab-${t.id}`} tabIndex={i === on ? 0 : -1} className="rt-tabs__panel" data-on={i === on || undefined}>
            {t.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
