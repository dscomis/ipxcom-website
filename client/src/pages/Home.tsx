import Layout from "@/components/Layout";
import {
  Bullets,
  Btn,
  CTABand,
  Kicker,
  Panel,
  Reveal,
  Section,
  StatBar,
  SpecTable,
} from "@/components/primitives";
import { film, images } from "@/data/images";
import { audiences, capabilityAreas, company, metrics, sectors } from "@/data/site";
import { rapidBuild } from "@/data/process";
import { dataCenter } from "@/data/datacenter";

const deliverables = [
  { k: "Envelope", v: "Factory-built SIP walls, roofs and floors, numbered to your plans" },
  { k: "Certification", v: "LEED Design and Construction Phase documentation" },
  { k: "Power", v: "Solar modules, LiFePO4 battery units and wind turbines" },
  { k: "Controls", v: "Smart building integration and remote monitoring" },
];

const energyCards = [
  {
    stamp: "PV-01 → PV-07",
    title: "Solar Panels",
    figure: "450 W – 720 W",
    body: "Bifacial dual-glass modules, industrial SCADA-grade panels and tier-one monofacial lines for rooftops, ground mounts and remote sites.",
    href: "/products/solar-panels",
  },
  {
    stamp: "BT-01 → BT-C5",
    title: "Battery Units",
    figure: "5.12 kWh – 2 MWh",
    body: "LiFePO4 wall units, industrial cabinets from 20.48 to 51.2 kWh, and containerised commercial storage with integrated BMS and EMS.",
    href: "/products/battery-units",
  },
  {
    stamp: "WT-01 → WT-02",
    title: "Wind",
    figure: "1500 W",
    body: "Horizontal and vertical-axis turbines for night-time and winter generation, integrated natively with DC-coupled hybrid systems.",
    href: "/products/wind",
  },
];

export default function Home() {
  return (
    <Layout title="Spartan Buildings — Integrated Green Building Systems">
      {/* ---------------------------------------------------------- hero */}
      <section className="relative overflow-hidden border-b border-line bg-ink">
        <img
          src={images.hero}
          alt="Structural insulated panels being lifted into place on a house at dusk"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/88 to-ink/55" />
        <div className="container relative py-20 md:py-28 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <Kicker>SPARTAN BUILDINGS · HOUSTON TX</Kicker>
                <span className="h-px w-10 bg-brand/60" />
                <span className="stamp">A Wholly Owned Subsidiary of IPXCOM</span>
              </div>
              <h1 className="display max-w-3xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Engineered envelopes.
                <br />
                Integrated power.
                <br />
                <span className="text-brand">Certified performance.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-fg-dim md:text-lg">
                {company.positioning}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Btn href="/quote">Request a Quote</Btn>
                <Btn href="/products" variant="line">
                  Explore Products
                </Btn>
              </div>
            </div>

            <Panel className="p-6 md:p-7">
              <span className="stamp text-fg">What we deliver</span>
              <div className="mt-5 space-y-5">
                {deliverables.map((d) => (
                  <div key={d.k} className="border-l border-line pl-4">
                    <div className="font-display text-sm font-bold uppercase tracking-wide text-brand">
                      {d.k}
                    </div>
                    <div className="mt-1 text-sm leading-relaxed text-fg-dim">{d.v}</div>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- metrics */}
      <section className="border-b border-line bg-ink-2">
        <div className="container py-10">
          <StatBar items={metrics} tone="plain" />
        </div>
      </section>

      {/* ------------------------------------------------------ brand film */}
      <Section
        id="brand-film"
        stamp="SP-00 · THE SPARTAN FILM"
        title="See the system take shape."
        lede="A 30-second field-to-finish look at the envelope, power and intelligence behind every Spartan Buildings project."
        tone="ink-2"
      >
        <Reveal>
          <figure className="relative overflow-hidden border border-line bg-ink shadow-2xl shadow-black/30">
            <video
              className="block aspect-video w-full bg-ink object-cover"
              controls
              playsInline
              preload="metadata"
              poster={film.poster}
              aria-label="Spartan Buildings brand film — engineered envelopes, integrated power and certified performance"
            >
              <source src={film.src} type="video/mp4" />
              Your browser does not support embedded video. Please use the site contact page to request a copy.
            </video>
            <figcaption className="flex flex-col gap-3 border-t border-line bg-ink px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
              <span className="stamp text-fg">30 SEC · FIELD TO FINISH</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand">
                Engineered envelopes · integrated power · certified performance
              </span>
            </figcaption>
          </figure>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn href="/film" variant="line">
            Film page, transcript and specification →
          </Btn>
          <Btn href="/process" variant="ghost">
            How a project runs
          </Btn>
        </div>
      </Section>

      {/* ------------------------------------------------------- who we are */}
      <Section
        stamp="SP-01 · WHO WE ARE"
        title="We build the parts of a building that decide how it performs."
        lede={company.shortDescription}
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <Reveal>
            <div className="space-y-5 text-fg-dim">
              <p>
                Spartan Buildings is a systems integration and technology consulting company. We
                assemble outstanding teams of leading experts who work seamlessly across
                disciplines — architecture, engineering, envelope science, certification and
                controls — so a project has one coordinated technical position instead of six
                competing ones.
              </p>
              <p>
                Our team is made up of architects, earth scientists, engineers, environmentalists
                and former home builders committed to a new model for creating sustainable,
                durable and healthier buildings. We serve owners, designers and contractors.
              </p>
              <p>
                The work we do on behalf of our clients is often the first of its kind, largest of
                its kind, goals-exceeding, barrier-overcoming and bar-raising — and we have helped
                clients achieve honours for outstanding results from top industry organisations.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="/about" variant="line">
                More about Spartan
              </Btn>
              <Btn href="/services" variant="ghost">
                View all services →
              </Btn>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <img
              src={images.siteTeam}
              alt="Architects and engineers reviewing construction drawings on site at dusk"
              className="h-full w-full border border-line object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </Section>

      {/* ---------------------------------------------------- capabilities */}
      <Section
        stamp="SP-02 · CAPABILITY"
        title="Six disciplines, one accountable team."
        lede="Every project runs through the same six stages. Each stage produces something the next one needs — drawings, models, shop drawings, installed systems or documentation."
        tone="ink-2"
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {capabilityAreas.map((c) => (
            <article key={c.id} className="group relative bg-ink-2 p-6 transition-colors hover:bg-ink-3">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-brand">{c.index}</span>
                <h3 className="font-display text-xl font-extrabold text-white">{c.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-fg-dim">{c.summary}</p>
              <p className="mt-4 text-sm leading-relaxed text-fg-mute">{c.detail}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------- SIP envelope */}
      <Section
        stamp="SP-03 · BUILDING ENVELOPE"
        title="A SIP envelope is a factory-built wall."
        lede="It arrives numbered, cut and insulated — and it goes up in days."
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <img
              src={images.sipFactory}
              alt="Factory-finished structural insulated panels stacked on steel racks"
              className="w-full border border-line object-cover"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="space-y-5 text-fg-dim">
              <p>
                Structural insulated panels are prefabricated in a quality-controlled facility and
                arrive on site pre-cut with all the lumber pre-installed, electrical wire chases,
                plumbing and openings pre-cut, and finished with window and door bucks.
              </p>
              <p>
                The panel contains the framing, the sheathing and the insulation in a single
                factory-made component. That removes the cavity, removes the site labour that fills
                it, and removes the joints that air leaks through.
              </p>
            </div>
            <div className="mt-7">
              <Bullets
                items={[
                  "Framing labour reduced by up to 55% — BASF study",
                  "Up to two-thirds less jobsite waste than dimensional lumber framing",
                  "Whole-wall performance tested by a method developed at Oak Ridge National Laboratory",
                  "100% recyclable panel; scrap EPS returns to new EPS products",
                  "Erected with trained, certified crews and on-the-ground technical support",
                ]}
              />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="/services/sip-building-envelope" variant="line">
                SIP specification
              </Btn>
              <Btn href="/process" variant="ghost">
                How a project runs →
              </Btn>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ------------------------------------------------- energy products */}
      <Section
        stamp="SP-04 · ENERGY PRODUCTS"
        title="Generation, storage and conversion — specified as one system."
        lede="Spartan supplies the solar, battery, wind and inverter equipment that completes a high-performance envelope, so power, controls and structure are designed together."
        tone="ink-2"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {energyCards.map((c) => (
            <Panel key={c.title} interactive className="flex flex-col p-6">
              <span className="stamp">{c.stamp}</span>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-white">{c.title}</h3>
              <div className="display mt-3 text-2xl text-brand">{c.figure}</div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-fg-dim">{c.body}</p>
              <a
                href={c.href}
                className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-brand hover:text-brand-pale"
              >
                View product line →
              </a>
            </Panel>
          ))}
        </div>

        <div className="mt-10 grid gap-px border border-line bg-line lg:grid-cols-[1.2fr_1fr]">
          <img
            src={images.energySite}
            alt="Ground-mounted solar array beside outdoor battery storage cabinets at dusk"
            className="h-full min-h-[240px] w-full object-cover"
            loading="lazy"
          />
          <div className="bg-ink-2 p-7">
            <span className="stamp text-fg">Integrated packages</span>
            <p className="mt-4 text-sm leading-relaxed text-fg-dim">
              Packages are assembled from the same catalogue — a starter home system, a telecom
              site with 48–72 hour autonomy, an off-grid agricultural or workforce camp, or
              commercial and utility-scale plants from 250 kW to 100 MW.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Btn href="/products/packages">See packages</Btn>
              <Btn href="/products/battery-units" variant="line">
                Battery units
              </Btn>
            </div>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------- smart buildings */}
      <Section
        stamp="SP-05 · SMART BUILDINGS"
        title="Intelligence belongs in the design phase, not the retrofit."
        lede="Smart buildings deliver useful services that make occupants productive — illumination, thermal comfort, air quality, physical security, water efficiency and energy conservation — at the lowest cost and environmental impact over the building lifecycle."
      >
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <div className="space-y-5 text-fg-dim">
              <p>
                Smart buildings use wireless and automation technology to connect subsystems that
                normally operate independently, so those systems can share information and optimise
                total building performance. Lights, HVAC, solar and battery storage are integrated
                to reduce operating costs.
              </p>
              <p>
                A smart building looks beyond the equipment within its four walls: operators and
                occupants can control and monitor the facility and compare its performance with
                online databases of similar-sized buildings worldwide. LEED certification requires
                exactly this kind of detailed results reporting.
              </p>
              <p>
                Automation is delivered in graduated levels — starting with monitoring and
                metering, adding lighting and thermal control, then moving to full subsystem
                integration and net zero energy operation as budget and operating model allow.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="/services/smart-buildings" variant="line">
                Smart building services
              </Btn>
              <Btn href="/leed-points" variant="ghost">
                LEED points →
              </Btn>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <img
              src={images.smartBuilding}
              alt="Building management dashboards on a wall of displays in a dark control room"
              className="w-full border border-line object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </Section>

      {/* ------------------------------------------------------- process */}
      <Section
        stamp="SP-06 · RAPID BUILD PROCESS"
        title="Discovery, design, factory, crew — in that order."
        lede="The Spartan building process allows you to configure the interior layout of a finished SIP building envelope, and it starts with a conversation rather than a contract."
        tone="ink-2"
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {rapidBuild.map((s) => (
            <div key={s.n} className="bg-ink-2 p-6">
              <div className="font-mono text-xs text-brand">{s.n}</div>
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn href="/process" variant="line">
            Full process detail
          </Btn>
          <Btn href="/services/3d-architecture" variant="ghost">
            3D architecture →
          </Btn>
        </div>
      </Section>

      {/* ----------------------------------------------------- audiences */}
      <Section
        stamp="SP-07 · WHO WE SERVE"
        title="Owners. Designers. Contractors."
        lede="The same three parties decide whether a high-performance building performs as designed — so the technical position has to be shared, not guarded."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {audiences.map((a) => (
            <Panel key={a.title} className="p-6">
              <h3 className="font-display text-xl font-extrabold text-white">{a.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-fg-dim">{a.body}</p>
            </Panel>
          ))}
        </div>

        <div className="mt-12">
          <span className="stamp text-fg">Where we deploy</span>
          <div className="mt-5 flex flex-wrap gap-2">
            {sectors.map((s) => (
              <span
                key={s}
                className="border border-line bg-ink-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* ------------------------------------ IPXCOM platform + data centre */}
      <Section
        stamp={dataCenter.id}
        title={dataCenter.title}
        lede={dataCenter.lede}
        tone="ink-2"
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <Reveal>
            <div className="space-y-5 text-fg-dim">
              {dataCenter.body.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={60}>
            <Panel className="p-6">
              <span className="stamp text-fg">{dataCenter.kicker}</span>
              <div className="mt-5 space-y-5">
                {dataCenter.facts.map((f) => (
                  <div key={f.title} className="border-l border-line pl-4">
                    <div className="font-display text-sm font-bold uppercase tracking-wide text-brand">
                      {f.title}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-fg-dim">{f.body}</p>
                  </div>
                ))}
              </div>
            </Panel>
          </Reveal>
        </div>

        <div className="mt-10">
          <StatBar items={dataCenter.stats} />
        </div>

        <div className="mt-10 grid gap-px border border-line bg-line lg:grid-cols-[1.15fr_1fr]">
          <figure className="flex flex-col bg-ink-2">
            <img
              src={images.dataCenterConcept}
              alt="Concept illustration of the Bull Run Data Center Campus in Terrebonne Parish, Louisiana"
              className="h-full min-h-[260px] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="border-t border-line px-5 py-3 text-xs text-fg-mute">
              {dataCenter.imageCaption}
            </figcaption>
          </figure>
          <div className="bg-ink-2 p-7">
            <span className="stamp text-fg">IPXCOM's proposed delivery mandate</span>
            <div className="mt-5">
              <SpecTable
                columns={["workstream", "deliverable"]}
                rows={dataCenter.workstreams.map((w) => ({ ...w }))}
              />
            </div>
            <div className="mt-7 border-t border-line pt-6">
              <h3 className="font-display text-lg font-extrabold text-white">
                {dataCenter.nextStep.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">
                {dataCenter.nextStep.body}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border border-line bg-ink p-6">
          <span className="stamp">Status of this concept</span>
          <ul className="mt-4 space-y-2">
            {dataCenter.notes.map((n) => (
              <li key={n} className="flex gap-3 text-xs leading-relaxed text-fg-mute">
                <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 bg-brand" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Btn href={company.parentUrl} variant="line">
              IPXCOM →
            </Btn>
            <Btn href="/quote">Request a Quote</Btn>
          </div>
        </div>
      </Section>

      <CTABand
        stamp="SP-09 · NEXT STEP"
        title="Tell us where. Tell us when. We will tell you what it takes."
        body="Send us the site, the load profile and the timeline. We respond within 48 hours with a preliminary design, storage sizing, budgetary pricing and a component BOM."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
