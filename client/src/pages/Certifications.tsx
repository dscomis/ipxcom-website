import Layout from "@/components/Layout";
import { Btn, CTABand, PageHero, Panel, Reveal, Section } from "@/components/primitives";
import { images } from "@/data/images";
import { certifications } from "@/data/site";
import { leedLevels } from "@/data/leed";

export default function Certifications() {
  return (
    <Layout title="Certifications — Spartan Buildings">
      <PageHero
        stamp="SP-C0 · CERTIFICATIONS"
        title="A certification is an audit, not a claim."
        lede="Green home certifications serve many purposes and have value for homeowners, builders, buyers and society in general. Those that reach home certifications are assured a higher quality home, and certification ensures there is third-party verification of the work carried out by builders. On resale, homes that carry certifications have increased value."
        image={images.leedGreen}
        imageAlt="Certified green building with a planted roof at dusk"
      >
        <Btn href="/quote">Request a Quote</Btn>
        <Btn href="/leed-points" variant="line">
          LEED points
        </Btn>
      </PageHero>

      <Section stamp="SP-C1 · CERTIFICATION PROGRAMMES" title="What we document, and what it is worth.">
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 30}>
              <Panel className="h-full p-6">
                <h3 className="font-display text-xl font-extrabold text-white">{c.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-fg-dim">{c.body}</p>
              </Panel>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        stamp="SP-C2 · LEED RATING LEVELS"
        title="Certified. Silver. Gold. Platinum."
        lede="Projects pursuing LEED certification earn points for green building strategies across several categories. Based on the number of points achieved, a project earns one of four rating levels."
        tone="ink-2"
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {leedLevels.map((l, i) => (
            <div key={l.level} className="bg-ink-2 p-6">
              <span className="font-mono text-xs text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-extrabold text-white">{l.level}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{l.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-fg-dim">
          Using Spartan to build a SIP building structure earns points in the envelope category —
          and because the envelope, the glazing, the lighting and the controls are designed
          together, the credits reinforce each other rather than being pursued one at a time.
        </p>
      </Section>

      <Section
        stamp="SP-C3 · INCENTIVES"
        title="Tax credits, deductions and mortgage programmes."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              t: "Homeowners",
              b: "Federal tax credits may be available for energy-efficient homes achieving 50% energy savings over the 2003 International Energy Conservation Code, with at least one fifth of the savings from improved envelope insulation and air sealing. ENERGY STAR qualification can also open energy-efficient mortgage programmes.",
            },
            {
              t: "Building owners",
              b: "A federal tax credit of up to $1.80 per square foot is available on new and existing commercial buildings where a 50% heating, cooling, water heating and interior lighting saving is demonstrated against ASHRAE Standard 90.1-2001. Partial credits are also available.",
            },
            {
              t: "Homebuilders",
              b: "Project-specific tax credits can be claimed where the required performance thresholds are documented. We produce the envelope evidence the claim depends on.",
            },
          ].map((c) => (
            <Panel key={c.t} className="p-6">
              <h3 className="font-display text-lg font-extrabold text-white">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{c.b}</p>
            </Panel>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-fg-mute">
          Tax credits and other green subsidies are in place for the right building technologies.
          Eligibility rules change and vary by jurisdiction — confirm current requirements with your
          tax adviser before relying on any incentive.
        </p>
      </Section>

      <CTABand
        stamp="SP-C4 · NEXT STEP"
        title="Set the certification target before the design is fixed."
        body="The rating level, the credits and the evidence all have to be decided while the envelope is still on paper."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "LEED Points", href: "/leed-points" }}
      />
    </Layout>
  );
}
