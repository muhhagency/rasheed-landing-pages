import { ART, Badge, Card, Closing, Faq, Grid, Num, Orbit, Panel, Pic, SecHead, Sheet, Stage, TrustPocket } from "@/components/site/b/Kit";
import { Tagline } from "@/components/site/b/Tagline";
import { twoTone } from "@/components/site/b/twoTone";
import { Button } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { IMAGES } from "@/components/ui/assetManifest";
import { CONTACT_CTA_LABEL, CONTACT_EMAIL_HREF, PHONE_HREF, PHONE_LABEL } from "@/components/layout/contact";
import { FINAL_CTA, HERO, HOW, LOYALTY, MEET, PORTAL, VISION } from "@/content/retailer";
import { FAQ_RETAILER } from "@/content/site/faq";

const contact = (
  <>
    <Button href={CONTACT_EMAIL_HREF} size="lg">{CONTACT_CTA_LABEL}</Button>
    <Button href={PHONE_HREF} size="lg" variant="secondary">{PHONE_LABEL}</Button>
  </>
);

const PILLAR_ICON = ["store", "tap", "users", "megaphone"] as const;

export function Retailer() {
  return (
    <>
      <Stage>
        <div className="b-hero">
          <div>
            <h1>{twoTone(HERO.headline, "into a customer moment.")}</h1>
            <p className="b-hero__sub">{HERO.sub}</p>
            <div className="b-actions">{contact}</div>
          </div>
          <Pic
            art={ART.retailerHero}
            priority
            className="b-hero__art"
            alt="A customer taps their phone on a TapCeipt at a shop counter, and a Noor Market receipt prints into Rasheed"
          />
        </div>
      </Stage>

      <Sheet>
        <div className="b-wrap">
          <section className="b-section" id="why-tapceipt">
            <SecHead kicker={MEET.kicker} title={MEET.headline} body={MEET.body} />
            <figure className="b-panel">
              <ResponsiveImage asset={IMAGES.tapceiptMacro} alt="A phone held close to a TapCeipt reading Tap for receipt" sizes="(min-width: 900px) 1280px, 100vw" />
            </figure>
          </section>

          <section className="b-section" id="portal">
            <SecHead kicker={PORTAL.kicker} title={PORTAL.headline} body={PORTAL.body} />
            <div className="b-stack">
              <Panel art={ART.retailPortal} label="Portal design preview, sample data" alt="Retailer portal overview with receipts, sales on TapCeipt, branches and alerts" />
              <Grid cols={4}>
                {PORTAL.pillars.map((p, i) => (
                  <Card key={i} short visual={<Orbit name={PILLAR_ICON[i]} />} title={p.name} body={p.body} />
                ))}
              </Grid>
            </div>
          </section>

          <section className="b-section" id="loyalty" aria-label={LOYALTY.kicker}>
            <Tagline lines={["The receipt is only", "the beginning."]} />
            <div style={{ marginBlockStart: "clamp(40px, 5vw, 72px)" }}>
              <Card art={ART.loyalty} artAlt="A sample offer found on a receipt: SAR 20 off at any Noor Market branch" icon="megaphone" title={LOYALTY.kicker} body={LOYALTY.body} />
            </div>
          </section>

          <section className="b-section" id="vision-2030">
            <SecHead kicker={VISION.kicker} title={VISION.headline} body={VISION.body} />
            <div className="b-paper">
              <div className="b-paper__photo">
                <ResponsiveImage asset={IMAGES.tapceiptDark} alt="The TapCeipt stand: Tap for receipt" sizes="(min-width: 900px) 520px, 100vw" />
              </div>
              <ul>
                <li>
                  <Badge name="tap" ring={false} />
                  <div>
                    <h3>One tap at the register</h3>
                    <p>The customer holds their phone close and the receipt drops straight into Rasheed.</p>
                  </div>
                </li>
                <li>
                  <Badge name="receipt" ring={false} />
                  <div>
                    <h3>No paper, no email</h3>
                    <p>No wasted print rolls.</p>
                  </div>
                </li>
                <li>
                  <Badge name="plant" ring={false} />
                  <div>
                    <h3>Built for a paperless Saudi Arabia</h3>
                    <p>Aligned with Vision 2030 and the Saudi Green Initiative.</p>
                  </div>
                </li>
              </ul>
            </div>
          </section>

          <section className="b-section">
            <SecHead kicker={HOW.kicker} title={HOW.headline} />
            <Grid>
              {HOW.steps.map((s, i) => (
                <Card key={i} short visual={<Num n={i + 1} />} title={s.title} body={s.body} />
              ))}
            </Grid>
          </section>

          <section className="b-section" id="faq">
            <SecHead kicker="FAQ" title="Questions people ask" />
            <Faq items={FAQ_RETAILER} />
          </section>

          <TrustPocket />
          <Closing title={FINAL_CTA.headline} body={FINAL_CTA.body}>{contact}</Closing>
        </div>
      </Sheet>
    </>
  );
}
