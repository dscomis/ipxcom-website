import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Section — an ID-stamped band. The site's primary structural device.
   ------------------------------------------------------------------ */
export function Section({
  id,
  stamp,
  title,
  lede,
  children,
  className,
  tone = "ink",
  wide = false,
}: {
  id?: string;
  stamp?: string;
  title?: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
  tone?: "ink" | "ink-2" | "ink-3";
  wide?: boolean;
}) {
  const bg = tone === "ink-2" ? "bg-ink-2" : tone === "ink-3" ? "bg-ink-3" : "bg-ink";
  return (
    <section id={id} className={cn("relative border-t border-line", bg, className)}>
      <div className={cn("container py-16 md:py-24", wide && "max-w-none")}>
        {(stamp || title) && (
          <header className="mb-10 md:mb-14">
            {stamp && (
              <div className="mb-5 flex items-center gap-4">
                <span className="stamp stamp-brand whitespace-nowrap">{stamp}</span>
                <span className="h-px flex-1 bg-line" />
              </div>
            )}
            {title && (
              <h2 className="display max-w-4xl text-3xl sm:text-4xl md:text-5xl">{title}</h2>
            )}
            {lede && (
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-fg-dim md:text-lg">
                {lede}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   StatBar — big numerals over small uppercase labels.
   ------------------------------------------------------------------ */
export function StatBar({
  items,
  className,
  tone = "panel",
}: {
  items: readonly { value: string; label: string; note?: string }[];
  className?: string;
  tone?: "panel" | "plain";
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x",
        tone === "panel" ? "border border-line bg-ink-2" : "",
        className
      )}
    >
      {items.map((s) => (
        <div key={s.label} className="border-b border-line px-5 py-6 md:border-b-0 md:px-6 md:py-8">
          <div className="display text-3xl text-brand md:text-4xl">{s.value}</div>
          <div className="stamp mt-3 block leading-snug">{s.label}</div>
          {s.note && <div className="mt-2 text-xs text-fg-mute">{s.note}</div>}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------
   Panel — bordered block with corner bracket ticks.
   ------------------------------------------------------------------ */
export function Panel({
  children,
  className,
  ticks = true,
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  ticks?: boolean;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative border border-line bg-ink-2",
        interactive && "transition-colors duration-200 hover:border-brand/60",
        className
      )}
    >
      {ticks && <CornerTicks />}
      {children}
    </div>
  );
}

export function CornerTicks({ color = "border-brand" }: { color?: string }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      <span className={cn("absolute -left-px -top-px h-2.5 w-2.5 border-l border-t", color)} />
      <span className={cn("absolute -right-px -top-px h-2.5 w-2.5 border-r border-t", color)} />
      <span className={cn("absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l", color)} />
      <span className={cn("absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r", color)} />
    </span>
  );
}

/* ------------------------------------------------------------------
   SpecTable — renders specification rows from data.
   ------------------------------------------------------------------ */
export function SpecTable({
  rows,
  className,
  columns,
}: {
  rows: readonly { label?: string; value?: string; [k: string]: unknown }[];
  className?: string;
  columns?: string[];
}) {
  return (
    <div className={cn("overflow-x-auto border border-line bg-ink-2", className)}>
      <table className="spec-table w-full min-w-[520px] border-collapse text-left text-sm">
        {columns ? (
          <>
            <thead>
              <tr className="bg-ink-3">
                {columns.map((c) => (
                  <th key={c} className="whitespace-nowrap">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  {columns.map((c) => (
                    <td key={c} className="text-fg-dim">
                      {String(r[c] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </>
        ) : (
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <th scope="row" className="w-2/5 text-left align-top">
                  {String(r.label ?? "")}
                </th>
                <td className="text-fg-dim">{String(r.value ?? "")}</td>
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------
   Buttons
   ------------------------------------------------------------------ */
type BtnProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "line";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Btn({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  type = "button",
  disabled,
}: BtnProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 disabled:opacity-50";
  const styles = {
    primary: "bg-brand text-[#04120a] hover:bg-brand-pale",
    line: "border border-line-2 text-fg hover:border-brand hover:text-brand",
    ghost: "text-brand hover:text-brand-pale",
  }[variant];

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (external) {
      return (
        <a href={href} className={cn(base, styles, className)}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cn(base, styles, className)}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cn(base, styles, className)}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------
   PageHero — interior page header with optional image.
   ------------------------------------------------------------------ */
export function PageHero({
  stamp,
  title,
  lede,
  image,
  imageAlt,
  children,
}: {
  stamp: string;
  title: ReactNode;
  lede?: ReactNode;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-ink">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt ?? ""}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        </>
      )}
      <div className="container relative py-16 md:py-24">
        <div className="mb-5 flex items-center gap-4">
          <span className="stamp stamp-brand">{stamp}</span>
          <span className="h-px w-16 bg-brand/60" />
        </div>
        <h1 className="display max-w-4xl text-4xl sm:text-5xl md:text-6xl">{title}</h1>
        {lede && (
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-fg-dim md:text-lg">{lede}</p>
        )}
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------
   Reveal — restrained scroll-in animation.
   ------------------------------------------------------------------ */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------
   Misc
   ------------------------------------------------------------------ */
export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("stamp stamp-brand", className)}>{children}</span>;
}

export function Bullets({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((b) => (
        <li key={b} className="flex gap-3 text-sm leading-relaxed text-fg-dim md:text-base">
          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function CTABand({
  stamp,
  title,
  body,
  primary,
  secondary,
}: {
  stamp: string;
  title: ReactNode;
  body?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-ink-2 noise">
      <div className="container relative py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Kicker>{stamp}</Kicker>
            <h2 className="display mt-5 max-w-2xl text-3xl sm:text-4xl md:text-5xl">{title}</h2>
            {body && <p className="mt-5 max-w-2xl text-fg-dim">{body}</p>}
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Btn href={primary.href}>{primary.label}</Btn>
            {secondary && (
              <Btn href={secondary.href} variant="line">
                {secondary.label}
              </Btn>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
