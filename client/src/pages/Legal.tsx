import Layout from "@/components/Layout";
import { Btn, PageHero, Section } from "@/components/primitives";
import { images } from "@/data/images";
import { company } from "@/data/site";

type Block = { heading: string; paragraphs: string[] };

const privacy: Block[] = [
  {
    heading: "What this policy covers",
    paragraphs: [
      `${company.legal} ("Spartan Buildings") operates this website. This policy explains what information the site handles and how it is treated.`,
      "This site is published as static content. It does not create accounts, does not process payments and does not store the information you type into the quote request form on any server operated by us.",
    ],
  },
  {
    heading: "Information you send us",
    paragraphs: [
      "The request-a-quote form collects your name, company or organisation, email address, optional phone number, project type, target capacity, country or region, timeline and a project description. When you submit the form, that information is composed into an email and opened in your own email client — it is sent only if you choose to send it.",
      "Once we receive your email, we use the information to prepare and discuss your preliminary design, budgetary pricing and component BOM, and for ordinary business correspondence. We do not sell it, and we do not share it with third parties except where needed to prepare a proposal for you or where the law requires it.",
    ],
  },
  {
    heading: "Server logs and technical data",
    paragraphs: [
      "The hosting platform that serves this site may record standard technical information such as the requested page, timestamps and coarse network data, for security and reliability purposes. This website does not set advertising cookies and does not run third-party behavioural tracking.",
    ],
  },
  {
    heading: "Retention and your choices",
    paragraphs: [
      "Email correspondence is retained for as long as needed for the business relationship and for our ordinary record-keeping. You may ask us to correct or delete the information we hold about you, and to stop contacting you, at any time by writing to the address below.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      `Questions about this policy can be sent to ${company.email} or ${company.engineeringEmail}, or by telephone on ${company.phone}. ${company.name} is based in ${company.base} and is a wholly owned subsidiary of ${company.parent}.`,
    ],
  },
];

const terms: Block[] = [
  {
    heading: "Acceptance",
    paragraphs: [
      `By using this website you agree to these terms. ${company.legal} may update the site and these terms; the version published here is the version that applies.`,
    ],
  },
  {
    heading: "Information on this site",
    paragraphs: [
      "The content of this site is provided for general information. Product specifications, capacities, dimensions, weights, cycle life, warranty periods, pricing context, savings figures and performance claims are drawn from manufacturer documentation, published studies and supplier quotations, and are provided as indicative values.",
      "Certification outcomes, tax credits, incentives and building code compliance depend on the specific project, its jurisdiction and third-party verification. Nothing on this site is a substitute for project-specific engineering, a code review by the authority having jurisdiction, or advice from your tax adviser.",
    ],
  },
  {
    heading: "Quotations and scope",
    paragraphs: [
      "Descriptions, packages and capacities on this site are not offers. A binding scope exists only in a written quotation or contract signed by Spartan Buildings. Figures such as the 48-hour response commitment describe our ordinary practice and are not a contractual guarantee.",
    ],
  },
  {
    heading: "Third-party names and products",
    paragraphs: [
      "Manufacturer and brand names referenced on this site — including solar module, battery, inverter and turbine brands — remain the property of their respective owners and are used to identify the equipment we supply. References do not imply endorsement of this site by those manufacturers.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      `The design, layout, text and graphics of this site are the property of ${company.legal} unless otherwise indicated, and may not be reproduced for commercial purposes without permission.`,
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the extent permitted by law, Spartan Buildings is not liable for any loss arising from reliance on the general information published on this site. Liability for supplied products and services is governed by the applicable written agreement.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      `Questions about these terms can be sent to ${company.email}, or by telephone on ${company.phone}.`,
    ],
  },
];

export default function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const isPrivacy = kind === "privacy";
  const blocks = isPrivacy ? privacy : terms;

  return (
    <Layout title={`${isPrivacy ? "Privacy Policy" : "Terms of Service"} — Spartan Buildings`}>
      <PageHero
        stamp={isPrivacy ? "SP-LG1 · PRIVACY POLICY" : "SP-LG2 · TERMS OF SERVICE"}
        title={isPrivacy ? "Privacy Policy" : "Terms of Service"}
        lede={
          isPrivacy
            ? "What this site collects, what it does with it, and what it deliberately does not do."
            : "The basis on which this site and the information published on it are provided."
        }
        image={images.leedGreen}
        imageAlt="Certified green building at dusk"
      >
        <Btn href="/contact" variant="line">
          Contact us
        </Btn>
      </PageHero>

      <Section>
        <div className="max-w-3xl space-y-12">
          {blocks.map((b, i) => (
            <article key={b.heading}>
              <div className="mb-4 flex items-center gap-4">
                <span className="font-mono text-xs text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-xl font-extrabold text-white md:text-2xl">
                  {b.heading}
                </h2>
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-fg-dim md:text-base">
                {b.paragraphs.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
