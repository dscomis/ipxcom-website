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
import {
  batteryAdvantages,
  batteryCabinetSpecs,
  batteryCabinets,
  batteryCommercial,
  batteryBmsFeatures,
  batteryFormats,
  batteryWallUnits,
  lithiumVsLeadAcid,
} from "@/data/products";

export default function ProductBatteries() {
  return (
    <Layout title="Battery Units — Spartan Buildings">
      <PageHero
        stamp="SP-BT · BATTERY UNITS"
        title="LiFePO4 storage from 5.12 kWh to 2 MWh."
        lede="Wall-mounted units for homes and telecom cabinets, industrial battery cabinets from 20.48 to 51.2 kWh, and containerised commercial storage — all with integrated BMS and 6,500-cycle lithium iron phosphate cells."
        image={images.smartBuilding}
        imageAlt="Battery storage cabinets in a dark technical environment"
      >
        <Btn href="/quote">Request storage sizing</Btn>
        <Btn href="/products/packages" variant="line">
          See packages
        </Btn>
      </PageHero>

      <Section
        stamp="SP-BT1 · INDUSTRIAL STRENGTH BATTERIES"
        title="20 kWh to 51.2 kWh cabinets."
        lede="A cabinet platform that scales by module count: four modules give 20.48 kWh, ten give 51.2 kWh, on the same footprint and the same BMS."
      >
        <SpecTable
          columns={["modules", "capacity", "energy", "size", "weight", "voltage"]}
          rows={batteryCabinets.map((b) => ({ ...b }))}
        />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <span className="stamp mb-4 block text-fg">Cabinet specification</span>
            <SpecTable rows={batteryCabinetSpecs} />
          </div>
          <Panel className="p-6">
            <span className="stamp text-fg">What 6,500 cycles means in practice</span>
            <p className="mt-4 text-sm leading-relaxed text-fg-dim">
              At one full cycle a day — charge from solar, discharge overnight — a 6,500-cycle
              rating at 90% depth of discharge is roughly seventeen years of daily service before
              the pack reaches its end-of-life capacity threshold. A lead-acid bank of equivalent
              usable capacity would be replaced several times over the same period.
            </p>
            <div className="mt-6">
              <Bullets
                items={[
                  "LFP chemistry with an integrated BMS",
                  "Charging from 0 to 60°C, discharging from −30 to 60°C",
                  "BMS reports SOC, system voltage, current, cell voltage, cell temperature and PCBA temperature",
                  "RS485 / CAN communication with the site controller",
                ]}
              />
            </div>
          </Panel>
        </div>
      </Section>

      <Section
        stamp="SP-BT2 · WALL & MODULAR UNITS"
        title="Domestic, telecom and light commercial formats."
        tone="ink-2"
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {batteryFormats.map((f) => (
            <div key={f.code} className="bg-ink-2 p-6">
              <span className="stamp">{f.code}</span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">{f.name}</h3>
              <div className="mt-2 font-mono text-xs text-brand">{f.range}</div>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{f.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <span className="stamp mb-4 block text-fg">Wall-mounted capacities</span>
            <SpecTable
              columns={["model", "energy"]}
              rows={batteryWallUnits.map((b) => ({ ...b }))}
            />
          </div>
          <div>
            <span className="stamp mb-4 block text-fg">BMS features and certification</span>
            <Bullets items={batteryBmsFeatures} />
          </div>
        </div>
      </Section>

      <Section
        stamp="SP-BT3 · LITHIUM VS LEAD-ACID"
        title="Why lithium iron phosphate, not lead-acid."
        lede="The chemistry choice decides how much of the nameplate capacity you can actually use, how often the bank is replaced, and how much of the installation is maintenance."
      >
        <SpecTable
          columns={["aspect", "lithium", "lead"]}
          rows={lithiumVsLeadAcid.map((l) => ({ ...l }))}
        />
      </Section>

      <Section
        stamp="SP-BT4 · COMMERCIAL & INDUSTRIAL STORAGE"
        title="Cabinet, rack and container scale."
        tone="ink-2"
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {batteryCommercial.map((b) => (
            <div key={b.code} className="bg-ink-2 p-6">
              <span className="stamp">{b.code}</span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">{b.name}</h3>
              <div className="mt-2 font-mono text-xs text-brand">{b.capacity}</div>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{b.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {batteryAdvantages.map((a) => (
            <Panel key={a.title} className="p-6">
              <h3 className="font-display text-base font-extrabold text-white">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{a.body}</p>
            </Panel>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 grid gap-px border border-line bg-line lg:grid-cols-[1fr_1.2fr]">
            <img
              src={images.energySite}
              alt="Battery storage cabinets beside a solar array at dusk"
              className="h-full min-h-[220px] w-full object-cover"
              loading="lazy"
            />
            <div className="bg-ink-2 p-7">
              <span className="stamp text-fg">System integration</span>
              <p className="mt-4 text-sm leading-relaxed text-fg-dim">
                Storage is sized against the load profile, the autonomy requirement and the
                generation mix — solar, wind, generator or grid. Commercial storage supports
                on-grid, off-grid and hybrid architectures, with peak shaving and backup capability
                for commercial and industrial users, and improves grid resilience while lowering
                energy costs.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Btn href="/quote">Request storage sizing</Btn>
                <Btn href="/products/wind" variant="line">
                  Wind
                </Btn>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <CTABand
        stamp="SP-BT5 · NEXT STEP"
        title="Tell us the load, the autonomy and the site."
        body="We return a storage sizing recommendation, hybrid architecture options and budgetary pricing within 48 hours."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
