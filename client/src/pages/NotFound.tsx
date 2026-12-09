import Layout from "@/components/Layout";
import { Btn } from "@/components/primitives";

export default function NotFound() {
  return (
    <Layout title="Page not found — Spartan Buildings">
      <section className="border-b border-line bg-ink">
        <div className="container py-24 md:py-32">
          <span className="stamp stamp-brand">SP-404 · NOT FOUND</span>
          <h1 className="display mt-6 text-4xl md:text-6xl">
            That page is not on the drawing set.
          </h1>
          <p className="mt-6 max-w-2xl text-fg-dim">
            The page may have been moved, renamed, or it may never have existed. Use the navigation
            above, or start from one of these.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Btn href="/">Back to home</Btn>
            <Btn href="/services" variant="line">
              Services
            </Btn>
            <Btn href="/products" variant="line">
              Products
            </Btn>
            <Btn href="/contact" variant="line">
              Contact
            </Btn>
          </div>
        </div>
      </section>
    </Layout>
  );
}
