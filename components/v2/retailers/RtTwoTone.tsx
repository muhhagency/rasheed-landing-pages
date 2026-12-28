// Two-line section heading. The second line is mint unless `plain`.
export function RtTwoTone({ id, lines, plain }: { id: string; lines: string[]; plain?: boolean }) {
  return (
    <h2 id={id} className="v2-h2 rt-two">
      <span>{lines[0]}</span> <span className={plain ? undefined : "rt-two__accent"}>{lines[1]}</span>
    </h2>
  );
}
