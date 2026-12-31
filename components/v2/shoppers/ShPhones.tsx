// A group of app screens in phone frames on an .sh-art__stage. The first shot
// is the front phone; one more sits behind it, two more fan out on both sides.
export type ShShot = { src: string; alt: string };

export function ShPhones({ shots }: { shots: ShShot[] }) {
  const [front, ...backs] = shots;
  const backRoles = backs.length === 1 ? ["back"] : ["left", "right"];
  const frontRole = backs.length === 0 ? "solo" : backs.length === 1 ? "front" : "center";
  return (
    <>
      {backs.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s.src} className={`sh-shot sh-ph--${backRoles[i]}`} src={s.src} width={616} height={1256} alt={s.alt} loading="lazy" />
      ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`sh-shot sh-ph--${frontRole}`} src={front.src} width={616} height={1256} alt={front.alt} loading="lazy" />
    </>
  );
}
