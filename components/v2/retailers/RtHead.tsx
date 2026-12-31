import type { ReactNode } from "react";

// Section heading on the new Retailers page: title at the start, intro beside it.
export function RtHead({ id, title, intro }: { id: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div className="v2-split--head">
      <h2 id={id} className="v2-h2">{title}</h2>
      {intro && <p className="rt-intro">{intro}</p>}
    </div>
  );
}
