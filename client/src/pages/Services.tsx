import { Link } from "wouter";
import Layout from "@/components/Layout";
import { Bullets, Btn, CTABand, PageHero, Panel, Section } from "@/components/primitives";
import { images } from "@/data/images";
import { capabilityAreas, company } from "@/data/site";
import { allServices } from "@/data/services";

export default function Services() {
  return (
    <Layout title="Services — Spartan Buildings">
      <PageHero
        stamp="SP-S0 · SERVICES"
        title="We assemble outstanding teams of leading experts who work seamlessly across disciplines."
        lede="Spartan helps owners, designers and contractors achieve extraordinary results on high-performance buildings — from envelope engineering and certification documentation to the power systems and controls that make the performance measurable."
        image={images.sipFactory}
        imageAlt="Factory-finished structural insulated panels on steel racks"
      >
        <Btn href="/quote">Request a Quote</Btn>
        <Btn href="/process" variant="line">
          See the process
        </Btn>
      </PageHero>

      {/* six capability areas */}
      <Section
        stamp="SP-S1 · CAPABILITY AREAS"
        title="Six stages. Each one produces what the next one needs."
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {capabilityAreas.map((c) => (
            <article key={c.id} className="bg-ink-2 p-6">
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

      {/* service detail pages */}
      <Section
        stamp="SP-S2 · SERVICE DETAIL"
        title="The disciplines we are hired for."
        tone="ink-2"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {allServices.map((s) => (
            <Panel key={s.slug} interactive className="flex flex-col">
              <img
                src={s.image}
                alt={s.imageAlt}
                className="h-44 w-full border-b border-line object-cover"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-6">
                <span className="stamp">{s.id} · {s.kicker}</span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">{s.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-fg-dim">{s.lede}</p>
                <Link
                  href={`/services/${s.slug}`}
                  className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-brand hover:text-brand-pale"
                >
                  Read the detail →
                </Link>
              </div>
            </Panel>
          ))}
        </div>
      </Section>

      <Section stamp="SP-S3 · WHAT WE DO" title="Where we start, and what we hand over.">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-5 text-fg-dim">
            <p>
              Sustainability consulting and LEED documentation establish what the building has to
              prove. Envelope engineering and 3D modelling establish how it will be built. Smart
              building integration establishes how it will keep performing after handover.
            </p>
            <p>{company.shortDescription}</p>
          </div>
          <Panel className="p-6">
            <span className="stamp text-fg">Deliverables at final sign-off</span>
            <div className="mt-5">
              <Bullets
                items={[
                  "A complete set of as-built documentation",
                  "Programming source code for the installed systems",
                  "LEED credits and exhibits submitted for verification",
                  "Shop drawings matched to the numbered fabricated panels",
                  "Remote monitoring and operational reporting",
                ]}
              />
            </div>
          </Panel>
        </div>
      </Section>

      <CTABand
        stamp="SP-S4 · NEXT STEP"
        title="Tell us what the building has to prove."
        body="Certification target, envelope performance, load profile and timeline — that is enough for us to start."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "LEED Points", href: "/leed-points" }}
      />
    </Layout>
  );
}
