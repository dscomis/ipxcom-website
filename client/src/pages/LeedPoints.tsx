import Layout from "@/components/Layout";
import {
  Bullets,
  Btn,
  CTABand,
  PageHero,
  Panel,
  Reveal,
  Section,
} from "@/components/primitives";
import { images } from "@/data/images";
import { leedCategories, leedIntro, leedLevels } from "@/data/leed";

export default function LeedPoints() {
  return (
    <Layout title="LEED Points & Categories — Spartan Buildings">
      <PageHero
        stamp="SP-L0 · LEED POINTS"
        title="LEED categories — and the points that are easy to attain."
        lede="Some credits are expensive to chase after the fact and almost free when they are designed in. These are the categories where Spartan's envelope, glazing, lighting and controls work earn points as a consequence of doing the job properly."
        image={images.leedPoints}
        imageAlt="Automated shades cutting direct sun across a contemporary interior"
      >
        <Btn href="/quote">Request a Quote</Btn>
        <Btn href="/certifications" variant="line">
          Certifications
        </Btn>
      </PageHero>

      <Section stamp="SP-L1 · HOW POINTS WORK">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div className="space-y-5 text-fg-dim">
            {leedIntro.map((p) => (
              <p key={p.slice(0, 30)}>{p}</p>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-px border border-line bg-line">
            {leedLevels.map((l) => (
              <div key={l.level} className="bg-ink-2 p-5">
                <div className="font-display text-lg font-extrabold text-brand">{l.level}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section stamp="SP-L2 · CATEGORIES" title="Seven categories where the design does the work." tone="ink-2">
        <div className="space-y-6">
          {leedCategories.map((c, i) => (
            <Reveal key={c.code} delay={i * 20}>
              <Panel className="p-6 md:p-8">
                <div className="flex flex-wrap items-baseline gap-4">
                  <span className="stamp">{c.code}</span>
                  <h3 className="font-display text-2xl font-extrabold text-white md:text-3xl">
                    {c.title}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                    {c.headline}
                  </span>
                </div>
                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-fg-dim md:text-base">
                  {c.intro}
                </p>
                <div className="mt-5 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-start">
                  <div className="space-y-4 text-sm leading-relaxed text-fg-dim md:text-base">
                    {c.paragraphs.map((p) => (
                      <p key={p.slice(0, 30)}>{p}</p>
                    ))}
                  </div>
                  {c.bullets && (
                    <div className="lg:border-l lg:border-line lg:pl-6">
                      <Bullets items={c.bullets} />
                    </div>
                  )}
                </div>
              </Panel>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section stamp="SP-L3 · WHY IT WORKS" title="Points that come from performance, not paperwork.">
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {[
            {
              t: "Envelope first",
              b: "A SIP structure uses approximately half the energy of a conventional building and can be erected three times faster — which is where the energy credits are actually earned.",
            },
            {
              t: "Glazing and daylight",
              b: "Low-E glazing and automated shading let the building admit daylight without glare, which is what the lighting and daylight credits are measuring.",
            },
            {
              t: "Controls that keep performing",
              b: "Dimming, occupancy control, metering and reporting all sit on the automation platform — and LEED requires the results to be reported, not just designed.",
            },
          ].map((c) => (
            <div key={c.t} className="bg-ink-2 p-6">
              <h3 className="font-display text-lg font-extrabold text-white">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{c.b}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn href="/services/sip-building-envelope" variant="line">
            SIP envelope
          </Btn>
          <Btn href="/services/windows-doors" variant="line">
            Windows &amp; doors
          </Btn>
          <Btn href="/services/green-roofing" variant="line">
            Green roofing
          </Btn>
        </div>
      </Section>

      <CTABand
        stamp="SP-L4 · NEXT STEP"
        title="Tell us the rating level you are chasing."
        body="We will map the credits, identify which ones the design already earns, and document the evidence trail."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
