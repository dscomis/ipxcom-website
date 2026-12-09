import Layout from "@/components/Layout";
import {
  Bullets,
  Btn,
  CTABand,
  PageHero,
  Panel,
  Reveal,
  Section,
  SpecTable,
} from "@/components/primitives";
import { images } from "@/data/images";
import { inverterPhilosophy, windProducts } from "@/data/products";

export default function ProductWind() {
  return (
    <Layout title="Wind — Spartan Buildings">
      <PageHero
        stamp="SP-WT · WIND"
        title="Generation when the sun is not there."
        lede="Wind is the complementary resource to solar: it produces at night and through the winter, when a solar array is at its weakest. Spartan supplies 1500 W turbines and the inverter architecture that integrates them properly."
        image={images.windSite}
        imageAlt="Small wind turbine with a solar array and battery cabinet on a hillside at dusk"
      >
        <Btn href="/quote">Request a wind assessment</Btn>
        <Btn href="/products/battery-units" variant="line">
          Battery units
        </Btn>
      </PageHero>

      <Section
        stamp="SP-WT1 · TURBINES"
        title="Two 1500 W platforms — horizontal and vertical axis."
        lede="The axis choice follows the site: prevailing wind, turbulence, mounting height and how much noise the neighbours will tolerate."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {windProducts.map((w, i) => (
            <Reveal key={w.code} delay={i * 40}>
              <Panel className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="stamp">{w.code}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                    {w.headline}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">{w.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-fg-dim">{w.summary}</p>
                <div className="mt-6">
                  <Bullets items={w.bullets} />
                </div>
              </Panel>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        stamp="SP-WT2 · INVERTER ARCHITECTURE"
        title="The choice that decides whether wind integrates cleanly."
        lede="Wind behaves differently from solar: output is variable, it can exceed the load in gusts, and it has to be diverted or absorbed when the battery is full. The inverter platform determines how much of that the system handles natively."
        tone="ink-2"
      >
        <SpecTable
          columns={["brand", "style", "bestFor", "wind", "reliability", "flexibility"]}
          rows={inverterPhilosophy.map((p) => ({ ...p }))}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="space-y-5 text-fg-dim">
            <p>
              DC-coupled modular platforms such as Victron integrate wind natively, which is why
              they are the default choice for off-grid, mobile and wind-plus-solar systems, and why
              they are field-proven in military and marine duty. AC-coupled utility-grade platforms
              such as SMA suit grid and hybrid sites, but need external control to integrate wind
              cleanly.
            </p>
            <p>
              Spartan specifies the platform against the site rather than the brand preference: a
              rural off-grid home with a 1500 W turbine and a battery bank is a different problem
              from a grid-tied commercial building adding a turbine for peak shaving.
            </p>
          </div>
          <Panel className="p-6">
            <span className="stamp text-fg">Sizing a wind + solar hybrid</span>
            <div className="mt-5">
              <Bullets
                items={[
                  "Average and gust wind speed at hub height, and turbulence from nearby structures",
                  "Turbine cut-in speed against the site's realistic wind hours",
                  "Dump load or diversion strategy for when the battery is full",
                  "Battery autonomy sized on the combined solar and wind profile, not solar alone",
                  "Noise, mounting height and planning constraints before anything is ordered",
                ]}
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Btn href="/quote">Request a wind assessment</Btn>
              <Btn href="/products/packages" variant="line">
                Packages
              </Btn>
            </div>
          </Panel>
        </div>
      </Section>

      <Section stamp="SP-WT3 · WHY WIND" title="What wind buys you.">
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {[
            {
              t: "Night-time generation",
              b: "A solar array produces nothing after sunset. Wind keeps the battery charged through the night, which is when most domestic load actually occurs.",
            },
            {
              t: "Winter output",
              b: "Solar yield collapses in winter at higher latitudes while wind resource typically peaks — the two resources are seasonally complementary.",
            },
            {
              t: "Diesel displacement",
              b: "On remote sites, every kWh from wind is a kWh not burned in a generator — with the fuel logistics, maintenance and emissions that come with it.",
            },
          ].map((c) => (
            <div key={c.t} className="bg-ink-2 p-6">
              <h3 className="font-display text-lg font-extrabold text-white">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{c.b}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTABand
        stamp="SP-WT4 · NEXT STEP"
        title="Tell us the site and the wind regime."
        body="We will size the turbine, the tower, the diversion load and the battery autonomy against your real load profile."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
