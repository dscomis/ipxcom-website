import { Link } from "wouter";
import { useEffect } from "react";
import { useLocation } from "wouter";
import {
  Sun, Battery, Zap, Building2, Wifi, Wrench,
  ArrowRight, CheckCircle, Globe, Phone, Mail,
  Leaf, Shield, TrendingDown, Clock, Settings,
  Factory, Layers, BarChart3, Container,
} from "lucide-react";

const greenTechInnovations = [
  { num: '01', title: 'N-Type TOPCon HJT Solar Panels', desc: 'Spartan 700W–720W bifacial dual-glass panels — 22–24% efficiency, 25-year performance warranty. The 2025–2026 commercial standard.', tag: 'EXW Shanghai · Request quote for pricing', color: '#ffb627' },
  { num: '02', title: 'LiFePO4 Battery Storage Systems', desc: 'Lithium iron phosphate chemistry: 6,000+ cycle life, zero thermal runaway, modular 5–80 kWh stacks with integrated BMS.', tag: '5.12–16.08 kWh per unit · 5-year warranty', color: '#22c55e' },
  { num: '03', title: 'Hybrid Solar + Battery + Genset Microgrids', desc: 'The definitive architecture for remote industrial sites — reduces diesel consumption 60–80% at mining, oil & gas, and telecom sites.', tag: '1 kW – 5 MW hybrid systems', color: '#00d9ff' },
  { num: '04', title: 'Containerized BESS (500 kWh – 10 MWh)', desc: 'Factory-assembled battery energy storage systems shipped as standard containers — deploy utility-scale storage anywhere, no civil construction.', tag: 'Utility-scale · rapid deploy', color: '#a78bfa' },
  { num: '05', title: 'AI-Driven Smart Grid Integration', desc: 'Smart solar installations yield 15–35% more energy than static systems. MPPT efficiency 99.5–99.9%. Predictive maintenance and demand response.', tag: '+15–35% yield · Virtual Power Plant ready', color: '#fb923c' },
  { num: '06', title: 'Perovskite Tandem Solar Technology', desc: 'Next-generation cells achieving 34.76% lab efficiency (Jinko Solar, 2025). Lightweight, flexible — enabling solar on curved surfaces and building facades.', tag: 'Next-gen · 34.76% record efficiency', color: '#34d399' },
  { num: '07', title: 'Off-Grid Industrial Electrification', desc: '886 active and upcoming mines globally require on-site renewable power (GlobalData 2026). Solar + storage microgrids are now the economic choice.', tag: '886 mines · global demand', color: '#ffb627' },
  { num: '08', title: 'Rapid-Deploy Modular Energy Systems', desc: 'Pre-engineered, containerized solar + storage + comms packages deployable in days — critical for humanitarian response and frontier market infrastructure.', tag: 'Days not months · humanitarian ready', color: '#22c55e' },
  { num: '09', title: 'Solar-Powered Telecom Infrastructure', desc: 'Hybrid solar + battery systems replacing diesel generators at cell towers and VSAT hubs — cutting OPEX 40–70% and enabling off-grid connectivity.', tag: '40–70% OPEX reduction · Starlink / VSAT', color: '#00d9ff' },
  { num: '10', title: 'Integrated Green Infrastructure', desc: 'Solar + battery + modular buildings + SCADA + satellite comms from one source. The IPXCOM / Spartan Buildings single-source engineered solution.', tag: 'Power + comms + shelter + monitoring', color: '#a78bfa' },
];

// ─── Product catalog from Spartan quotation ───────────────────────────────────




// ─── Solution packages ────────────────────────────────────────────────────────
const packages = [
  {
    name: "Green Energy Starter Package",
    icon: Sun,
    color: "#ffb627",
    desc: "Ideal for small offices, homes, cabins, and light remote-use applications.",
    includes: ["700W–720W solar panels", "48V/5KW off-grid inverter", "5.12kWh LiFePO4 battery", "Metal roof mounting kit", "PV cable & connectors"],
  },
  {
    name: "Hybrid Site Package",
    icon: Zap,
    color: "#00d9ff",
    desc: "Solar + battery + inverter systems for businesses, telecom shelters, security compounds, and remote comms nodes.",
    includes: ["10–20 × 700W panels", "48V/10KW–12KW hybrid inverter", "10–20kWh battery bank", "SCADA-compatible monitoring", "IPXCOM remote visibility"],
  },
  {
    name: "Off-Grid Independence Package",
    icon: Battery,
    color: "#22c55e",
    desc: "Full off-grid systems for rural developments, agriculture, workforce camps, and infrastructure sites.",
    includes: ["20–40 × 720W panels", "25KW DEYE hybrid inverter", "40–80kWh LiFePO4 storage", "Concrete/ground mount structure", "Full telemetry & SCADA integration"],
  },
  {
    name: "Telecom Energy Package",
    icon: Wifi,
    color: "#a78bfa",
    desc: "Solar-powered communications sites for VSAT, microwave, Starlink, LTE, and rural connectivity deployments.",
    includes: ["Weatherproof panel arrays", "Hybrid inverter with grid fallback", "Battery autonomy 48–72 hrs", "Remote monitoring via IPXCOM NOC", "Surge protection & grounding"],
  },
  {
    name: "Oil & Gas Remote Power",
    icon: Settings,
    color: "#fb923c",
    desc: "Reliable field energy systems for pumps, valves, instrumentation, monitoring stations, and remote operational assets.",
    includes: ["IP65-rated inverter systems", "High-temp LiFePO4 batteries", "SCADA-compatible I/O", "Explosion-zone compliant wiring", "Satellite monitoring integration"],
  },
  {
    name: "Humanitarian & Rural Electrification",
    icon: Leaf,
    color: "#34d399",
    desc: "Fast-deploy energy systems for villages, clinics, schools, and NGO-supported infrastructure.",
    includes: ["Rapid-deploy panel kits", "Simple hybrid inverter setup", "Modular battery expansion", "Local technician training", "IPXCOM remote support"],
  },
];

// ─── Why Spartan + IPXCOM ─────────────────────────────────────────────────────
const differentiators = [
  { icon: Globe, label: "Global Engineering Capability", desc: "IPXCOM's 25-year infrastructure platform across 100 countries" },
  { icon: Wifi, label: "Telecom & VSAT Integration", desc: "Solar-powered comms sites with satellite and fiber connectivity" },
  { icon: Shield, label: "Secure Network Integration", desc: "Cybersecurity-aware power systems for sensitive deployments" },
  { icon: Settings, label: "SCADA & Remote Operations", desc: "Full operational visibility through IPXCOM's monitoring platform" },
  { icon: Building2, label: "Modular Construction", desc: "Solar-ready shelters and modular buildings for rapid deployment" },
  { icon: TrendingDown, label: "Single-Source Procurement", desc: "Power, comms, shelter, and monitoring from one provider" },
];

// ─── Commercial & Utility package tiers ─────────────────────────────────────
const utilityPackages = [
  {
    name: "Spartan C&I 250",
    range: "250 kW – 500 kW",
    icon: Sun,
    color: "#ffb627",
    type: "Commercial Solar Plant",
    best: "Warehouses, schools, clinics, processing sites, and mid-sized industrial loads.",
    platform: "On-Grid / Hybrid",
  },
  {
    name: "Spartan C&I 1000",
    range: "1 MW",
    icon: Factory,
    color: "#00d9ff",
    type: "Commercial / Industrial Solar Plant",
    best: "Factories, campuses, large compounds, and utility offset programs.",
    platform: "On-Grid / Hybrid",
  },
  {
    name: "Spartan Hybrid MinePower",
    range: "1 MW – 5 MW",
    icon: Settings,
    color: "#22c55e",
    type: "Hybrid Power Plant",
    best: "Mining, remote industrial sites, and field camps requiring solar + battery + genset integration.",
    platform: "Hybrid (Solar + Battery + Genset)",
  },
  {
    name: "Spartan Utility Block",
    range: "5 MW – 25 MW",
    icon: Layers,
    color: "#a78bfa",
    type: "Modular Solar Plant",
    best: "Large private grids, industrial estates, rural electrification, and infrastructure developers.",
    platform: "On-Grid / Off-Grid / Hybrid",
  },
  {
    name: "Spartan Utility Plus",
    range: "25 MW+",
    icon: BarChart3,
    color: "#fb923c",
    type: "Expandable Power Plant Architecture",
    best: "Large-scale commercial generation and utility-adjacent development. Spartan publishes capability up to 100 MW.",
    platform: "On-Grid / Hybrid / Storage",
  },
];

const commercialTechStack = [
  { label: "N-Type PV Modules", desc: "Spartan N-type panels 450W–750W, including high-output modules for large arrays", icon: Sun, color: "#ffb627" },
  { label: "Commercial Battery Storage", desc: "LiFePO4 systems from 50–500 kWh for C&I storage applications", icon: Battery, color: "#22c55e" },
  { label: "Containerized BESS", desc: "500 kWh to 10 MWh containerized battery energy storage for utility-scale deployments", icon: Container, color: "#00d9ff" },
  { label: "Inverter Architectures", desc: "Hybrid, off-grid, and on-grid inverter platforms for solar, storage, and generator integration", icon: Zap, color: "#a78bfa" },
  { label: "Ground-Mount & Rooftop", desc: "Flexible deployment options for industrial ground mounts and commercial rooftop arrays", icon: Building2, color: "#fb923c" },
  { label: "SCADA & Remote Monitoring", desc: "IPXCOM operational intelligence platform for real-time plant visibility and performance analytics", icon: Wifi, color: "#34d399" },
];

const utilityMarkets = [
  "Venezuela Oil & Gas Rehab", "Middle East", "Africa", "Latin America", "Caribbean Islands",
  "Remote U.S. Industrial & Mining Sites",
  "Private Infrastructure Developers",
  "EPC Partners & Regional Distributors",
];

// ─── Target markets ───────────────────────────────────────────────────────────
const targetMarkets = [
  "Venezuela (Oil & Gas Rehabilitation)",
  "Africa", "Latin America", "Caribbean Islands",
  "Middle East Remote Sites", "Rural U.S. & Border Regions", "Coastal & High-Temperature Environments",
];

// ─── Quick Power Stations ────────────────────────────────────────────────────
const qpsUnits = [
  {
    id: "QPS-10",
    kw: "10 kW",
    color: "#00d9ff",
    tagline: "Wellhead & Single-Site Restart",
    bestFor: ["Single well pad", "SCADA / RTU / PLC", "Cameras & perimeter security", "Starlink / VSAT / radios", "Small field office / trailer", "Lighting and light pumps"],
    config: ["10 kW hybrid inverter", "20–40 kWh LiFePO4 battery bank", "Solar-ready input", "Generator input for backup", "120/240V output", "NEMA enclosure or skid", "Remote monitoring"],
    useCase: "Bring a dead or underpowered site back online fast. Run controls, networking, cameras, and comms without waiting for utility service.",
  },
  {
    id: "QPS-20",
    kw: "20 kW",
    color: "#22c55e",
    tagline: "Multi-Load Rehab & Crew Support",
    bestFor: ["Multi-well rehab pad", "Larger trailer loads", "Small compressors / pumps", "Work crews during restart", "Communications + security + lighting"],
    config: ["20 kW inverter system", "40–80 kWh battery bank", "Solar + generator hybrid", "Transfer switch", "Breaker distribution panel", "Pole / light / camera integration", "Remote telemetry dashboard"],
    useCase: "Temporary or semi-permanent field restoration. The ideal middle-tier package for brownfield restart work.",
  },
  {
    id: "QPS-100",
    kw: "100 kW",
    color: "#ffb627",
    tagline: "Central Facility & Microgrid",
    bestFor: ["Central production facility", "Tank battery support", "Larger pumps and motors", "Rehab camps / field workshops", "Microgrid applications", "Early production startup"],
    config: ["100 kW containerized power module", "200–500+ kWh battery storage", "Hybrid controls", "Solar integration", "Diesel or natural gas genset integration", "Three-phase output", "SCADA, metering, remote diagnostics"],
    useCase: "Restore operations quickly at a larger field asset. Serve as bridge power until permanent infrastructure is rebuilt.",
  },
];

export default function SpartanBuildings() {
  const [location] = useLocation();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-[#060e1a]">
      {/* ── HERO ── */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #060e1a 0%, #0a1f10 40%, #060e1a 100%)",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#22c55e 1px, transparent 1px), linear-gradient(90deg, #22c55e 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#22c55e]/8 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 py-20">
          <div className="max-w-4xl">
            {/* Subsidiary badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 border border-[#22c55e]/30 bg-[#22c55e]/10">
              <Leaf className="w-4 h-4 text-[#22c55e]" />
              <span className="text-[#22c55e] text-xs font-['Fira_Code'] tracking-widest uppercase">
                SpartanBuildings.com — A Wholly Owned Subsidiary of IPXCOM
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-['Orbitron'] font-bold mb-6 leading-tight text-white">
              Green Energy Solutions.<br />
              <span className="text-[#22c55e]">Power Anywhere.</span><br />
              <span className="text-[#00d9ff]">Build Anywhere.</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-3xl leading-relaxed">
              Spartan Buildings delivers integrated solar, battery storage, hybrid inverter, and smart infrastructure packages for remote sites, telecom networks, oil & gas fields, and humanitarian deployments worldwide.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-[#22c55e] text-[#060e1a] px-8 py-4 font-bold text-sm tracking-wide hover:bg-[#16a34a] transition-colors">
                  <Phone className="w-4 h-4" />
                  Request Package Pricing
                </button>
              </Link>
              <a href="#price-sheet" className="inline-flex items-center gap-2 border border-[#22c55e]/50 text-[#22c55e] px-8 py-4 font-bold text-sm tracking-wide hover:bg-[#22c55e]/10 transition-colors">
                <Sun className="w-4 h-4" />
                View Product Catalog
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: "700W–720W", label: "Solar Panel Output" },
                { value: "5–80kWh", label: "Battery Storage Range" },
                { value: "5–25KW", label: "Inverter Capacity" },
                { value: "100", label: "Countries via IPXCOM" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-black text-[#22c55e] font-mono">{s.value}</div>
                  <div className="text-xs text-gray-500 tracking-wider uppercase mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE DELIVER ── */}
      <section id="residential" className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#22c55e]/30 bg-[#22c55e]/10">
              <span className="text-[#22c55e] text-xs font-['Fira_Code'] tracking-widest">WHAT WE DELIVER</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Complete Green Energy Packages
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Scalable systems combining solar power, battery storage, resilient structures, remote monitoring, and communications integration — designed for harsh environments and rapid deployment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Sun,
                color: "#ffb627",
                title: "Solar Power Systems",
                desc: "High-efficiency 700W–720W bifacial Topcon HJT panels for rooftops, ground mounts, remote compounds, and modular structures. 25-year panel warranty.",
              },
              {
                icon: Battery,
                color: "#22c55e",
                title: "Battery Energy Storage",
                desc: "Advanced LiFePO4 lithium battery systems (5.12kWh–16kWh per unit) for backup power, load shifting, hybrid operation, and off-grid deployment. 5-year warranty.",
              },
              {
                icon: Zap,
                color: "#00d9ff",
                title: "Hybrid Inverter Platforms",
                desc: "Single-phase and three-phase inverter systems from 5KW to 25KW — engineered for residential, commercial, and industrial applications. IP65 rated.",
              },
              {
                icon: Wrench,
                color: "#a78bfa",
                title: "Mounting & Structural Integration",
                desc: "Solar-ready building packages, metal roof integration, concrete roof mounting, and modular support systems. Aluminum alloy construction, 10-year warranty.",
              },
              {
                icon: Wifi,
                color: "#fb923c",
                title: "Remote Monitoring & Controls",
                desc: "Integrated telemetry, network monitoring, SCADA compatibility, and remote performance visibility through IPXCOM's operational intelligence platform.",
              },
              {
                icon: Building2,
                color: "#34d399",
                title: "Rapid-Build Green Facilities",
                desc: "Energy-ready modular buildings, shelters, and site structures that combine resilient construction with embedded solar power and communications systems.",
              },
            ].map((item) => (
              <div key={item.title} className="p-6 bg-[#060e1a] border border-white/5 hover:border-[#22c55e]/30 transition-colors">
                <div
                  className="w-12 h-12 flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${item.color}15`, border: `1px solid ${item.color}30` }}
                >
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTION PACKAGES ── */}
      <section id="commercial" className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
              <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">FEATURED OFFERINGS</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">Target Solutions</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Purpose-built packages for the markets and environments where reliable, independent power is not optional.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.name} className="p-6 bg-[#0a1628] border border-white/5 hover:border-[#22c55e]/20 transition-colors">
                <div
                  className="w-12 h-12 flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${pkg.color}15`, border: `1px solid ${pkg.color}30` }}
                >
                  <pkg.icon className="w-6 h-6" style={{ color: pkg.color }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{pkg.name}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{pkg.desc}</p>
                <ul className="space-y-1.5">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-gray-400">
                      <CheckCircle className="w-3.5 h-3.5 text-[#22c55e] flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ── WHY SPARTAN + IPXCOM ── */}
      <section className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 mb-4 border border-[#22c55e]/30 bg-[#22c55e]/10">
                <span className="text-[#22c55e] text-xs font-['Fira_Code'] tracking-widest">WHY SPARTAN BUILDINGS + IPXCOM</span>
              </div>
              <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-6">
                Not Just a Reseller.<br />
                <span className="text-[#22c55e]">An Engineering Platform.</span>
              </h2>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Spartan Buildings is part of the broader IPXCOM engineering and infrastructure platform — bringing together global technical capability, telecom deployment experience, and operational intelligence for projects that cannot afford downtime.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                This gives clients a single source for power, communications, shelter, and operational visibility — from initial design through long-term remote monitoring.
              </p>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-[#22c55e] text-[#060e1a] px-8 py-4 font-bold text-sm tracking-wide hover:bg-[#16a34a] transition-colors">
                  Request a Consultation <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {differentiators.map((d) => (
                <div key={d.label} className="p-5 bg-[#0a1628] border border-white/5 hover:border-[#22c55e]/20 transition-colors">
                  <d.icon className="w-6 h-6 text-[#22c55e] mb-3" />
                  <div className="text-white font-bold text-sm mb-1">{d.label}</div>
                  <div className="text-gray-500 text-xs leading-relaxed">{d.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TARGET MARKETS ── */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
                <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">DESIGNED FOR TOUGH ENVIRONMENTS</span>
              </div>
              <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-6">
                Markets That Demand<br />
                <span className="text-[#00d9ff]">Rugged, Practical Systems</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Our green energy systems are especially well suited for markets where systems must be rugged, modular, serviceable, and economically practical — where diesel is expensive, grids are unstable, and downtime is not an option.
              </p>
              <div className="flex flex-wrap gap-3">
                {targetMarkets.map((m) => (
                  <span key={m} className="px-4 py-2 border border-[#00d9ff]/30 text-[#00d9ff] text-sm font-medium">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-[#060e1a] border border-white/5">
                <h3 className="text-white font-bold text-lg mb-3">Our Consultative Approach</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  We work with clients to design the right package based on site-specific requirements:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Power demand profile",
                    "Site location & solar exposure",
                    "Battery autonomy requirements",
                    "Structural mounting conditions",
                    "Communications & monitoring needs",
                    "Logistics & deployment constraints",
                    "Budget & operating cost goals",
                    "Long-term sustainability targets",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-gray-400">
                      <CheckCircle className="w-3.5 h-3.5 text-[#22c55e] flex-shrink-0 mt-0.5" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-[#060e1a] border border-white/5">
                <h3 className="text-white font-bold text-lg mb-3">Core Benefits</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Lower fuel & utility costs",
                    "Reduced generator runtime",
                    "Improved uptime & resilience",
                    "Scalable modular architecture",
                    "Better power quality",
                    "Fast deployment",
                    "Integrated monitoring & control",
                    "Reduced carbon footprint",
                  ].map((b) => (
                    <div key={b} className="flex items-start gap-2 text-xs text-gray-400">
                      <CheckCircle className="w-3.5 h-3.5 text-[#22c55e] flex-shrink-0 mt-0.5" />
                      {b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMMERCIAL & UTILITY SOLAR ── */}
      <section id="utility" className="py-20 bg-[#060e1a] border-t border-[#22c55e]/20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#ffb627]/30 bg-[#ffb627]/10">
              <span className="text-[#ffb627] text-xs font-['Fira_Code'] tracking-widest">COMMERCIAL & UTILITY-SCALE</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Big Power Plant Solutions
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              SpartanBuildings.com offers commercial and utility-scale solar power plant solutions for clients that need serious power in remote, industrial, and high-demand environments. As a distributor and deployment partner for Spartan product lines, we package high-output PV modules, commercial battery storage, hybrid inverter platforms, and containerized BESS into scalable generation systems — from 250 kW commercial arrays to multi-megawatt power plants. Spartan publishes solution capability up to 100 MW.
            </p>
          </div>

          {/* Platform options */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                title: "On-Grid Commercial Solar Plants",
                icon: Sun,
                color: "#ffb627",
                desc: "For factories, campuses, warehouses, and utility-bill reduction projects. Rooftop and ground-mount configurations for residential, commercial, and industrial applications.",
              },
              {
                title: "Hybrid Power Plants",
                icon: Zap,
                color: "#00d9ff",
                desc: "Solar + battery + generator integration for operations needing resilient power with storage backup. Positioned for commercial and industrial projects up to 100 MW.",
              },
              {
                title: "Off-Grid / Remote Industrial Plants",
                icon: Factory,
                color: "#22c55e",
                desc: "For mines, telecom hubs, oilfield operations, camps, and locations where grid service is weak or unavailable. Full off-grid capability up to 100 MW.",
              },
            ].map((p) => (
              <div key={p.title} className="p-6 bg-[#0a1628] border border-white/5 hover:border-[#ffb627]/20 transition-colors">
                <div
                  className="w-12 h-12 flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${p.color}15`, border: `1px solid ${p.color}30` }}
                >
                  <p.icon className="w-6 h-6" style={{ color: p.color }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Package tiers */}
          <div className="mb-16">
            <h3 className="text-white font-['Orbitron'] font-bold text-2xl mb-8 text-center">Recommended Commercial Package Tiers</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {utilityPackages.map((pkg) => (
                <div key={pkg.name} className="p-6 bg-[#0a1628] border border-white/5 hover:border-[#ffb627]/20 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${pkg.color}15`, border: `1px solid ${pkg.color}30` }}
                    >
                      <pkg.icon className="w-6 h-6" style={{ color: pkg.color }} />
                    </div>
                    <span
                      className="text-xs font-['Fira_Code'] font-bold px-3 py-1 ml-3"
                      style={{ color: pkg.color, backgroundColor: `${pkg.color}15`, border: `1px solid ${pkg.color}30` }}
                    >
                      {pkg.range}
                    </span>
                  </div>
                  <div className="text-[#ffb627] text-xs font-['Fira_Code'] tracking-wider mb-1">{pkg.type}</div>
                  <h4 className="text-white font-bold text-lg mb-2">{pkg.name}</h4>
                  <p className="text-gray-400 text-sm mb-3 leading-relaxed">{pkg.best}</p>
                  <div className="text-xs text-gray-500">
                    <span className="text-gray-600">Platform: </span>
                    <span style={{ color: pkg.color }}>{pkg.platform}</span>
                  </div>
                </div>
              ))}
              {/* Reference projects card */}
              <div className="p-6 bg-[#0a1628] border border-[#ffb627]/20">
                <div className="w-12 h-12 flex items-center justify-center mb-4 bg-[#ffb627]/10 border border-[#ffb627]/30">
                  <BarChart3 className="w-6 h-6 text-[#ffb627]" />
                </div>
                <div className="text-[#ffb627] text-xs font-['Fira_Code'] tracking-wider mb-1">SPARTAN REFERENCE PROJECTS</div>
                <h4 className="text-white font-bold text-lg mb-3">Published Project Scale</h4>
                <div className="space-y-2">
                  {[
                    { size: "2,000 kW (2 MW)", type: "On-Grid System" },
                    { size: "3,600 kW (3.6 MW)", type: "On-Grid System" },
                    { size: "10,000 kW (10 MW)", type: "On-Grid System" },
                    { size: "Up to 100 MW", type: "On-Grid / Hybrid / Off-Grid" },
                  ].map((ref) => (
                    <div key={ref.size} className="flex items-center justify-between py-1.5 border-b border-white/5">
                      <span className="text-[#ffb627] font-bold text-sm">{ref.size}</span>
                      <span className="text-gray-500 text-xs">{ref.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tech stack */}
          <div className="mb-16">
            <h3 className="text-white font-['Orbitron'] font-bold text-2xl mb-8 text-center">Core Technology Stack</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {commercialTechStack.map((t) => (
                <div key={t.label} className="flex items-start gap-4 p-5 bg-[#0a1628] border border-white/5">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${t.color}15`, border: `1px solid ${t.color}30` }}
                  >
                    <t.icon className="w-5 h-5" style={{ color: t.color }} />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm mb-1">{t.label}</div>
                    <div className="text-gray-400 text-xs leading-relaxed">{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Integrated solution pitch */}
          <div className="grid lg:grid-cols-2 gap-10 mb-16">
            <div className="p-8 bg-[#0a1628] border border-[#ffb627]/20">
              <h3 className="text-white font-['Orbitron'] font-bold text-xl mb-4">Why Clients Work with Spartan Buildings / IPXCOM</h3>
              <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                Unlike a component-only supplier, Spartan Buildings and IPXCOM deliver integrated infrastructure solutions — letting you procure power, connectivity, controls, and physical infrastructure from one engineered source.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Solar generation",
                  "Battery storage",
                  "Generator hybridization",
                  "Remote monitoring",
                  "Telecom / Starlink / VSAT",
                  "SCADA & industrial comms",
                  "Security & surveillance",
                  "Modular buildings & shelters",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs text-gray-400">
                    <CheckCircle className="w-3.5 h-3.5 text-[#22c55e] flex-shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="p-8 bg-[#0a1628] border border-[#ffb627]/20">
              <h3 className="text-white font-['Orbitron'] font-bold text-xl mb-4">Ideal Markets for Utility-Scale</h3>
              <div className="flex flex-wrap gap-3 mb-6">
                {utilityMarkets.map((m) => (
                  <span key={m} className="px-4 py-2 border border-[#ffb627]/30 text-[#ffb627] text-sm font-medium">{m}</span>
                ))}
              </div>
              <div className="border-t border-white/5 pt-5">
                <div className="text-gray-500 text-xs font-['Fira_Code'] tracking-wider mb-2">DISTRIBUTOR NOTE</div>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Spartan Buildings positions itself as a distributor and deployment partner for Spartan product lines. All published specifications and project references are sourced from Spartan's public documentation.
                </p>
              </div>
            </div>
          </div>

          {/* Utility CTA */}
          <div className="p-8 bg-[#0a1628] border border-[#ffb627]/30 text-center">
            <div className="text-[#ffb627] text-xs font-['Fira_Code'] tracking-widest mb-3">PLANNING A LARGE SOLAR OR HYBRID POWER PROJECT?</div>
            <h3 className="text-2xl font-['Orbitron'] font-bold text-white mb-4">
              Request Commercial Pricing & Engineering Review
            </h3>
            <p className="text-gray-400 text-sm mb-6 max-w-2xl mx-auto leading-relaxed">
              Spartan Buildings and IPXCOM can deliver a commercial-scale energy package tailored to your site, load profile, logistics, and budget. Contact us to request a preliminary design, commercial BOM, storage sizing, or utility/hybrid architecture review.
            </p>
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 bg-[#ffb627] text-[#060e1a] px-10 py-4 font-bold text-sm tracking-wide hover:bg-[#e6a020] transition-colors">
                <Mail className="w-4 h-4" />
                Request Commercial Proposal
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── QUICK POWER STATIONS ── */}
      <section id="quick-power" className="py-20 bg-[#060e1a] border-t border-[#00d9ff]/20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
              <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">IPXCOM QUICK POWER STATIONS · VENEZUELA & GLOBAL OIL & GAS</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Restore Field Operations in <span className="text-[#00d9ff]">Days, Not Months</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              Rapid-deploy hybrid energy nodes for oil & gas rehabilitation, SCADA, communications, security, and temporary operations. Power + comms + controls + security in one package — purpose-built for Venezuela brownfield restart and remote industrial sites worldwide.
            </p>
          </div>

          {/* Venezuela callout */}
          <div className="mb-12 p-6 bg-[#0a1628] border border-[#00d9ff]/30">
            <div className="grid lg:grid-cols-3 gap-6 items-center">
              <div className="lg:col-span-2">
                <div className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest mb-3">#1 TARGET MARKET — VENEZUELA OIL & GAS REHABILITATION</div>
                <h3 className="text-white font-['Orbitron'] font-bold text-xl mb-3">Venezuela: The World's Largest Brownfield Opportunity</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Venezuela holds the world's largest proven oil reserves yet operates at a fraction of peak capacity due to decades of infrastructure deterioration. PDVSA and independent operators face a critical challenge: restoring production at hundreds of marginal fields, well pads, and gathering facilities that have lost reliable power — without waiting months for utility rebuilds.
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  IPXCOM Quick Power Stations are purpose-built for this mission: deploy in days, restore SCADA visibility, restart pumps and controls, and establish communications — then scale up as production recovers. IPXCOM has 25 years of Latin American infrastructure experience and the supply chain to deliver.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { label: "World's Largest Proven Reserves", val: "303 Billion Barrels" },
                  { label: "Current Production vs. Peak", val: "~800K vs 3.5M bbl/day" },
                  { label: "Brownfield Sites Needing Power", val: "Hundreds of Fields" },
                  { label: "IPXCOM Latin America Experience", val: "25+ Years" },
                ].map(s => (
                  <div key={s.label} className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-gray-500 text-xs">{s.label}</span>
                    <span className="text-[#00d9ff] font-bold text-sm font-mono">{s.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* QPS Units */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {qpsUnits.map((unit) => (
              <div key={unit.id} className="bg-[#0a1628] border border-white/5 hover:border-[#00d9ff]/20 transition-colors overflow-hidden">
                {/* Header */}
                <div className="p-5 border-b border-white/5" style={{ borderTopColor: unit.color, borderTopWidth: 3 }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-['Orbitron'] font-black text-2xl" style={{ color: unit.color }}>{unit.id}</span>
                    <span className="font-['Fira_Code'] font-bold text-lg text-white">{unit.kw}</span>
                  </div>
                  <div className="text-gray-400 text-sm">{unit.tagline}</div>
                </div>
                {/* Best for */}
                <div className="p-5 border-b border-white/5">
                  <div className="text-xs font-['Fira_Code'] tracking-wider mb-3" style={{ color: unit.color }}>BEST FOR</div>
                  <ul className="space-y-1.5">
                    {unit.bestFor.map(b => (
                      <li key={b} className="flex items-start gap-2 text-xs text-gray-400">
                        <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: unit.color }} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Config */}
                <div className="p-5 border-b border-white/5">
                  <div className="text-xs font-['Fira_Code'] tracking-wider mb-3 text-gray-500">TYPICAL CONFIGURATION</div>
                  <ul className="space-y-1.5">
                    {unit.config.map(c => (
                      <li key={c} className="flex items-start gap-2 text-xs text-gray-500">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ backgroundColor: unit.color }} />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Use case */}
                <div className="p-5">
                  <div className="text-xs font-['Fira_Code'] tracking-wider mb-2 text-gray-600">USE CASE</div>
                  <p className="text-gray-400 text-xs leading-relaxed italic">{unit.useCase}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Smart features + commercial model */}
          <div className="grid lg:grid-cols-2 gap-6 mb-10">
            <div className="p-6 bg-[#0a1628] border border-white/5">
              <div className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-wider mb-4">INTELLIGENT REMOTE OPERATIONS PLATFORM</div>
              <h3 className="text-white font-bold text-lg mb-4">Every QPS Includes Smart Features</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Remote dashboard", "Generator runtime analytics",
                  "Battery SOC monitoring", "Solar production monitoring",
                  "Camera integration", "Door intrusion alerts",
                  "Tank / fuel level sensors", "LTE / Starlink / VSAT connectivity",
                  "Weather station option", "Fuel optimization controls",
                ].map(f => (
                  <div key={f} className="flex items-start gap-2 text-xs text-gray-400">
                    <CheckCircle className="w-3.5 h-3.5 text-[#00d9ff] flex-shrink-0 mt-0.5" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <div className="p-6 bg-[#0a1628] border border-white/5">
              <div className="text-[#22c55e] text-xs font-['Fira_Code'] tracking-wider mb-4">COMMERCIAL MODEL</div>
              <h3 className="text-white font-bold text-lg mb-4">Available as Sale, Lease, or Managed Service</h3>
              <div className="space-y-3">
                {[
                  { model: "Outright Sale", desc: "Client owns the unit. Best for long-term field assets." },
                  { model: "Lease / Lease-to-Own", desc: "Preserve capital. Fixed monthly payments with ownership option." },
                  { model: "Emergency Rental", desc: "Rapid deployment for urgent field restoration needs." },
                  { model: "Managed Service", desc: "IPXCOM monitors, maintains, and optimizes — recurring revenue model. Includes alarm response, fuel optimization, network support, and preventive maintenance." },
                ].map(m => (
                  <div key={m.model} className="border-l-2 border-[#22c55e]/40 pl-4">
                    <div className="text-white font-semibold text-sm">{m.model}</div>
                    <div className="text-gray-500 text-xs leading-relaxed">{m.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* QPS CTA */}
          <div className="p-8 bg-[#0a1628] border border-[#00d9ff]/30 text-center">
            <div className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest mb-3">RESTORE PRODUCTION FAST · VENEZUELA & GLOBAL OIL & GAS</div>
            <h3 className="text-2xl font-['Orbitron'] font-bold text-white mb-4">
              Request a Quick Power Station Proposal
            </h3>
            <p className="text-gray-400 text-sm mb-6 max-w-2xl mx-auto leading-relaxed">
              Tell us your site, load requirements, and timeline. IPXCOM will respond within 48 hours with a QPS configuration and deployment plan.
            </p>
            <Link href="/spartan-contact">
              <button className="inline-flex items-center gap-2 bg-[#00d9ff] text-[#060e1a] px-10 py-4 font-bold text-sm tracking-wide hover:bg-white transition-colors">
                <Zap className="w-4 h-4" />
                Request QPS Proposal
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── GREEN TECH INNOVATIONS + DOWNLOADS ── */}
      <section id="innovations-downloads" className="py-20 bg-[#0a1628] border-t border-[#22c55e]/20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#22c55e]/30 bg-[#22c55e]/10">
              <span className="text-[#22c55e] text-xs font-['Fira_Code'] tracking-widest">GREEN TECHNOLOGY INNOVATIONS · 2025–2026</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              10 Innovations We Deploy <span className="text-[#22c55e]">Today</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              Spartan Buildings leverages the world's most advanced green energy technologies — from N-type TOPCon solar cells achieving 22–24% efficiency to containerized BESS enabling utility-scale storage anywhere on earth. These are not future technologies. They are deployable today.
            </p>
          </div>

          {/* Innovations grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-16">
            {greenTechInnovations.map((item) => (
              <div key={item.num} className="flex items-start gap-4 p-5 bg-[#060e1a] border border-white/5 hover:border-[#22c55e]/20 transition-colors">
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0 font-['Orbitron'] font-black text-sm"
                  style={{ backgroundColor: `${item.color}20`, color: item.color, border: `1px solid ${item.color}30` }}
                >
                  {item.num}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-bold text-sm mb-1">{item.title}</div>
                  <div className="text-gray-400 text-xs leading-relaxed mb-2">{item.desc}</div>
                  <div className="font-['Fira_Code'] text-xs" style={{ color: item.color }}>{item.tag}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Request Quote CTA */}
          <div className="mb-4">
            <Link href="/spartan-contact">
              <div className="flex items-center gap-4 p-6 bg-[#22c55e] hover:bg-[#16a34a] transition-colors cursor-pointer max-w-sm">
                <div className="w-12 h-12 flex items-center justify-center bg-[#060e1a]/20 flex-shrink-0">
                  <ArrowRight className="w-6 h-6 text-[#060e1a]" />
                </div>
                <div>
                  <div className="text-[#060e1a] font-bold text-sm mb-1">Request a Green Energy Quote</div>
                  <div className="text-[#060e1a]/70 text-xs">Dedicated project intake form · 48hr response</div>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center">
            <p className="text-gray-600 text-xs font-['Fira_Code'] tracking-wider">
              Sources: IEA Global Energy Storage Report 2025 · Solar Market Insight Q3 2025 · GlobalData Mining Renewable Power Report 2026 · Jinko Solar TOPCon Efficiency Record Nov 2025
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#060e1a] border-t border-[#22c55e]/20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 border border-[#22c55e]/30 bg-[#22c55e]/10">
            <span className="text-[#22c55e] text-xs font-['Fira_Code'] tracking-widest">BUILD SMARTER. POWER ANYWHERE.</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-['Orbitron'] font-bold text-white mb-6">
            Ready to Power Your<br />
            <span className="text-[#22c55e]">Next Project?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Let Spartan Buildings and IPXCOM design a green energy package tailored to your site, market, and budget. Contact us today to request a preliminary design, budget pricing, site assessment, or turnkey package proposal.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 bg-[#22c55e] text-[#060e1a] px-10 py-4 font-bold text-sm tracking-wide hover:bg-[#16a34a] transition-colors">
                <Mail className="w-4 h-4" />
                Contact Us Today
              </button>
            </Link>
            <Link href="/services">
              <button className="inline-flex items-center gap-2 border border-[#00d9ff]/40 text-[#00d9ff] px-10 py-4 font-bold text-sm tracking-wide hover:bg-[#00d9ff]/10 transition-colors">
                <Globe className="w-4 h-4" />
                View IPXCOM Services
              </button>
            </Link>
          </div>
          <p className="text-gray-600 text-sm mt-8">
            SpartanBuildings.com is a wholly owned subsidiary of IPXCOM, delivering integrated green energy, modular building, and infrastructure solutions worldwide.
          </p>
        </div>
      </section>
    </div>
  );
}
