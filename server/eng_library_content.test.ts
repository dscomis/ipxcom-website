import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const pub = fileURLToPath(new URL("../client/public", import.meta.url));
const read = (p: string) => readFileSync(`${pub}/${p}`, "utf8");
const docs = JSON.parse(readFileSync(fileURLToPath(new URL("../content/eng-library/docs.json", import.meta.url)), "utf8"));
const ldOf = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));

describe("Engineering Library, Blog and FAQ", () => {
  it("lists all 27 ENG-LIB-2026 papers with PDF and Word downloads that exist", () => {
    const lib = read("library/index.html");
    expect(docs).toHaveLength(27);
    expect(lib).toContain('id="document-count">27 documents');
    for (const d of docs) {
      expect(lib).toContain(`/library/${d.slug}.pdf`);
      expect(lib).toContain(`/library/${d.slug}.docx`);
      expect(existsSync(`${pub}/library/${d.slug}.pdf`)).toBe(true);
      expect(existsSync(`${pub}/library/${d.slug}.docx`)).toBe(true);
      expect(existsSync(`${pub}/media/library/${d.cover}.webp`)).toBe(true);
    }
  });

  it("publishes one blog post per paper with BlogPosting schema and a canonical URL", () => {
    const index = read("blog/index.html");
    for (const d of docs) {
      const post = read(`blog/${d.post}/index.html`);
      expect(index).toContain(`/blog/${d.post}/`);
      expect(post).toContain(`<link rel="canonical" href="https://www.ipxcom.com/blog/${d.post}/"/>`);
      expect(post).toContain(`/library/${d.slug}.pdf`);
      const graph = ldOf(post)[0]["@graph"];
      expect(graph.some((n: { "@type": string }) => n["@type"] === "BlogPosting")).toBe(true);
    }
    expect(readdirSync(`${pub}/blog`).filter((f) => f !== "index.html")).toHaveLength(27);
  });

  it("builds an FAQ page whose FAQPage schema matches the visible questions", () => {
    const faq = read("faq/index.html");
    const page = ldOf(faq)[0]["@graph"].find((n: { "@type": string }) => n["@type"] === "FAQPage");
    const visible = (faq.match(/<summary>/g) || []).length;
    expect(page.mainEntity.length).toBe(visible);
    expect(visible).toBeGreaterThan(150);
  });

  it("keeps audit and provenance notes out of the published content", () => {
    const text = docs
      .map((d: { intro: string; paper: string; blog: { body: string }; faq: { a: string }[] }) =>
        [d.intro, d.paper, d.blog.body, ...d.faq.map((f) => f.a)].join("\n"))
      .join("\n");
    expect(text).not.toMatch(/supplied (presentation|draft|document|source)|source record|not independently verified|undated/i);
  });

  it("adds Google Ads trust pages and links them from the footer", () => {
    for (const p of ["privacy/index.html", "terms/index.html", "404.html"]) expect(existsSync(`${pub}/${p}`)).toBe(true);
    expect(read("privacy/index.html")).toContain("Google Ads");
    expect(read("404.html")).toContain('content="noindex,follow"');
    for (const p of ["library/index.html", "cyber/index.html", "infrastructure/index.html", "blog/index.html"]) {
      const html = read(p);
      expect(html).toContain('href="/privacy/"');
      expect(html).toContain('href="/terms/"');
    }
  });

  it("redirects retired library files to the new PDFs", () => {
    const r = read("_redirects");
    expect(r).toMatch(/\/library\/ai-threat-defense-with-check-point\.docx\s+\/library\/eng-lib-2026-002-ai-threat-defense-with-check-point\.pdf\s+301/);
    expect(r).toMatch(/\/engineering-library\/\*\s+\/library\/\s+301/);
  });
});
