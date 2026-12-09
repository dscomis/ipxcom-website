import Layout from "@/components/Layout";
import { Btn, CTABand, PageHero, Panel, Reveal, Section, SpecTable } from "@/components/primitives";
import { film, images } from "@/data/images";
import { filmChapters, filmSpecs, filmTranscript } from "@/data/film";

export default function Film() {
  return (
    <Layout title="The Spartan Buildings Film — 30 Seconds, Field to Finish">
      <PageHero
        stamp="SP-00 · THE FILM"
        title="Thirty seconds, field to finish."
        lede="A SIP roof panel set by a certified crew, the envelope it closes, and the power and intelligence specified with it. The whole Spartan position, in half a minute."
        image={images.hero}
        imageAlt="Structural insulated panels being lifted into place on a house at dusk"
      >
        <Btn href="/quote">Request a Quote</Btn>
        <Btn href="/process" variant="line">
          How a project runs
        </Btn>
      </PageHero>

      <Section
        stamp="SP-F1 · WATCH"
        title="The film."
        lede="Sound on — the film carries a voiceover and score. It runs 30 seconds and needs no sign-up."
      >
        <Reveal>
          <figure className="border border-line bg-ink">
            <video
              className="block aspect-video w-full bg-ink object-cover"
              controls
              playsInline
              preload="metadata"
              poster={film.poster}
              aria-label="Spartan Buildings brand film — engineered envelopes, integrated power and certified performance"
            >
              <source src={film.src} type="video/mp4" />
              Your browser does not support embedded video. Please use the contact page to request a
              copy of the film.
            </video>
            <figcaption className="flex flex-col gap-3 border-t border-line bg-ink px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
              <span className="stamp text-fg">30 SEC · FIELD TO FINISH</span>
              <a
                href={film.src}
                download
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand hover:text-brand-pale"
              >
                Download the film (MP4, 4 MB) ↓
              </a>
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-10 grid gap-px border border-line bg-line lg:grid-cols-[1.05fr_1fr]">
          <div className="bg-ink-2 p-6 md:p-7">
            <span className="stamp text-fg">Film specification</span>
            <div className="mt-5">
              <SpecTable rows={filmSpecs.map((s) => ({ ...s }))} />
            </div>
          </div>
          <Panel className="p-6 md:p-7">
            <span className="stamp text-fg">What is said</span>
            <div className="mt-5 space-y-4">
              {filmTranscript.map((line) => (
                <div key={line.time} className="flex gap-4">
                  <span className="mt-1 shrink-0 font-mono text-[11px] text-brand">
                    {line.time}
                  </span>
                  <p className="text-sm leading-relaxed text-fg-dim">{line.text}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </Section>

      <Section
        stamp="SP-F2 · WHAT THE FILM SHOWS"
        title="Beat by beat."
        lede="Seven sections, each one carrying a part of the Spartan proposition — from the envelope going up to the certification it earns."
        tone="ink-2"
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {filmChapters.map((c) => (
            <article key={c.code} className="bg-ink-2 p-6">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-brand">{c.code}</span>
                <span className="font-mono text-[11px] text-fg-mute">{c.time}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-extrabold text-white">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{c.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        stamp="SP-F3 · FOOTAGE"
        title="Shot on a Spartan site, not staged."
        lede="The envelope sequence is real erection footage from a SIP roof panel install — the panel is lifted, swung and set by the crew on the frame."
      >
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <div className="space-y-5 text-fg-dim">
              <p>
                The panel arrives on site finished: cut to the drawing, with the lumber, the wire
                chases and the openings already in it. On the roof, a telehandler does the lifting
                and the crew does the setting — which is why a SIP envelope goes up in days rather
                than weeks.
              </p>
              <p>
                Prefabrication is where the labour and the waste come out of the build. Framing
                labour falls by up to 55% according to a BASF study, and jobsite material waste can
                fall by up to two-thirds compared with dimensional lumber framing, because nothing
                is cut, framed or trimmed on site.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="/services/sip-building-envelope" variant="line">
                SIP envelope detail
              </Btn>
              <Btn href="/products/packages" variant="ghost">
                Integrated packages →
              </Btn>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <img
              src={images.sipFactory}
              alt="Factory-finished structural insulated panels stacked on steel racks"
              className="w-full border border-line object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </Section>

      <CTABand
        stamp="SP-F4 · NEXT STEP"
        title="Tell us where. Tell us when."
        body="Send us the site, the load profile and the timeline. We respond within 48 hours with a preliminary design, storage sizing, budgetary pricing and a component BOM."
        primary={{ label: "Request a Quote", href: "/quote" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </Layout>
  );
}
