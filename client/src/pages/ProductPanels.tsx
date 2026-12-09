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
import {
  balanceOfSystem,
  mountingSystems,
  panelLines,
  panelPricingNote,
  supplyTerms,
} from "@/data/products";

export default function ProductPanels() {
  return (
    <Layout title="Solar Panels — Spartan Buildings">
      <PageHero
        stamp="SP-PV · SOLAR PANELS"
        title="Modules from 450 W to 720 W, matched to the site."
        lede="Bifacial dual-glass TOPCon HJT modules for ground mounts and rooftops, tier-one monofacial lines for constrained roofs, and industrial SCADA-grade panels built for years in the field."
        image={images.energySite}
        imageAlt="Ground-mounted bifacial solar array at dusk"
      >
        <Btn href="/quote">Request module pricing</Btn>
        <Btn href="/products/packages" variant="line">
          See packages
        </Btn>
      </PageHero>

      <Section
        stamp="SP-PV1 · MODULE LINES"
        title="The lines we supply."
        lede="Every module below is specified against the project's mounting, load and autonomy requirements — not chosen from a catalogue shelf."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {panelLines.map((p, i) => (
            <Reveal key={p.code} delay={i * 30}>
              <Panel className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="stamp">{p.code}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                    {p.headline}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold text-white">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-dim">{p.summary}</p>
                {p.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-mute"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-5">
                  <SpecTable rows={p.specs} />
                </div>
              </Panel>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        stamp="SP-PV2 · FLAGSHIP SPECIFICATION"
        title="SP700M-66H and SP720M-66H, side by side."
        tone="ink-2"
      >
        <SpecTable
          columns={["module", "power", "weight", "dimensions", "construction", "warranty"]}
          rows={[
            {
              module: "SP700M-66H Topcon HJT",
              power: "700 W",
              weight: "37.8 kg",
              dimensions: "2384 × 1303 × 33 mm",
              construction: "Bifacial dual glass",
              warranty: "25 years",
            },
            {
              module: "SP720M-66H Topcon HJT",
              power: "720 W",
              weight: "37.8 kg",
              dimensions: "2384 × 1303 × 33 mm",
              construction: "Bifacial dual glass",
              warranty: "25 years",
            },
            {
              module: "Bifacial dual-glass line",
              power: "590–610 W",
              weight: "—",
              dimensions: "—",
              construction: "Bifacial dual glass",
              warranty: "Per manufacturer",
            },
            {
              module: "Vertex — Trina Solar",
              power: "505 W",
              weight: "—",
              dimensions: "—",
              construction: "Monofacial",
              warranty: "Per manufacturer",
            },
            {
              module: "BiHiKu6 / TOPHiKu6 — Canadian Solar",
              power: "450 W · 22.0% efficiency",
              weight: '50.7 lb',
              dimensions: '70.9" × 44.6" × 1.38"',
              construction: "Double glass, half-cut cells",
              warranty: "Per manufacturer",
            },
            {
              module: "Bifacial module — Boviet",
              power: "445 W",
              weight: "—",
              dimensions: "—",
              construction: "Bifacial",
              warranty: "Per manufacturer",
            },
            {
              module: "Amersco BSP40-12",
              power: "Industrial SCADA-grade",
              weight: "—",
              dimensions: "—",
              construction: "Thick aluminium frame, reinforced glass",
              warranty: "Per manufacturer",
            },
          ]}
        />
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-fg-dim">{panelPricingNote}</p>
      </Section>

      <Section
        stamp="SP-PV3 · MOUNTING & BALANCE OF SYSTEM"
        title="The parts that decide whether the array survives."
        lede="Mounting is engineered to the roof or ground condition, not adapted on site."
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <span className="stamp mb-4 block text-fg">PV mounting systems — aluminium alloy</span>
            <SpecTable columns={["roof", "scope", "warranty"]} rows={mountingSystems.map((m) => ({ ...m }))} />
          </div>
          <div>
            <span className="stamp mb-4 block text-fg">Cable, connectors and warranty</span>
            <SpecTable columns={["item", "spec", "warranty"]} rows={balanceOfSystem.map((b) => ({ ...b }))} />
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <span className="stamp mb-4 block text-fg">Supply terms</span>
            <SpecTable rows={supplyTerms} />
          </div>
          <Panel className="p-6">
            <span className="stamp text-fg">Why bifacial</span>
            <p className="mt-4 text-sm leading-relaxed text-fg-dim">
              A bifacial module harvests irradiance on both faces, so ground reflectance and
              elevated mounting both add yield. On the dual-glass construction the rear face is
              also a second layer of protection — which matters on coastal, desert and remote sites
              where the module has to survive the environment as well as perform in it.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Btn href="/products/battery-units" variant="line">
                Battery units
              </Btn>
              <Btn href="/products/wind" variant="ghost">
                Wind →
              </Btn>
            </div>
          </Panel>
        </div>
      </Section>

      <CTABand
        stamp="SP-PV4 · NEXT STEP"
        title="Send the site and the load profile."
        body="We return a preliminary design, module selection, storage sizing, budgetary pricing and a component BOM within 48 hours."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
