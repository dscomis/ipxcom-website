import { useState } from "react";
import Layout from "@/components/Layout";
import { Btn, CTABand, PageHero, Section } from "@/components/primitives";
import { images } from "@/data/images";
import { faqs } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Layout title="FAQ — Spartan Buildings">
      <PageHero
        stamp="SP-F0 · FAQ"
        title="Straight answers on envelopes, storage and certification."
        lede="The questions owners, designers and contractors ask us most — answered with the numbers and the code references, not with adjectives."
        image={images.sipFactory}
        imageAlt="Structural insulated panels in a factory"
      >
        <Btn href="/quote">Request a Quote</Btn>
        <Btn href="/contact" variant="line">
          Contact us
        </Btn>
      </PageHero>

      <Section stamp="SP-F1 · QUESTIONS" title="Frequently asked">
        <div className="border border-line bg-ink-2">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-6 px-5 py-5 text-left transition-colors hover:bg-ink-3 md:px-7 md:py-6"
                >
                  <span className="flex items-start gap-4">
                    <span className="mt-0.5 font-mono text-xs text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-base font-bold text-white md:text-lg">
                      {f.q}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "mt-1 shrink-0 font-mono text-sm text-brand transition-transform",
                      isOpen && "rotate-45"
                    )}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-6 md:px-7 md:pb-7">
                    <p className="max-w-3xl border-l border-line pl-6 text-sm leading-relaxed text-fg-dim md:text-base">
                      {f.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      <CTABand
        stamp="SP-F2 · NEXT STEP"
        title="Question not answered here?"
        body="Send it to us directly — we answer technical questions with technical answers."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Request a Quote", href: "/quote" }}
      />
    </Layout>
  );
}
