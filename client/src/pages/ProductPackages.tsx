import Layout from "@/components/Layout";
import {
  Btn,
  CTABand,
  PageHero,
  Panel,
  Reveal,
  Section,
  SpecTable,
} from "@/components/primitives";
import { images } from "@/data/images";
import { inverters, packages, supplyTerms, utilityTiers } from "@/data/products";

export default function ProductPackages() {
  return (
    <Layout title="Packages & Systems — Spartan Buildings">
      <PageHero
        stamp="SP-PKG · PACKAGES & SYSTEMS"
        title="Six packages, ten inverter platforms, and utility scale."
        lede="Every package below is a starting configuration assembled from the same catalogue — solar modules, battery units, inverters, mounting and monitoring — sized against the site's load, autonomy requirement and mounting conditions."
        image={images.energySite}
        imageAlt="Solar array and battery storage at a remote site"
      >
        <Btn href="/quote">Request package pricing</Btn>
        <Btn href="/products" variant="line">
          All products
        </Btn>
      </PageHero>

      <Section
        stamp="SP-PKG1 · PACKAGES"
        title="Purpose-built configurations."
        lede="From a cabin to a telecom tower to a workforce camp, the difference is capacity, autonomy and how much of the system has to survive without a technician."
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <div key={p.code} className="bg-ink-2 p-6">
              <span className="stamp">{p.code}</span>
              <h3 className="mt-3 font-display text-xl font-extrabold text-white">{p.name}</h3>
              <p className="mt-2 text-xs text-fg-mute">{p.audience}</p>
              <ul className="mt-5 space-y-2">
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-2 text-sm text-fg-dim">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-brand" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        stamp="SP-PKG2 · INVERTERS & CONVERSION"
        title="Off-grid, hybrid and high-voltage platforms."
        lede="Conversion equipment decides how the array, the battery and the generator or grid behave together — and how much of the system can be expanded later without replacing it."
        tone="ink-2"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {inverters.map((inv, i) => (
            <Reveal key={inv.code} delay={i * 20}>
              <Panel className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="stamp">{inv.code}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                    {inv.headline}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-white">{inv.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-dim">{inv.summary}</p>
                <div className="mt-5">
                  <SpecTable rows={inv.specs} />
                </div>
              </Panel>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        stamp="SP-PKG3 · COMMERCIAL & UTILITY SCALE"
        title="From 250 kW to published capability of 100 MW."
        lede="High-output PV modules, commercial battery storage, hybrid inverter platforms and containerised BESS packaged into scalable generation systems for factories, campuses, mines and private grids."
      >
        <SpecTable
          columns={["code", "capacity", "name", "body", "platform"]}
          rows={utilityTiers.map((t) => ({ ...t }))}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <span className="stamp mb-4 block text-fg">Supply terms</span>
            <SpecTable rows={supplyTerms} />
          </div>
          <Panel className="p-6">
            <span className="stamp text-fg">Published project scale</span>
            <ul className="mt-5 space-y-3 text-sm text-fg-dim">
              <li className="border-b border-line pb-3">2,000 kW (2 MW) on-grid system</li>
              <li className="border-b border-line pb-3">3,600 kW (3.6 MW) on-grid system</li>
              <li className="border-b border-line pb-3">10,000 kW (10 MW) on-grid system</li>
              <li>Up to 100 MW on-grid, hybrid or off-grid</li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-fg-mute">
              Spartan Buildings positions itself as a distributor and deployment partner for the
              Spartan product lines. Published specifications and project references are sourced
              from Spartan's public documentation.
            </p>
          </Panel>
        </div>
      </Section>

      <CTABand
        stamp="SP-PKG4 · NEXT STEP"
        title="Request commercial pricing and an engineering review."
        body="Send the load profile, site and timeline. We return a preliminary design, commercial BOM, storage sizing and a hybrid architecture review."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
