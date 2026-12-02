import { ART, Card, Grid, Pic, SecHead, Sheet, Stage, TrustPocket } from "@/components/site/b/Kit";
import { Tagline } from "@/components/site/b/Tagline";
import { DOORS, HUB_HERO, HUB_JOURNEY } from "@/content/site/hub";

const DOOR_ART = [
  { art: ART.doorYou, icon: "wallet", alt: "Groceries, a receipt and a phone showing the Rasheed home screen" },
  { art: ART.doorRetail, icon: "tap", alt: "A customer taps their phone on a TapCeipt at a shop counter" },
  { art: ART.doorCorp, icon: "buildings", alt: "A laptop showing the corporate portal next to a phone with an expense approval" },
] as const;

const STATIONS = [
  { art: ART.station1, alt: "A phone tap sends a Noor Market receipt" },
  { art: ART.station2, alt: "The receipt lands in the Essentials pocket, Groceries slice" },
  { art: ART.station3, alt: "A work receipt with VAT, cost centre and manager approval" },
];

export function Hub() {
  return (
    <>
      <Stage>
        <div className="b-hero b-hero--center">
          <div>
            <h1>{HUB_HERO.headline}</h1>
            <p className="b-hero__sub">{HUB_HERO.sub}</p>
          </div>
        </div>
        <Pic
          art={ART.hubHero}
          priority
          className="b-hero__art b-hero__art--wide"
          alt="A Noor Market receipt stamped with 10 Green Points, the Essentials pocket and a Green Points card"
        />
      </Stage>

      <Sheet>
        <div className="b-wrap">
          <section className="b-section" aria-labelledby="doors">
            <SecHead id="doors" kicker="Choose your Rasheed" title="Three ways in." />
            <Grid>
              {DOORS.map((d, i) => (
                <Card
                  key={d.href}
                  href={d.href}
                  art={DOOR_ART[i].art}
                  artAlt={DOOR_ART[i].alt}
                  icon={DOOR_ART[i].icon}
                  kicker={d.kicker}
                  title={d.headline}
                  body={d.body}
                  cta={d.cta}
                />
              ))}
            </Grid>
          </section>

          <section className="b-section b-section--tight" aria-label={String(HUB_JOURNEY.headline)}>
            <Tagline kicker={String(HUB_JOURNEY.kicker)} lines={["One receipt,", "three people helped."]} />
            <ol className="b-journey" style={{ marginBlockStart: "clamp(40px, 5vw, 72px)" }}>
              {HUB_JOURNEY.steps.map((s, i) => (
                <li key={i}>
                  <Pic art={STATIONS[i].art} alt={STATIONS[i].alt} />
                  <div className="b-step">
                    <span className="b-step__n" aria-hidden="true">{i + 1}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <TrustPocket />
        </div>
      </Sheet>
    </>
  );
}
