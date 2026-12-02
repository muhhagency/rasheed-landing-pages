import { ART, Card, Closing, Faq, Grid, Num, Orbit, Panel, Pic, SecHead, Sheet, Stage, TrustPocket } from "@/components/site/b/Kit";
import { Tagline } from "@/components/site/b/Tagline";
import { twoTone } from "@/components/site/b/twoTone";
import { Button } from "@/components/ui/Button";
import { CONTACT_CTA_LABEL, CONTACT_EMAIL_HREF, PHONE_HREF, PHONE_LABEL } from "@/components/layout/contact";
import { CAPTURE, CONTROL, FINAL_CTA, HERO, HOW, POCKET, REPORTS } from "@/content/corporate";
import { FAQ_CORPORATE } from "@/content/site/faq";

const contact = (
  <>
    <Button href={CONTACT_EMAIL_HREF} size="lg">{CONTACT_CTA_LABEL}</Button>
    <Button href={PHONE_HREF} size="lg" variant="secondary">{PHONE_LABEL}</Button>
  </>
);

const PILLAR_ICON = ["users", "chart", "user", "eye"] as const;
const MODE_ICON = { Photo: "camera", Voice: "mic", File: "file" } as const;

export function Corporate() {
  return (
    <>
      <Stage>
        <div className="b-hero">
          <div>
            <h1>{twoTone(HERO.headline, "built for teams.")}</h1>
            <p className="b-hero__sub">{HERO.sub}</p>
            <div className="b-actions">{contact}</div>
          </div>
          <Pic
            art={ART.corporateHero}
            priority
            className="b-hero__art"
            alt="The corporate portal on a laptop, an expense approval on a phone, the Marketing business pocket and an approved work receipt"
          />
        </div>
      </Stage>

      <Sheet>
        <div className="b-wrap">
          <section className="b-section" id="business-pocket">
            <SecHead kicker={POCKET.kicker} title={POCKET.headline} body={POCKET.body} />
            <Panel art={ART.teamPocket} icon="users" alt="The Marketing business pocket, 62,400 spent and 17,600 left, shared by 24 people across 4 slices" />
          </section>

          <section className="b-section" id="team">
            <SecHead kicker={CONTROL.kicker} title={CONTROL.headline} />
            <div className="b-stack">
              <Panel art={ART.corpPortal} label="Portal design preview, sample data" alt="Corporate portal overview with spend, budget left, approvals and departments" />
              <Grid cols={4}>
                {CONTROL.pillars.map((p, i) => (
                  <Card key={p.name} short visual={<Orbit name={PILLAR_ICON[i]} />} title={p.name} body={p.body} />
                ))}
              </Grid>
            </div>
          </section>

          <section className="b-section" id="capture">
            <SecHead kicker={CAPTURE.kicker} title={CAPTURE.headline} body={CAPTURE.body} />
            <Grid>
              {CAPTURE.modes.map((m) => (
                <Card key={m.name} visual={<Orbit name={MODE_ICON[m.name as keyof typeof MODE_ICON]} />} title={m.name} body={m.body} />
              ))}
            </Grid>
          </section>

          <section className="b-section" id="reports" aria-label={REPORTS.kicker}>
            <Tagline lines={["Clean records.", "Every riyal traced."]} />
            <p className="b-lead" style={{ textAlign: "center" }}>{REPORTS.body}</p>
            <div style={{ marginBlockStart: "clamp(40px, 5vw, 72px)" }}>
              <Panel art={ART.reports} icon="report" alt="Reports by department, by slice and by employee, with a work receipt showing amount, VAT, cost centre and approval" />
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
            <Faq items={FAQ_CORPORATE} />
          </section>

          <TrustPocket />
          <Closing title={FINAL_CTA.headline} body={FINAL_CTA.body}>{contact}</Closing>
        </div>
      </Sheet>
    </>
  );
}
