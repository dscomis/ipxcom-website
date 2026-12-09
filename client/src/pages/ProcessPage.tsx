import Layout from "@/components/Layout";
import { Bullets, Btn, CTABand, PageHero, Panel, Reveal, Section } from "@/components/primitives";
import { images } from "@/data/images";
import { energyPath, rapidBuild, supplyChainNote } from "@/data/process";
import { stepZero, tenStepProcess } from "@/data/site";

export default function ProcessPage() {
  return (
    <Layout title="Process — Spartan Buildings">
      <PageHero
        stamp="SP-PR0 · PROCESS"
        title="A building that is designed, fabricated and documented in that order."
        lede="The Spartan building process allows you to configure the interior layout of a finished SIP building envelope — and it starts with a preliminary design, not a purchase order."
        image={images.sipFactory}
        imageAlt="Structural insulated panels stacked in a factory"
      >
        <Btn href="/quote">Start with a quote</Btn>
        <Btn href="/services/3d-architecture" variant="line">
          3D architecture
        </Btn>
      </PageHero>

      <Section stamp="SP-PR1 · RAPID BUILD" title="From first meeting to documented handover.">
        <div className="space-y-px border border-line bg-line">
          {rapidBuild.map((s, i) => (
            <Reveal key={s.n} delay={i * 30}>
              <div className="grid gap-4 bg-ink-2 p-6 md:grid-cols-[80px_1fr_1.4fr] md:items-start md:gap-8 md:p-8">
                <div className="font-mono text-2xl text-brand">{s.n}</div>
                <h3 className="font-display text-xl font-extrabold text-white md:text-2xl">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-fg-dim md:text-base">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Panel className="mt-8 p-6">
          <span className="stamp text-fg">Supply chain</span>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-fg-dim">{supplyChainNote}</p>
        </Panel>
      </Section>

      <Section
        stamp="SP-PR2 · ENERGY PATH"
        title="Once the envelope is closed, the energy plan begins."
        tone="ink-2"
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2">
          {energyPath.map((s) => (
            <div key={s.n} className="bg-ink-2 p-6">
              <div className="font-mono text-xs text-brand">{s.n}</div>
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <div className="space-y-5 text-fg-dim">
              <p>
                In addition to the ongoing energy savings you enjoy when you build with structural
                insulated panels, you may be eligible for tax credits and government incentives.
                Homeowners may qualify for federal tax credits for energy-efficient homes that
                achieve 50% energy savings over the 2003 International Energy Conservation Code,
                with at least one fifth of the savings coming from improved envelope insulation and
                air sealing.
              </p>
              <p>
                When you use structural insulated panels, you shut out drafts and energy robbers by
                putting the most effective, stud-less insulation into your building envelope.
                Because the building demands less energy, building with SIPs is the ideal way to
                meet the standards and save money on federal taxes.
              </p>
            </div>
            <div className="mt-7">
              <Bullets
                items={[
                  "Structural insulated panels help a home earn an ENERGY STAR rating",
                  "An ENERGY STAR rating can qualify the owner for an energy-efficient mortgage programme",
                  "Measured savings from a cool roof varied from 10 to almost 70 percent of total cooling energy use",
                  "Tax credits and other green subsidies are in place for the right building technologies",
                ]}
              />
            </div>
          </Reveal>
          <Reveal delay={60}>
            <img
              src={images.energySite}
              alt="Solar array and battery storage cabinets at a remote site at dusk"
              className="w-full border border-line object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </Section>

      <Section stamp="SP-PR3 · THE 10-STEP PROCESS" title="The ten stages of a Spartan building.">
        <Panel className="mb-8 p-6 md:p-8">
          <div className="flex flex-wrap items-baseline gap-4">
            <span className="stamp">{stepZero.id}</span>
            <h3 className="font-display text-xl font-extrabold text-white md:text-2xl">
              {stepZero.title}
            </h3>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-fg-dim md:text-base">
            {stepZero.body}
          </p>
        </Panel>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {tenStepProcess.map((step, i) => (
            <div key={step} className="flex items-baseline gap-4 bg-ink-2 p-6">
              <span className="font-mono text-xs text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-lg font-extrabold text-white">{step}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn href="/services/green-roofing" variant="line">
            Green roofing
          </Btn>
          <Btn href="/services/windows-doors" variant="line">
            Windows &amp; doors
          </Btn>
          <Btn href="/leed-points" variant="ghost">
            LEED points →
          </Btn>
        </div>
      </Section>

      <CTABand
        stamp="SP-PR4 · NEXT STEP"
        title="Discovery costs you one conversation."
        body="Our architects and general contractor will present a preliminary design of your needs — a 50,000 ft view — before you commit to anything."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
