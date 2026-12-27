// Two-line section heading: the second line in mint.
export function RtTwoTone({ id, lines }: { id: string; lines: string[] }) {
  return (
    <h2 id={id} className="v2-h2 rt-two">
      <span>{lines[0]}</span> <span className="rt-two__accent">{lines[1]}</span>
    </h2>
  );
}
