# Spartan Buildings — Website Rebuild Plan

## 1. Objective

Replace the outdated WordPress brochure site at `www.spartanbuildings.com` with a modern,
fast, statically published marketing site for **Spartan Buildings** — a systems-integration and
technology-consulting company for sustainable, high-performance buildings, and a wholly owned
subsidiary of **IPXCOM** (Houston, TX).

The user's explicit direction:

- Update the Spartan Buildings website.
- Match the house style of **ipxcom.com** (the user's designated reference, already hosted by us).
- Add **Sunpal / energy product sections**: **Battery Units**, **Panels**, and **Wind**, using the
  products in the supplied deck (`pasted_file_NurooD_Sunpal.pptx`).
- Create a sample link (Preview) and prepare the project for hosting/publishing.

## 2. Implementation approach

- **Stack:** existing `web-db-user` starter — React 19 + Vite 7 + Tailwind v4 + `wouter` routing,
  TypeScript. No server and no database are required (`features.server = false`,
  `features.database = false`), so the site is published as **static output**
  (`pnpm build:static` → `dist/public`), which is already the stored build declaration.
- **Content architecture:** marketing copy, product specifications, service definitions, the
  10-step process and FAQ entries live in typed data modules under `client/src/data/`, so pages
  stay declarative and consistent. Long specification tables render from data, not hand-written
  markup.
- **Routing:** one route per page via `wouter` in `client/src/App.tsx`; every route is mirrored in
  `client/public/manus-routes.json`.
- **Quote request:** the site is static, so the Request-a-Quote form validates client-side and
  composes a structured request (`mailto:` to `engineering@ipxcom.com`) that the visitor sends from
  their own mail client, with the composed summary shown on screen as a fallback. Contact details
  are also surfaced directly. A server-backed intake that stores leads is an optional later
  addition; it is deliberately out of scope for this static delivery.
- **Images:** custom photography-style hero and section imagery generated with the image tool
  (dark, cinematic, cyan/green-lit industrial subjects). No real Sunpal/IPXCOM product photos are
  faked; product sections lead with specification data and technical line art.
- **Serving constraints:** Preview is a cross-site iframe — no `X-Frame-Options` / `frame-ancestors`
  restrictions, all browser-facing URLs relative, no absolute URLs derived from the internal host.

## 3. Constraints

- Preserve the factual claims of the existing site (SIP benefits, BASF 55% framing-labour
  reduction, Oak Ridge whole-wall testing, LEED levels, 15-minute thermal barrier, etc.).
- Preserve real contact details: `Sales@ipxcom.com`, `engineering@ipxcom.com`, `+1 (713) 357-5600`,
  Houston TX.
- Product specifications must come from the supplied deck, not be invented.
- No login, no payments, no customer data storage.

## 4. Design description

**Design Movement** — *Mission-critical industrial brutalism*: the visual language of control rooms,
grid diagrams and heavy engineering documentation, softened just enough for a public marketing site.
Directly derived from the ipxcom.com reference the user supplied.

**Core Principles**
1. **Structure is visible.** Borders, rules, corner ticks, section ID stamps and labelled coordinates
   are shown, not hidden. Nothing floats free of the grid.
2. **Data over adjectives.** Every claim is carried by a number, a table or a specification.
3. **One accent, used as a signal.** The accent colour marks action and live state only.
4. **Density with air.** Tight, technical micro-typography sits inside generous vertical rhythm.

**Colour Philosophy** — The ground is deep near-black navy, the colour of a dark site at night and of
the reference brand's operations floor; it signals seriousness and makes photography read as
documentary evidence rather than decoration. Steel greys carry secondary structure. **Spartan Green**
is the single signal colour: it belongs to this brand's subject matter (green building, LEED,
renewable energy) and distinguishes Spartan from IPXCOM's cyan while keeping the family resemblance.
Amber appears once, only as a caution/field-note marker.

**Layout Paradigm** — A hard-edged *technical ledger*: a fixed hairline grid, full-bleed horizontal
bands separated by rules, and section headers built as ID stamps (`SP-03 · BUILDING ENVELOPE`)
instead of centred titles. Content runs in asymmetric two-column splits (label column / content
column) rather than a centred marketing column; specification tables and stat bars break the rhythm
at full width. Corners carry tick marks; cards are rectangles with 0–2px radii.

**Signature Elements**
1. **ID stamp** — every section is numbered and named (`SP-01 · WHO WE ARE`) in monospace, sitting on
   a hairline rule.
2. **Stat bar** — a row of big numerals over small uppercase labels, separated by vertical rules.
3. **Corner-tick frame** — bordered panels with small bracket ticks at the corners, used for products,
   services and case blocks.

**Interaction Philosophy** — Interactions behave like equipment: instant, legible, never decorative.
Hover states brighten borders and shift the accent rule; navigation opens as a full technical panel;
the quote form reports validation inline like a form on a terminal. No playful bounces.

**Animation** — Restrained and mechanical: 120–240ms ease-out fades and 1–2px translations on reveal;
rules that draw in from the left on scroll into view; a slow, subtle marquee only for the sector strip.
No parallax, no spring physics, no looping motion that competes with reading.

**Typography System** — Display/UI: **Archivo** (condensed, heavy, tight tracking) for headlines and
navigation, giving the engineering-poster voice. Body: **Inter** at 15–17px with generous leading for
long-form technical copy. Micro: **JetBrains Mono** for ID stamps, labels, units, coordinates and
table headers. Hierarchy rule: mono labels are always uppercase and small; headlines are always
sentence case and large; body copy is never uppercase.

**Brand Essence** — *Integrated green building systems for owners who cannot afford to guess*: Spartan
Buildings designs, engineers, supplies and certifies high-performance building envelopes and clean
power for owners, designers and contractors — combining SIP rapid construction, LEED documentation
and integrated solar, battery and wind power under one accountable team. Personality: **disciplined,
technical, uncompromising**.

**Brand Voice** — Plain, declarative, engineering-fluent; short sentences; numbers instead of
superlatives; never hype. Example lines:
- “A SIP envelope is a factory-built wall. It arrives numbered, cut and insulated — and it goes up in days.”
- “We document the building so it can be serviced for life.”

**Wordmark & Logo** — A custom mark: the letter **S** cut from a shield silhouette rendered as stacked
horizontal strata (referencing laminated panel cores), with a hard vertical rule on the left and a
small square tick at the baseline; the wordmark sets **SPARTAN** in heavy condensed caps with
**BUILDINGS** in monospace beneath, tracked wide.

**Signature Brand Colour** — **Spartan Green `#4ADE80`** (with a deep variant `#16A34A` and a pale
`#BBF7D0` for text on dark), used for state, action and confirmation.

## 5. Project structure

```
/home/ubuntu/spartan
├── plan.md                     this document
├── TODO.md                     deliverable outcome list
├── app.config.ts               platform logoUrl metadata
├── client/
│   ├── index.html              shell, fonts, metadata
│   ├── public/
│   │   ├── manus-routes.json   complete page route manifest
│   │   └── favicon.svg         Spartan mark
│   └── src/
│       ├── App.tsx             wouter route table
│       ├── index.css           Tailwind v4 theme tokens + base layer
│       ├── components/
│       │   ├── SiteHeader.tsx  metrics bar, logo, nav with dropdown panels
│       │   ├── SiteFooter.tsx  multi-column footer, stat bar
│       │   ├── Layout.tsx      page shell
│       │   ├── Section.tsx     ID-stamp section wrapper
│       │   ├── StatBar.tsx     big-number stat rows
│       │   ├── Panel.tsx       corner-tick bordered panel
│       │   ├── SpecTable.tsx   specification table renderer
│       │   ├── PageHero.tsx    interior page hero
│       │   ├── Reveal.tsx      scroll reveal wrapper
│       │   └── QuoteForm.tsx   quote request form
│       ├── data/
│       │   ├── nav.ts          navigation + dropdown structure
│       │   ├── services.ts     six capability areas + five service detail pages
│       │   ├── products.ts     Sunpal panels, battery units, wind, inverters, packages
│       │   ├── process.ts      ten-step process + rapid-build sequence
│       │   └── site.ts         company facts, metrics, contact, FAQ, certifications
│       └── pages/              one component per route (20 routes)
```

## 6. Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, metrics, capabilities, SIP envelope, energy products, smart buildings, process, CTA |
| `/about` | Who we are, mission, subsidiary relationship with IPXCOM |
| `/services` | Overview of the six capability areas |
| `/services/sustainability-consulting` | Code-based sustainability compliance for owners and AEC teams |
| `/services/leed-certification` | LEED design/construction phase documentation, levels, verification |
| `/services/sip-building-envelope` | SIP specification, sustainability, R-value, waste, fire, hurricane |
| `/services/smart-buildings` | Automation levels, integrated subsystems, application areas |
| `/services/3d-architecture` | SketchUp/AutoCAD/Lumion workflow and deliverables |
| `/products` | Product index: panels, batteries, wind, inverters, packages |
| `/products/solar-panels` | Sunpal PV modules and the supplied module lines |
| `/products/battery-units` | Sunpal battery units, industrial cabinets, C&I storage |
| `/products/wind` | 1500 W wind turbines and hybrid wind + solar integration |
| `/products/packages` | Starter, hybrid, off-grid, telecom, oil & gas, humanitarian, utility-scale |
| `/process` | Discovery → design → factory → crew installation, and the 10-step process |
| `/certifications` | Green building certifications and third-party verification |
| `/faq` | Frequently asked questions |
| `/contact` | Contact details and offices |
| `/quote` | Request-a-quote form (48-hour preliminary design promise) |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
