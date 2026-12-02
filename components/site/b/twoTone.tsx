import type { ReactNode } from "react";

/** Splits an approved headline so its closing phrase can sit on its own mint line. */
export function twoTone(text: string, tail: string): ReactNode {
  const i = text.lastIndexOf(tail);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <em>{text.slice(i)}</em>
    </>
  );
}
