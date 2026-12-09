import Layout from "@/components/Layout";
import { Btn, CTABand, PageHero, Panel, Section } from "@/components/primitives";
import { images } from "@/data/images";
import { company } from "@/data/site";

const channels = [
  {
    label: "Sales and general enquiries",
    value: company.email,
    href: `mailto:${company.email}`,
    note: "Project enquiries, product pricing and package requests.",
  },
  {
    label: "Engineering",
    value: company.engineeringEmail,
    href: `mailto:${company.engineeringEmail}`,
    note: "Technical questions, sizing, specifications and documentation.",
  },
  {
    label: "Telephone",
    value: company.phone,
    href: company.phoneHref,
    note: "Weekday business hours, Central Time.",
  },
];

export default function Contact() {
  return (
    <Layout title="Contact — Spartan Buildings">
      <PageHero
        stamp="SP-K0 · CONTACT"
        title="Houston, Texas."
        lede="Spartan Buildings is a wholly owned subsidiary of IPXCOM. All inquiries are handled by the IPXCOM engineering team in Houston, Texas."
        image={images.siteTeam}
        imageAlt="Spartan team reviewing drawings on site"
      >
        <Btn href="/quote">Request a Quote</Btn>
        <Btn href="/faq" variant="line">
          Read the FAQ
        </Btn>
      </PageHero>

      <Section stamp="SP-K1 · DIRECT CONTACT" title="Three ways in.">
        <div className="grid gap-6 md:grid-cols-3">
          {channels.map((c) => (
            <Panel key={c.label} className="flex h-full flex-col p-6">
              <span className="stamp">{c.label}</span>
              <a
                href={c.href}
                className="mt-4 break-words font-display text-lg font-extrabold text-brand hover:text-brand-pale"
              >
                {c.value}
              </a>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-fg-dim">{c.note}</p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section
        stamp="SP-K2 · THE COMPANY"
        title="A subsidiary of an operational infrastructure business."
        tone="ink-2"
      >
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="space-y-5 text-fg-dim">
            <p>
              {company.name} is a systems integration and technology consulting company delivering
              smart building technologies, high-performance building envelopes and integrated
              clean power — with the objective of applying the most modern smart building concepts
              and net zero energy innovations towards LEED certification.
            </p>
            <p>
              As a wholly owned subsidiary of IPXCOM, Spartan clients gain access to 25 years of
              mission-critical infrastructure delivery across 100 countries — engineering depth,
              global supply chain, field crews and remote monitoring.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Btn href="/quote">Request a Quote</Btn>
              <Btn href={company.parentUrl} variant="line">
                Visit ipxcom.com
              </Btn>
            </div>
          </div>

          <Panel className="p-6">
            <span className="stamp text-fg">Company details</span>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-6 border-b border-line pb-3">
                <dt className="text-fg-mute">Entity</dt>
                <dd className="text-right text-fg">{company.legal}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-line pb-3">
                <dt className="text-fg-mute">Base</dt>
                <dd className="text-right text-fg">{company.base}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-line pb-3">
                <dt className="text-fg-mute">Parent</dt>
                <dd className="text-right text-fg">{company.parent}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-line pb-3">
                <dt className="text-fg-mute">Response time</dt>
                <dd className="text-right text-fg">48 hours</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-fg-mute">Certification work</dt>
                <dd className="text-right text-fg">LEED, ENERGY STAR</dd>
              </div>
            </dl>
          </Panel>
        </div>
      </Section>

      <CTABand
        stamp="SP-K3 · NEXT STEP"
        title="Send the project, and we will send the numbers."
        body="Site, load profile and timeline is enough for a preliminary design, storage sizing, budgetary pricing and a component BOM."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Products", href: "/products" }}
      />
    </Layout>
  );
}
