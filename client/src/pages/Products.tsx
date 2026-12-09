import { Link } from "wouter";
import Layout from "@/components/Layout";
import { Btn, CTABand, PageHero, Panel, Section, SpecTable } from "@/components/primitives";
import { images } from "@/data/images";
import { packages, utilityTiers } from "@/data/products";

const categories = [
  {
    stamp: "PV-01 → PV-07",
    title: "Solar Panels",
    figure: "450 W – 720 W",
    body: "Bifacial dual-glass TOPCon HJT modules, tier-one monofacial lines and industrial SCADA-grade panels for remote field sites.",
    href: "/products/solar-panels",
    image: images.energySite,
  },
  {
    stamp: "BT-01 → BT-C5",
    title: "Battery Units",
    figure: "5.12 kWh – 2 MWh",
    body: "LiFePO4 wall and cabinet units with integrated BMS, plus liquid-cooled and containerised commercial storage.",
    href: "/products/battery-units",
    image: images.smartBuilding,
  },
  {
    stamp: "WT-01 → WT-02",
    title: "Wind",
    figure: "1500 W",
    body: "Horizontal and vertical-axis turbines that generate when the sun does not — day, night and winter.",
    href: "/products/wind",
    image: images.windSite,
  },
  {
    stamp: "INV-01 → INV-10",
    title: "Inverters & Conversion",
    figure: "5 kW – 25 kW",
    body: "Off-grid, hybrid and high-voltage inverter platforms, including EG4 hybrid kits with server-rack lithium storage.",
    href: "/products/packages",
    image: images.sipFactory,
  },
];

export default function Products() {
  return (
    <Layout title="Products — Spartan Buildings">
      <PageHero
        stamp="SP-P0 · PRODUCTS"
        title="Equipment specified as one system, not a shopping list."
        lede="Spartan supplies the generation, storage and conversion equipment that completes a high-performance building — matched to the envelope, the load profile and the site's autonomy requirement."
        image={images.energySite}
        imageAlt="Ground-mounted solar array beside battery storage cabinets at dusk"
      >
        <Btn href="/quote">Request a Quote</Btn>
        <Btn href="/products/packages" variant="line">
          Packages & systems
        </Btn>
      </PageHero>

      <Section stamp="SP-P1 · CATEGORIES" title="Four product lines.">
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((c) => (
            <Panel key={c.title} interactive className="flex flex-col">
              <img
                src={c.image}
                alt=""
                className="h-40 w-full border-b border-line object-cover opacity-90"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-6">
                <span className="stamp">{c.stamp}</span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">{c.title}</h3>
                <div className="display mt-2 text-2xl text-brand">{c.figure}</div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-fg-dim">{c.body}</p>
                <Link
                  href={c.href}
                  className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-brand hover:text-brand-pale"
                >
                  View product line →
                </Link>
              </div>
            </Panel>
          ))}
        </div>
      </Section>

      <Section
        stamp="SP-P2 · PACKAGES"
        title="Six packages, assembled from the same catalogue."
        lede="Each package is a starting configuration, sized against the site's load profile, autonomy requirement and mounting conditions."
        tone="ink-2"
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <div key={p.code} className="bg-ink-2 p-6">
              <span className="stamp">{p.code}</span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">{p.name}</h3>
              <p className="mt-2 text-xs text-fg-mute">{p.audience}</p>
              <ul className="mt-4 space-y-2">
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
        <div className="mt-8">
          <Btn href="/products/packages" variant="line">
            Full package detail
          </Btn>
        </div>
      </Section>

      <Section
        stamp="SP-P3 · COMMERCIAL & UTILITY SCALE"
        title="From 250 kW commercial arrays to multi-megawatt plants."
        lede="As a distributor and deployment partner for the Spartan product lines, we package high-output PV modules, commercial battery storage, hybrid inverter platforms and containerised BESS into scalable generation systems."
      >
        <SpecTable
          columns={["code", "capacity", "name", "body", "platform"]}
          rows={utilityTiers.map((t) => ({ ...t }))}
        />
        <p className="mt-6 max-w-3xl text-sm text-fg-mute">
          Published project scale includes 2 MW, 3.6 MW and 10 MW on-grid systems, with capability
          published up to 100 MW on-grid, hybrid or off-grid.
        </p>
      </Section>

      <CTABand
        stamp="SP-P4 · NEXT STEP"
        title="Request commercial pricing and an engineering review."
        body="Send the load profile, site location and timeline. We return a preliminary design, a commercial BOM and a storage sizing recommendation."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
