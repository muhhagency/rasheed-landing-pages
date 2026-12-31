// The brand coin (Coin 01 and 02 from the illustration set, with the Rasheed mark on the face, since the
// site shows no currency symbols) and the gift box, rendered from one 3D file. Always decorative.
const ART = {
  "coin-left": [480, 520],
  "coin-right": [480, 528],
  "coin-stack": [720, 470],
  gift: [960, 919],
} as const;

export function Reward3D({ name, className }: { name: keyof typeof ART; className?: string }) {
  const [width, height] = ART[name];
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={`/v2/3d-${name}.webp`} alt="" width={width} height={height} loading="lazy" />;
}
