import { Link, useRoute } from "wouter";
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
import { allServices, serviceBySlug } from "@/data/services";
import NotFound from "./NotFound";

export default function ServiceDetailPage() {
  const [, params] = useRoute("/services/:slug");
  const service = params?.slug ? serviceBySlug(params.slug) : undefined;

  if (!service) return <NotFound />;

  const others = allServices.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <Layout title={`${service.title} — Spartan Buildings`}>
      <PageHero
        stamp={`${service.id} · ${service.kicker}`}
        title={service.title}
        lede={service.lede}
        image={service.image}
        imageAlt={service.imageAlt}
      >
        <Btn href="/quote">Request a Quote</Btn>
        <Btn href="/services" variant="line">
          All services
        </Btn>
      </PageHero>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.55fr_1fr] lg:items-start">
          <div className="space-y-14">
            {service.body.map((block, i) => (
              <Reveal key={block.heading} delay={i === 0 ? 0 : 40}>
                <article>
                  <div className="mb-5 flex items-center gap-4">
                    <span className="font-mono text-xs text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-white md:text-3xl">
                      {block.heading}
                    </h2>
                  </div>
                  <div className="space-y-5 text-fg-dim">
                    {block.paragraphs.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                  </div>
                  {block.bullets && (
                    <div className="mt-6">
                      <Bullets items={block.bullets} />
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28">
            {service.specs && (
              <div>
                <span className="stamp mb-4 block text-fg">Specification summary</span>
                <SpecTable rows={service.specs} />
              </div>
            )}

            <Panel className="p-6">
              <span className="stamp text-fg">Related</span>
              <ul className="mt-5 space-y-3">
                {service.related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="link-underline text-sm text-fg-dim hover:text-white"
                    >
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-6">
                <p className="text-sm text-fg-dim">
                  Need this scoped against a specific project?
                </p>
                <Btn href="/quote" className="mt-4 w-full">
                  Request a Quote
                </Btn>
              </div>
            </Panel>
          </aside>
        </div>
      </Section>

      <Section stamp="SP-X · OTHER SERVICES" title="Related disciplines" tone="ink-2">
        <div className="grid gap-6 md:grid-cols-3">
          {others.map((s) => (
            <Panel key={s.slug} interactive className="flex flex-col p-6">
              <span className="stamp">{s.id}</span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-white">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-dim">{s.lede}</p>
              <Link
                href={`/services/${s.slug}`}
                className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-brand hover:text-brand-pale"
              >
                Read more →
              </Link>
            </Panel>
          ))}
        </div>
      </Section>

      <CTABand
        stamp="SP-X1 · NEXT STEP"
        title="Scope it against your project."
        body="Send the site, the certification target and the timeline — we respond within 48 hours."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
