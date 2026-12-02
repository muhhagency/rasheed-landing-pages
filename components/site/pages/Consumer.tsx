import Image from "next/image";
import { ART, Card, Closing, Faq, Grid, Orbit, Panel, Pic, SecHead, Sheet, Stage, TrustPocket } from "@/components/site/b/Kit";
import { Tagline } from "@/components/site/b/Tagline";
import { twoTone } from "@/components/site/b/twoTone";
import { StoreButton } from "@/components/ui/StoreButton";
import { CABINET, CAPTURE, FINAL_CTA, HERO, POCKETS, REWARDS } from "@/content/consumer";
import { FAQ_CONSUMER } from "@/content/site/faq";

const MODE_ICON = { Voice: "mic", Photo: "camera", File: "file" } as const;
const POCKET_ART = [
  { art: ART.pocketPersonal, alt: "The Essentials pocket: 1,962 spent, 3,038 left this month" },
  { art: ART.pocketShared, alt: "The Family pocket: 2,480 spent, 2,520 left this month" },
  { art: ART.pocketFallah, alt: "An AlUla trip Fallah: 1,240 spent, you get back 190" },
];

export function Consumer() {
  return (
    <>
      <Stage>
        <div className="b-hero">
          <div>
            <h1>{twoTone(HERO.headline, "your life.")}</h1>
            <p className="b-hero__sub">{HERO.sub}</p>
            <div className="b-actions">
              <StoreButton store="appstore" tone="light" />
              <StoreButton store="googleplay" tone="light" />
            </div>
          </div>
          <Pic
            art={ART.consumerHero}
            priority
            className="b-hero__art"
            alt="Rasheed shows 9,318 left to spend this month above the Essentials pocket, with a 10 Green Points stamp"
          />
        </div>
      </Stage>

      <Sheet>
        <div className="b-wrap">
          <section className="b-section" id="tapceipt">
            <SecHead kicker={CAPTURE.kicker} title={CAPTURE.headline} body={CAPTURE.body} />
            <Grid cols={4}>
              <Card visual={<Orbit name="tap" />} title={CAPTURE.hero.name} body={CAPTURE.hero.body} />
              {CAPTURE.modes.map((m) => (
                <Card key={m.name} visual={<Orbit name={MODE_ICON[m.name as keyof typeof MODE_ICON]} />} title={m.name} body={m.body} />
              ))}
            </Grid>
          </section>

          <section className="b-section" id="features">
            <SecHead kicker={POCKETS.kicker} title={POCKETS.headline} body={POCKETS.sub} />
            <Grid>
              {POCKETS.cards.map((c, i) => (
                <Card key={c.name} art={POCKET_ART[i].art} artAlt={POCKET_ART[i].alt} title={c.name} body={c.body} />
              ))}
            </Grid>
            <p className="b-note">{POCKETS.slicesCallout}</p>
          </section>

          <section className="b-section" id="rewards" aria-label={REWARDS.kicker}>
            <Tagline lines={["Spend smarter.", "Grow greener."]} />
            <div style={{ marginBlockStart: "clamp(40px, 5vw, 72px)" }}>
              <Grid cols={2}>
                <Card
                  art={ART.greenScore}
                  artAlt="Green Score tiers: Leaf, Plant, Tree and Forest, with Plant reached"
                  icon="leaf"
                  title={REWARDS.greenScore.name}
                  body={REWARDS.greenScore.body}
                />
                <Card
                  art={ART.offersHub}
                  artAlt="A sample offer: SAR 20 off at any Noor Market branch"
                  icon="ticket"
                  title={REWARDS.offersHub.name}
                  body={REWARDS.offersHub.body}
                />
              </Grid>
            </div>
          </section>

          <section className="b-section" id="cabinet">
            <SecHead kicker={CABINET.kicker} title={CABINET.headline} body={CABINET.body} />
            <Panel art={ART.cabinet} icon="archive" alt="A drawer of warranty cards, a gift voucher and a pill box, next to the Cabinet screen in Rasheed" />
          </section>

          <section className="b-section" id="faq">
            <SecHead kicker="FAQ" title="Questions people ask" />
            <Faq items={FAQ_CONSUMER} />
          </section>

          <TrustPocket />

          <Closing id="cta" title={FINAL_CTA.headline} body={FINAL_CTA.body}>
            <StoreButton store="appstore" tone="light" />
            <StoreButton store="googleplay" tone="light" />
            <div className="qrs">
              <figure>
                <Image src="/images/qr-appstore.png" alt="QR code to download Rasheed on the App Store" width={140} height={140} />
                <figcaption>iOS</figcaption>
              </figure>
              <figure>
                <Image src="/images/qr-googleplay.png" alt="QR code to download Rasheed on Google Play" width={140} height={140} />
                <figcaption>Android</figcaption>
              </figure>
            </div>
          </Closing>
        </div>
      </Sheet>
    </>
  );
}
