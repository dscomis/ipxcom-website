import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { navItems } from "@/data/nav";
import { company, topBar } from "@/data/site";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex flex-col items-center gap-1"
      aria-label={`${company.name} home`}
    >
      <img
        src={images.logoMark}
        alt=""
        aria-hidden="true"
        className="h-10 w-10 shrink-0 object-contain brightness-125 contrast-125 transition-transform group-hover:scale-105 md:h-11 md:w-11"
      />
      <span className="text-center leading-none">
        <span className="block font-display text-[13px] font-extrabold tracking-[0.16em] text-white md:text-[14px]">
          SPARTAN
        </span>
        {!compact && (
          <span className="mt-1 block font-mono text-[7px] tracking-[0.3em] text-fg-mute">
            BUILDINGS
          </span>
        )}
      </span>
    </Link>
  );
}

export default function SiteHeader() {
  const [location] = useLocation();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
    setMobileGroup(null);
  }, [location]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const openMenu = (label: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 120);
  };

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location === href || location.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
      {/* metrics / utility bar */}
      <div className="hidden border-b border-line bg-ink-2 lg:block">
        <div className="container flex h-9 items-center justify-between">
          <div className="flex items-center gap-5 overflow-hidden">
            {topBar.map((t, i) => (
              <span key={t} className="stamp flex items-center gap-5 whitespace-nowrap">
                {i > 0 && <span className="text-brand/50">|</span>}
                {t}
              </span>
            ))}
          </div>
          <div className="stamp flex items-center gap-5">
            <a href={`mailto:${company.email}`} className="hover:text-brand">
              {company.email}
            </a>
            <span className="text-brand/50">|</span>
            <a href={company.phoneHref} className="hover:text-brand">
              {company.phone}
            </a>
          </div>
        </div>
      </div>

      {/* main bar */}
      <div className="container flex h-20 items-center justify-between gap-6">
        <Wordmark />

        <div ref={navRef} className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && openMenu(item.label)}
              onMouseLeave={scheduleClose}
            >
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors",
                  isActive(item.href) ? "text-brand" : "text-fg-dim hover:text-white"
                )}
              >
                {item.label}
                {item.children && <span aria-hidden className="text-[8px] text-brand/70">▼</span>}
              </Link>

              {item.children && open === item.label && (
                <div className="absolute left-0 top-full w-[360px] border border-line bg-ink-2 shadow-2xl shadow-black/60">
                  <div className="border-b border-line px-4 py-2">
                    <span className="stamp">{item.label} — {item.children.length} pages</span>
                  </div>
                  {item.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="block border-b border-line/60 px-4 py-3 transition-colors last:border-b-0 hover:bg-ink-3"
                    >
                      <span className="block text-sm font-semibold text-white">{c.label}</span>
                      {c.note && <span className="mt-0.5 block text-xs text-fg-mute">{c.note}</span>}
                    </Link>
                  ))}
                  <Link
                    href={item.href}
                    className="block bg-ink-3 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-brand hover:text-brand-pale"
                  >
                    View all {item.label} →
                  </Link>
                </div>
              )}
            </div>
          ))}
          <Link
            href="/quote"
            className="ml-3 bg-brand px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#04120a] transition-colors hover:bg-brand-pale"
          >
            Request a Quote
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobile}
          onClick={() => setMobile((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-line lg:hidden"
        >
          <span className={cn("h-px w-5 bg-fg transition-transform", mobile && "translate-y-[6px] rotate-45")} />
          <span className={cn("h-px w-5 bg-fg transition-opacity", mobile && "opacity-0")} />
          <span className={cn("h-px w-5 bg-fg transition-transform", mobile && "-translate-y-[6px] -rotate-45")} />
        </button>
      </div>

      {/* mobile navigation */}
      {mobile && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-line bg-ink lg:hidden">
          <nav className="container py-4">
            {navItems.map((item) => (
              <div key={item.label} className="border-b border-line">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className="flex-1 py-4 font-mono text-[12px] uppercase tracking-[0.16em] text-fg"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label}`}
                      onClick={() => setMobileGroup((g) => (g === item.label ? null : item.label))}
                      className="px-3 py-4 text-brand"
                    >
                      {mobileGroup === item.label ? "−" : "+"}
                    </button>
                  )}
                </div>
                {item.children && mobileGroup === item.label && (
                  <div className="pb-3">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block border-l border-line py-2 pl-4 text-sm text-fg-dim"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-5 flex flex-col gap-3 pb-6">
              <Link
                href="/quote"
                className="bg-brand px-5 py-3 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-[#04120a]"
              >
                Request a Quote
              </Link>
              <a
                href={`mailto:${company.email}`}
                className="border border-line-2 px-5 py-3 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-fg"
              >
                {company.email}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
