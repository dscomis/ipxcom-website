import { Link } from "wouter";
import { footerColumns } from "@/data/nav";
import { company } from "@/data/site";
import { images } from "@/data/images";
import { CornerTicks } from "./primitives";

const footerStats = [
  { value: "100", label: "Countries served" },
  { value: "25+", label: "Years operating" },
  { value: "6,500", label: "Battery cycles" },
  { value: "48 hr", label: "Design response" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="container">
        <div className="grid gap-12 border-b border-line py-14 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div>
            <img
              src={images.logoFull}
              alt={`${company.name} — Spartan Design Build`}
              className="h-auto w-48 object-contain"
              loading="lazy"
            />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-fg-dim">
              {company.shortDescription}
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-mute">
              {company.parentNote}
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="stamp mb-5 text-fg">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="link-underline text-sm text-fg-dim transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-8 border-b border-line py-10 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <h3 className="stamp mb-4 text-fg">Get in touch</h3>
            <div className="space-y-2 text-sm">
              <a href={`mailto:${company.email}`} className="block text-brand hover:text-brand-pale">
                {company.email}
              </a>
              <a
                href={`mailto:${company.engineeringEmail}`}
                className="block text-fg-dim hover:text-white"
              >
                {company.engineeringEmail}
              </a>
              <a href={company.phoneHref} className="block text-fg-dim hover:text-white">
                {company.phone}
              </a>
              <span className="block text-fg-mute">{company.base}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px border border-line bg-line">
            {footerStats.map((s) => (
              <div key={s.label} className="relative bg-ink-2 px-4 py-5">
                <CornerTicks />
                <div className="display text-2xl text-brand">{s.value}</div>
                <div className="stamp mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 py-7 md:flex-row md:items-center md:justify-between">
          <p className="stamp">
            © {new Date().getFullYear()} {company.legal} · {company.parentNote}
          </p>
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy" className="stamp hover:text-brand">
              Privacy Policy
            </Link>
            <Link href="/terms" className="stamp hover:text-brand">
              Terms of Service
            </Link>
            <a
              href={company.parentUrl}
              target="_blank"
              rel="noreferrer"
              className="stamp hover:text-brand"
            >
              IPXCOM →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
