import Layout from "@/components/Layout";
import { Bullets, Btn, CTABand, Panel, Reveal, Section, StatBar, PageHero } from "@/components/primitives";
import { images } from "@/data/images";
import { audiences, capabilityAreas, company, metrics } from "@/data/site";

export default function About() {
  return (
    <Layout title="Who We Are — Spartan Buildings">
      <PageHero
        stamp="SP-A0 · WHO WE ARE"
        title="A systems integration and technology consulting company."
        lede={company.shortDescription}
        image={images.siteTeam}
        imageAlt="Spartan architects and engineers reviewing drawings on a construction site"
      >
        <Btn href="/quote">Request a Quote</Btn>
        <Btn href="/services" variant="line">
          Our services
        </Btn>
      </PageHero>

      <Section stamp="SP-A1 · MISSION" title="We aim to help solve sustainability challenges.">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-5 text-fg-dim">
            <p>
              Spartan Buildings is a systems integration and technology consulting company that
              aims to help solve sustainability challenges. We deliver smart building technologies,
              with the objective to apply the most modern smart building concepts and net zero
              energy innovations towards LEED certification.
            </p>
            <p>
              We are a team of architects, earth scientists, engineers, environmentalists and
              former home builders committed to providing homeowners and builders with a new model
              to create sustainable, durable and healthier buildings.
            </p>
            <p>
              Our goal is to teach you about the LEED process and sustainable building techniques in
              a painless, enjoyable way, using an easy-to-navigate portal. We outline green
              building techniques and products and provide a LEED building guide to help you make
              the right choices — for example, choosing the right building lot, tips for designing
              your home, and how to maintain healthy indoor air quality.
            </p>
          </div>
          <Reveal>
            <Panel className="p-6">
              <span className="stamp text-fg">How we work</span>
              <div className="mt-5">
                <Bullets
                  items={[
                    "We assemble outstanding teams of leading experts who work seamlessly across disciplines",
                    "We define all aspects of project functionality before fabrication, not during construction",
                    "We document the building so that it can be serviced for life",
                    "We deliver as-built documentation and programming source code at final sign-off",
                  ]}
                />
              </div>
            </Panel>
          </Reveal>
        </div>
      </Section>

      <Section
        stamp="SP-A2 · COMMITTED TO YOUR MISSION"
        title="The sense of duty comes from deep within our corporate DNA."
        tone="ink-2"
      >
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="space-y-5 text-fg-dim">
            <p>
              The Spartan team is driven by a common ethos of helping each of our clients advance
              their missions. That ethos comes from the experience of delivering multi-million
              dollar solutions to customers across ten-year contracts, or one project at a time.
            </p>
            <p>
              The work we do on behalf of our clients is often the first of its kind, largest of
              its kind, goals-exceeding, barrier-overcoming and bar-raising, ensuring we deliver
              pioneering solutions. We have helped our clients achieve honours for outstanding
              results from top industry organisations.
            </p>
            <p>
              We strive to make every client a client for life. By delivering as-built documentation
              and programming source code, we ensure that the investment made into a home is
              protected and may be serviced for life with accuracy and diligence.
            </p>
          </div>
          <Reveal delay={60}>
            <img
              src={images.leedGreen}
              alt="Certified green building with a planted roof photographed at dusk"
              className="w-full border border-line object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </Section>

      <Section stamp="SP-A3 · THE IPXCOM PLATFORM" title="Part of a 25-year operational infrastructure business.">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="space-y-5 text-fg-dim">
            <p>
              Spartan Buildings is a wholly owned subsidiary of IPXCOM, an operational
              infrastructure company with 25 years of mission-critical delivery across oil and gas,
              maritime, mining, government and defence sectors in 100 countries.
            </p>
            <p>
              That platform gives Spartan clients access to engineering depth, global logistics,
              field crews and an operational monitoring capability that a building company alone
              cannot offer — and it means the power and communications systems we install are
              supported by teams who run them for a living.
            </p>
            <p>
              Inquiries are handled by the IPXCOM engineering team in {company.base}.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Btn href={company.parentUrl}>Visit ipxcom.com</Btn>
              <Btn href="/contact" variant="line">
                Contact Spartan
              </Btn>
            </div>
          </div>
          <StatBar items={metrics} />
        </div>
      </Section>

      <Section
        stamp="SP-A4 · CAPABILITY AREAS"
        title="What we are actually accountable for."
        tone="ink-2"
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {capabilityAreas.map((c) => (
            <article key={c.id} className="bg-ink-2 p-6">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-brand">{c.index}</span>
                <h3 className="font-display text-lg font-extrabold text-white">{c.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-fg-dim">{c.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {audiences.map((a) => (
            <Panel key={a.title} className="p-6">
              <h3 className="font-display text-lg font-extrabold text-white">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{a.body}</p>
            </Panel>
          ))}
        </div>
      </Section>

      <CTABand
        stamp="SP-A5 · NEXT STEP"
        title="Bring us the project, not the problem."
        body="The earlier Spartan is engaged, the more of the performance is designed in rather than paid for later."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Read the FAQ", href: "/faq" }}
      />
    </Layout>
  );
}
