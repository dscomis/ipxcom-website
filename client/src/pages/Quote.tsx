import { useMemo, useState } from "react";
import Layout from "@/components/Layout";
import { Btn, PageHero, Panel, Section } from "@/components/primitives";
import { images } from "@/data/images";
import { company } from "@/data/site";
import { cn } from "@/lib/utils";

const projectTypes = [
  { value: "Residential & Remote — 5–20 kW", note: "Off-grid homes, cabins, remote sites" },
  { value: "Hybrid Site (Telecom / Camp) — 20–100 kW", note: "Telecom towers, field camps, clinics" },
  { value: "Off-Grid Industrial — 100–500 kW", note: "Mining, oilfield, remote industrial" },
  { value: "Commercial & Industrial — 250 kW–1 MW", note: "Factories, campuses, warehouses" },
  { value: "Utility-Scale Power Plant — 1 MW–25 MW+", note: "Large-scale solar power plants" },
  { value: "Building envelope / certification only", note: "SIP envelope, LEED or consulting scope" },
];

const regions = [
  "United States", "Canada", "Mexico", "Brazil", "Colombia", "Peru", "Trinidad & Tobago",
  "Guyana", "Venezuela", "United Kingdom", "Germany", "France", "Netherlands", "Nigeria",
  "Ghana", "Kenya", "South Africa", "Tanzania", "Uganda", "Ethiopia", "Saudi Arabia",
  "United Arab Emirates", "Qatar", "Kuwait", "Oman", "Iraq", "Libya", "Indonesia",
  "Philippines", "Papua New Guinea", "Australia", "Other (specify in the description)",
];

const timelines = [
  "Immediate (0–3 months)",
  "Short-term (3–6 months)",
  "Medium-term (6–12 months)",
  "Planning phase (12+ months)",
];

type Form = {
  name: string;
  company: string;
  email: string;
  phone: string;
  projectType: string;
  capacity: string;
  region: string;
  timeline: string;
  message: string;
};

const empty: Form = {
  name: "",
  company: "",
  email: "",
  phone: "",
  projectType: "",
  capacity: "",
  region: "",
  timeline: "",
  message: "",
};

const field =
  "w-full border border-line bg-ink px-4 py-3 text-sm text-fg placeholder:text-fg-mute focus:border-brand focus:outline-none";
const labelCls = "stamp mb-2 block text-fg";

export default function Quote() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const summary = useMemo(
    () =>
      [
        `Project type: ${form.projectType || "—"}`,
        `Target capacity: ${form.capacity || "—"}`,
        `Country / region: ${form.region || "—"}`,
        `Timeline: ${form.timeline || "—"}`,
        "",
        "Project description & requirements:",
        form.message || "—",
        "",
        "—",
        `Name: ${form.name}`,
        `Company: ${form.company}`,
        `Email: ${form.email}`,
        form.phone ? `Phone: ${form.phone}` : "",
      ]
        .filter((l) => l !== "")
        .join("\n"),
    [form]
  );

  const mailto = `mailto:${company.engineeringEmail}?subject=${encodeURIComponent(
    `Green energy request — ${form.company || form.name}`
  )}&body=${encodeURIComponent(summary)}`;

  const validate = () => {
    const next: Partial<Record<keyof Form, string>> = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!form.company.trim()) next.company = "Enter your company or organisation.";
    if (!form.email.trim()) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = "Enter a valid email address.";
    if (!form.projectType) next.projectType = "Select a project type.";
    if (!form.capacity.trim()) next.capacity = "Enter a target capacity in kW or MW.";
    if (!form.region) next.region = "Select a country or region.";
    if (!form.message.trim()) next.message = "Describe the project and its requirements.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      const first = document.querySelector<HTMLElement>("[data-invalid='true']");
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSent(true);
    window.location.href = mailto;
  };

  const err = (k: keyof Form) =>
    errors[k] ? (
      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-amber">{errors[k]}</p>
    ) : null;

  const invalid = (k: keyof Form) => (errors[k] ? { "data-invalid": "true" } : {});

  return (
    <Layout title="Request a Quote — Spartan Buildings">
      <PageHero
        stamp="SP-Q0 · REQUEST A QUOTE"
        title="Request your green energy package."
        lede="Tell us about your project — we will prepare a preliminary design, budgetary pricing and a component BOM within 48 hours. No obligation."
        image={images.energySite}
        imageAlt="Solar array and battery storage at a remote site"
      />

      <Section stamp="SP-Q1 · PROJECT INTAKE">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <form onSubmit={onSubmit} noValidate className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-extrabold text-white">
                01 · Contact information
              </h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div {...invalid("name")}>
                  <label className={labelCls} htmlFor="name">
                    Full name *
                  </label>
                  <input
                    id="name"
                    className={cn(field, errors.name && "border-amber")}
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Jordan Ellis"
                  />
                  {err("name")}
                </div>
                <div {...invalid("company")}>
                  <label className={labelCls} htmlFor="company">
                    Company / organization *
                  </label>
                  <input
                    id="company"
                    className={cn(field, errors.company && "border-amber")}
                    value={form.company}
                    onChange={set("company")}
                    placeholder="Ellis Development LLC"
                  />
                  {err("company")}
                </div>
                <div {...invalid("email")}>
                  <label className={labelCls} htmlFor="email">
                    Email address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={cn(field, errors.email && "border-amber")}
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@company.com"
                  />
                  {err("email")}
                </div>
                <div>
                  <label className={labelCls} htmlFor="phone">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    className={field}
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="+1 (000) 000-0000"
                  />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-extrabold text-white">02 · Project type *</h2>
              <div className="mt-5 grid gap-px border border-line bg-line md:grid-cols-2">
                {projectTypes.map((p) => {
                  const active = form.projectType === p.value;
                  return (
                    <label
                      key={p.value}
                      className={cn(
                        "flex cursor-pointer gap-3 bg-ink-2 p-4 transition-colors",
                        active ? "bg-ink-3" : "hover:bg-ink-3"
                      )}
                    >
                      <input
                        type="radio"
                        name="projectType"
                        className="mt-1 accent-[#4ade80]"
                        checked={active}
                        onChange={() => {
                          setForm((f) => ({ ...f, projectType: p.value }));
                          setErrors((prev) => ({ ...prev, projectType: undefined }));
                        }}
                      />
                      <span>
                        <span className="block text-sm font-semibold text-white">{p.value}</span>
                        <span className="mt-1 block text-xs text-fg-mute">{p.note}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
              {err("projectType")}
            </div>

            <div>
              <h2 className="font-display text-xl font-extrabold text-white">03 · Project details</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                <div {...invalid("capacity")}>
                  <label className={labelCls} htmlFor="capacity">
                    Target capacity (kW / MW) *
                  </label>
                  <input
                    id="capacity"
                    className={cn(field, errors.capacity && "border-amber")}
                    value={form.capacity}
                    onChange={set("capacity")}
                    placeholder="e.g. 120 kW"
                  />
                  {err("capacity")}
                </div>
                <div {...invalid("region")}>
                  <label className={labelCls} htmlFor="region">
                    Country / region *
                  </label>
                  <select
                    id="region"
                    className={cn(field, errors.region && "border-amber")}
                    value={form.region}
                    onChange={set("region")}
                  >
                    <option value="">Select country…</option>
                    {regions.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {err("region")}
                </div>
                <div>
                  <label className={labelCls} htmlFor="timeline">
                    Project timeline
                  </label>
                  <select id="timeline" className={field} value={form.timeline} onChange={set("timeline")}>
                    <option value="">Select timeline…</option>
                    {timelines.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5" {...invalid("message")}>
                <label className={labelCls} htmlFor="message">
                  Project description & requirements *
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className={cn(field, errors.message && "border-amber")}
                  value={form.message}
                  onChange={set("message")}
                  placeholder="Site location and access, load profile, autonomy requirement, mounting conditions, certification target, budget and timeline."
                />
                {err("message")}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-line pt-8">
              <Btn type="submit">Submit green energy request</Btn>
              <span className="stamp">48-hour response · No obligation</span>
            </div>

            {sent && (
              <Panel className="p-6">
                <span className="stamp stamp-brand">Request prepared</span>
                <p className="mt-4 text-sm leading-relaxed text-fg-dim">
                  Your request has been composed and your email client should have opened. If it did
                  not, copy the summary below and send it to{" "}
                  <a href={`mailto:${company.engineeringEmail}`} className="text-brand">
                    {company.engineeringEmail}
                  </a>
                  .
                </p>
                <pre className="mt-5 max-h-72 overflow-auto whitespace-pre-wrap border border-line bg-ink p-4 font-mono text-[12px] leading-relaxed text-fg-dim">
{summary}
                </pre>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Btn href={mailto}>Open email again</Btn>
                  <Btn
                    variant="line"
                    onClick={() => {
                      void navigator.clipboard?.writeText(summary);
                    }}
                  >
                    Copy summary
                  </Btn>
                </div>
              </Panel>
            )}
          </form>

          <aside className="space-y-6 lg:sticky lg:top-28">
            <Panel className="p-6">
              <span className="stamp text-fg">What you will receive</span>
              <ul className="mt-5 space-y-3 text-sm text-fg-dim">
                {[
                  "Preliminary solar system design",
                  "Storage sizing recommendation",
                  "Budgetary pricing and BOM",
                  "Hybrid architecture options",
                  "Logistics and lead time estimate",
                ].map((i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel className="p-6">
              <span className="stamp text-fg">Direct contact</span>
              <div className="mt-5 space-y-3 text-sm">
                <div>
                  <div className="stamp">Sales</div>
                  <a href={`mailto:${company.email}`} className="text-brand hover:text-brand-pale">
                    {company.email}
                  </a>
                </div>
                <div>
                  <div className="stamp">Engineering</div>
                  <a
                    href={`mailto:${company.engineeringEmail}`}
                    className="text-fg-dim hover:text-white"
                  >
                    {company.engineeringEmail}
                  </a>
                </div>
                <div>
                  <div className="stamp">Phone</div>
                  <a href={company.phoneHref} className="text-fg-dim hover:text-white">
                    {company.phone}
                  </a>
                </div>
                <div>
                  <div className="stamp">Base</div>
                  <span className="text-fg-dim">{company.base}</span>
                </div>
              </div>
            </Panel>

            <Panel className="p-6">
              <span className="stamp text-fg">How this form works</span>
              <p className="mt-4 text-xs leading-relaxed text-fg-mute">
                This sample site is published as static content, so the form validates your details
                and composes a structured request that is sent from your own email client. A
                server-backed intake that logs requests directly can be added when the site is
                connected to the IPXCOM platform.
              </p>
            </Panel>
          </aside>
        </div>
      </Section>
    </Layout>
  );
}
