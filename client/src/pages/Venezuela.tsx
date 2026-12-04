import { Link } from "wouter";
import {
  Zap, Radio, Cpu, RefreshCw, Droplets, Building2,
  Shield, Wrench, Globe, ArrowRight, CheckCircle, Mail,
  TrendingUp, MapPin, Activity
} from "lucide-react";

// ─── 9 Service Pillars ────────────────────────────────────────────────────────
const services = [
  {
    num: "01",
    icon: Zap,
    color: "#ffb627",
    badge: "CRITICAL #1 GAP",
    title: "Power Infrastructure",
    problem: "Most fields suffer from unreliable grid, diesel dependency, and frequent outages.",
    solutions: [
      "Hybrid power systems (solar + battery + generator)",
      "Rapid-deploy field power — 10 kW / 20 kW / 100 kW Quick Power Stations",
      "Microgrids for central processing facilities",
      "Power conditioning and surge protection",
    ],
    cta: { label: "View Quick Power Stations", href: "/spartan-buildings#utility" },
  },
  {
    num: "02",
    icon: Radio,
    color: "#00d9ff",
    badge: "CONNECTIVITY",
    title: "Communications & Connectivity",
    problem: "Many Venezuelan fields operate with limited or no reliable connectivity and fragmented SCADA links.",
    solutions: [
      "VSAT / Starlink deployment for remote field sites",
      "Private LTE / wireless backhaul networks",
      "Redundant communications architecture",
      "Field-to-HQ secure networking",
    ],
    cta: { label: "View Communications Services", href: "/services#build" },
  },
  {
    num: "03",
    icon: Cpu,
    color: "#a78bfa",
    badge: "IoT & MONITORING",
    title: "Industrial IoT & Monitoring",
    problem: "Lack of real-time visibility and reactive maintenance culture drives production losses.",
    solutions: [
      "Sensor deployment — pressure, flow, vibration, temperature",
      "Video surveillance across wellheads and facilities",
      "SCADA modernization and edge compute integration",
      "Remote monitoring dashboards and predictive maintenance",
    ],
    cta: { label: "View Spartan SCADA & Smart Meters", href: "/iot-maintenance" },
  },
  {
    num: "04",
    icon: RefreshCw,
    color: "#22c55e",
    badge: "HIGH DEMAND",
    title: "Oil Field Rehabilitation",
    problem: "Many assets are idle, partially damaged, or severely underperforming due to years of neglect.",
    solutions: [
      "Well reactivation support and field diagnostics",
      "Artificial lift optimization",
      "Pump and compressor restart systems",
      "Field engineering surveys and EPC delivery",
    ],
    cta: { label: "Bundle with Power + Monitoring", href: "/contact" },
  },
  {
    num: "05",
    icon: Droplets,
    color: "#38bdf8",
    badge: "PIPELINE INTEGRITY",
    title: "Pipeline & Transport Integrity",
    problem: "Leaks, theft, corrosion, and poor monitoring result in significant production and revenue losses.",
    solutions: [
      "Leak detection systems with automated alerting",
      "Flow monitoring and remote valve control",
      "Security and surveillance along pipeline corridors",
      "Integrity management and corrosion monitoring",
    ],
    cta: { label: "Contact IPXCOM", href: "/contact" },
  },
  {
    num: "06",
    icon: Building2,
    color: "#fb923c",
    badge: "FACILITY UPGRADE",
    title: "Facility Modernization",
    problem: "Processing and storage sites have outdated control systems and poor automation.",
    solutions: [
      "SCADA upgrades and HMI modernization",
      "Edge compute and automation integration",
      "Tank monitoring systems",
      "Safety system integration and compliance",
    ],
    cta: { label: "View Operational Intelligence", href: "/services#intelligence" },
  },
  {
    num: "07",
    icon: Shield,
    color: "#f43f5e",
    badge: "SECURITY",
    title: "Security & Asset Protection",
    problem: "Theft, sabotage, and unauthorized access are major operational risks across Venezuelan fields.",
    solutions: [
      "AI-enabled video surveillance at wellheads and facilities",
      "Perimeter security systems with intrusion detection",
      "Remote monitoring centers with 24×7 operations",
      "Integrated access control and alarm management",
    ],
    cta: { label: "View Cybersecurity Services", href: "/services#cybersecurity" },
  },
  {
    num: "08",
    icon: Wrench,
    color: "#fbbf24",
    badge: "FIELD SERVICES",
    title: "Maintenance & Field Services",
    problem: "Limited skilled workforce and delayed response times create operational bottlenecks.",
    solutions: [
      "Remote diagnostics via Spartan SCADA & Smart Meters IoT sensors",
      "Predictive maintenance programs reducing unplanned downtime",
      "Managed services contracts with defined SLAs",
      "Field engineering support — boots on the ground",
    ],
    cta: { label: "View Managed Services", href: "/services#operate" },
  },
  {
    num: "09",
    icon: Globe,
    color: "#34d399",
    badge: "DIGITAL TRANSFORMATION",
    title: "Digital Transformation Layer",
    problem: "Venezuela needs to move from analog to digital operations across the entire production stack.",
    solutions: [
      "Centralized operations dashboards for multi-site visibility",
      "Data integration platforms connecting SCADA, IoT, and ERP",
      "AI analytics for production optimization",
      "AWS cloud migration for SCADA historians and data management",
    ],
    cta: { label: "View Operational Intelligence", href: "/services#intelligence" },
  },
];

// ─── Platform bundle ──────────────────────────────────────────────────────────
const platformBundle = [
  { icon: Zap, label: "Quick Power Stations", detail: "10 kW / 20 kW / 100 kW rapid-deploy units", color: "#ffb627" },
  { icon: Radio, label: "VSAT / Starlink Connectivity", detail: "Multi-orbit satellite for remote field sites", color: "#00d9ff" },
  { icon: Cpu, label: "Industrial IoT Sensors", detail: "Pressure, flow, vibration, temp — Spartan SCADA & Smart Meters", color: "#a78bfa" },
  { icon: Activity, label: "SCADA + Edge Compute", detail: "Modernized control and real-time analytics", color: "#22c55e" },
  { icon: Shield, label: "Camera & Security Systems", detail: "AI-enabled surveillance and intrusion detection", color: "#f43f5e" },
  { icon: Globe, label: "Remote Monitoring + Managed Services", detail: "24×7 NOC with defined SLAs", color: "#34d399" },
];

// ─── Entry phases ─────────────────────────────────────────────────────────────
const phases = [
  {
    num: "01",
    label: "PHASE 1 — PILOT",
    title: "Pilot Project",
    color: "#00d9ff",
    items: [
      "1–2 sites selected for initial deployment",
      "10 kW or 20 kW Quick Power Station installation",
      "Add monitoring + connectivity layer",
      "Establish IPXCOM field presence",
    ],
  },
  {
    num: "02",
    label: "PHASE 2 — SCALE",
    title: "Multi-Site Rollout",
    color: "#ffb627",
    items: [
      "Expand to multi-site deployment",
      "Add security and SCADA modernization",
      "Integrate predictive maintenance platform",
      "Build out field engineering team",
    ],
  },
  {
    num: "03",
    label: "PHASE 3 — PLATFORM",
    title: "Managed Platform",
    color: "#22c55e",
    items: [
      "Central monitoring center established",
      "Managed services contract with PDVSA or operator",
      "Full digital transformation layer deployed",
      "AWS cloud SCADA and AI analytics operational",
    ],
  },
];

export default function Venezuela() {
  return (
    <div className="min-h-screen bg-[#060e1a]">

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060e1a]/60 via-transparent to-[#060e1a]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-5xl">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-5 h-5 text-[#ffb627]" />
              <div className="inline-block px-4 py-1.5 border border-[#ffb627]/30 bg-[#ffb627]/10">
                <span className="text-[#ffb627] text-xs font-['Fira_Code'] tracking-widest">
                  VENEZUELA · OIL FIELD REHABILITATION PLATFORM
                </span>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-['Orbitron'] font-bold text-white mb-6 leading-tight">
              Restart Venezuela's<br />
              <span className="text-[#ffb627]">Oil Production.</span>
            </h1>
            <p className="text-gray-300 text-xl mb-6 leading-relaxed max-w-3xl">
              Venezuela holds the world's largest proven oil reserves — 303 billion barrels — yet production has collapsed from 3.2 million bpd to under 800,000 bpd. The gap is not geological. It's infrastructure.
            </p>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-3xl">
              IPXCOM delivers the complete oil field rehabilitation stack: power, connectivity, IoT monitoring, SCADA, security, and managed services — integrated into a single deployable platform with 25+ years of Latin American operations experience and boots on the ground in Venezuela for the last 8 years.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-[#ffb627] text-[#060e1a] px-8 py-4 font-bold text-sm tracking-wide hover:bg-white transition-colors">
                  Request a Briefing <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/spartan-buildings#utility">
                <button className="inline-flex items-center gap-2 border border-[#ffb627]/40 text-[#ffb627] px-8 py-4 font-bold text-sm tracking-wide hover:border-[#ffb627] hover:bg-[#ffb627]/5 transition-colors">
                  View Quick Power Stations
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── KEY STATS ── */}
      <section className="py-14 bg-[#0a1628] border-y border-[#ffb627]/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: "303B", label: "Barrels proven reserves", sub: "World's largest", color: "#ffb627" },
              { val: "~800K", label: "Current bpd production", sub: "Down from 3.2M peak", color: "#f43f5e" },
              { val: "25+", label: "Years IPXCOM Latin America", sub: "Operations experience", color: "#00d9ff" },
              { val: "8 Yrs", label: "Boots on ground in VZ", sub: "Oil producing regions", color: "#22c55e" },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="font-['Orbitron'] font-black text-3xl md:text-4xl mb-1" style={{ color: s.color }}>{s.val}</div>
                <div className="text-white text-sm font-semibold mb-0.5">{s.label}</div>
                <div className="text-gray-500 text-xs">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9 SERVICE PILLARS ── */}
      <section className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#ffb627]/30 bg-[#ffb627]/10">
              <span className="text-[#ffb627] text-xs font-['Fira_Code'] tracking-widest">CORE SERVICES REQUIRED TO EXPAND OIL PRODUCTION</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              9 Pillars of the<br />
              <span className="text-[#ffb627]">IPXCOM Rehabilitation Platform</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              Every Venezuelan oil field faces the same infrastructure gaps. IPXCOM has the capability, supply chain, and field presence to close all nine — deployed as a unified platform or modular by priority.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc) => (
              <div key={svc.num} className="p-6 bg-[#0a1628] border border-white/5 hover:border-white/15 transition-colors flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <svc.icon className="w-7 h-7 flex-shrink-0" style={{ color: svc.color }} />
                  <span className="text-xs font-['Fira_Code'] px-2 py-0.5 border" style={{ color: svc.color, borderColor: `${svc.color}40`, backgroundColor: `${svc.color}10` }}>
                    {svc.badge}
                  </span>
                </div>
                <div className="text-gray-600 text-xs font-['Fira_Code'] mb-1">{svc.num}</div>
                <h3 className="text-white font-bold text-lg mb-3">{svc.title}</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed italic">"{svc.problem}"</p>
                <ul className="space-y-2 mb-5 flex-1">
                  {svc.solutions.map(s => (
                    <li key={s} className="flex items-start gap-2 text-xs text-gray-400">
                      <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: svc.color }} />
                      {s}
                    </li>
                  ))}
                </ul>
                <Link href={svc.cta.href}>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer" style={{ color: svc.color }}>
                    {svc.cta.label} <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLATFORM BUNDLE ── */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
                <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">INTEGRATED RECOVERY INFRASTRUCTURE</span>
              </div>
              <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-6">
                IPXCOM Oil Field<br />
                <span className="text-[#00d9ff]">Rehabilitation Platform</span>
              </h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Rather than managing six different vendors across power, communications, IoT, SCADA, security, and managed services — IPXCOM delivers the complete stack as a single integrated platform. One contract. One point of accountability. One team with 25 years of Latin American infrastructure experience.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                IPXCOM has maintained boots on the ground in Venezuela's oil producing regions for the last 8 years — with the relationships, logistics, and operational knowledge to deploy rapidly and operate reliably in-country.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact">
                  <button className="inline-flex items-center gap-2 bg-[#00d9ff] text-[#060e1a] px-6 py-3 font-bold text-sm hover:bg-white transition-colors">
                    <Mail className="w-4 h-4" />
                    Request Platform Briefing
                  </button>
                </Link>
                <Link href="/spartan-contact">
                  <button className="inline-flex items-center gap-2 border border-[#00d9ff]/40 text-[#00d9ff] px-6 py-3 font-bold text-sm hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 transition-colors">
                    Get a Quote
                  </button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {platformBundle.map((item) => (
                <div key={item.label} className="p-5 bg-[#060e1a] border border-white/5">
                  <item.icon className="w-6 h-6 mb-3" style={{ color: item.color }} />
                  <div className="text-white font-semibold text-sm mb-1">{item.label}</div>
                  <div className="text-gray-500 text-xs leading-snug">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3-PHASE ENTRY STRATEGY ── */}
      <section className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#22c55e]/30 bg-[#22c55e]/10">
              <span className="text-[#22c55e] text-xs font-['Fira_Code'] tracking-widest">ENTRY STRATEGY FOR IPXCOM</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Three-Phase<br />
              <span className="text-[#22c55e]">Deployment Roadmap</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From a single pilot site to a full managed platform — IPXCOM's phased approach minimizes risk while building toward complete field rehabilitation.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {phases.map((phase) => (
              <div key={phase.num} className="p-8 bg-[#0a1628] border-t-2" style={{ borderTopColor: phase.color }}>
                <div className="text-xs font-['Fira_Code'] tracking-widest mb-2" style={{ color: phase.color }}>{phase.label}</div>
                <h3 className="text-white font-['Orbitron'] font-bold text-xl mb-5">{phase.title}</h3>
                <ul className="space-y-3">
                  {phase.items.map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm text-gray-400">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: phase.color }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REBUILD IN DAYS SECTION ── */}
      <section className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#f43f5e]/30 bg-[#f43f5e]/10">
              <span className="text-[#f43f5e] text-xs font-['Fira_Code'] tracking-widest">RAPID RECOVERY PLATFORM</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-['Orbitron'] font-bold text-white mb-4">
              Rebuild Energy Infrastructure<br />
              <span className="text-[#f43f5e]">in Days — Not Months</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-6">
              Rapid Power, Connectivity, and Security for Oil &amp; Gas Recovery Zones. When facilities are down, every day costs <span className="text-white font-semibold">$10M–$100M</span>. Governments need fast restart, not perfect rebuild. Traditional EPC firms are too slow — IPXCOM moves with agility in international markets.
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-xs font-['Fira_Code']">
              {['Facilities Down = $10–$100M/Day', 'Governments Need Fast Restart', 'Traditional EPC Too Slow', 'IPXCOM Moves with Agility'].map(tag => (
                <span key={tag} className="px-3 py-1.5 border border-[#f43f5e]/30 text-[#f43f5e]">{tag}</span>
              ))}
            </div>
          </div>

          {/* 6 Rapid Deployment Pillars */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              {
                num: '01',
                color: '#00d9ff',
                title: 'Rapid Deploy Communications',
                badge: 'ZERO TO OPERATIONAL IN 24 HRS',
                bullets: [
                  'Starlink → T-Mobile satellite backhaul for field crews',
                  'VSAT networks (enterprise grade)',
                  'Private LTE / 5G field bubbles',
                ],
                outcome: 'From zero comms to operational network in 24 hours',
              },
              {
                num: '02',
                color: '#ffb627',
                title: 'Remote Power Systems',
                badge: 'RESTORE POWER WHERE GRID IS GONE',
                bullets: [
                  '10 kW → 1 MW modular power systems',
                  'Solar + battery + propane hybrid configurations',
                  'Containerized Quick Power Stations',
                ],
                outcome: 'Restore power where grid is gone',
              },
              {
                num: '03',
                color: '#a78bfa',
                title: 'SCADA + Data Recovery via AWS',
                badge: 'FROM DEAD DATA TO LIVE OPS',
                bullets: [
                  'Rebuild telemetry pipelines from scratch',
                  'Cloud migration (Azure → AWS)',
                  'Edge compute for offline resilience',
                ],
                outcome: 'From dead data to live operations',
              },
              {
                num: '04',
                color: '#f43f5e',
                title: 'Security & Surveillance',
                badge: 'SECURE THE FIELD FIRST',
                bullets: [
                  'Drone detection integration',
                  'AI video analytics',
                  'Pipeline / facility intrusion sensors',
                ],
                outcome: 'Secure the field before restarting production',
              },
              {
                num: '05',
                color: '#22c55e',
                title: 'Emergency Network-in-a-Box',
                badge: 'IPXCOM RAPID RECOVERY KIT',
                bullets: [
                  'Starlink + VSAT pre-integrated',
                  'Solar/battery power unit',
                  'Rugged router + firewall + cameras + sensors',
                  'Preconfigured AWS backend',
                ],
                outcome: 'One kit. Full field operational capability.',
              },
              {
                num: '06',
                color: '#fb923c',
                title: 'Logistics & Field Engineering',
                badge: 'WE GO WHERE OTHERS WON\'T',
                bullets: [
                  '100+ global engineers on standby',
                  'Rapid deployment teams — 72-hour mobilization',
                  'Harsh environment installs (desert, jungle, offshore)',
                ],
                outcome: 'We go where others won\'t',
              },
            ].map((pillar) => (
              <div key={pillar.num} className="p-6 bg-[#0a1628] border-l-2" style={{ borderLeftColor: pillar.color }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-['Orbitron'] font-bold opacity-20 text-white">{pillar.num}</span>
                  <span className="text-xs font-['Fira_Code'] tracking-wider px-2 py-1 border" style={{ color: pillar.color, borderColor: `${pillar.color}40` }}>{pillar.badge}</span>
                </div>
                <h3 className="text-white font-['Orbitron'] font-bold text-lg mb-4">{pillar.title}</h3>
                <ul className="space-y-2 mb-5">
                  {pillar.bullets.map(b => (
                    <li key={b} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: pillar.color }} />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-white/5 text-xs font-['Fira_Code'] tracking-wide" style={{ color: pillar.color }}>
                  → {pillar.outcome}
                </div>
              </div>
            ))}
          </div>

          {/* Why This Sells Now callout */}
          <div className="p-8 bg-[#0a1628] border border-[#f43f5e]/20 text-center">
            <div className="text-[#f43f5e] text-xs font-['Fira_Code'] tracking-widest mb-4">WHY THIS SELLS RIGHT NOW</div>
            <h3 className="text-white font-['Orbitron'] font-bold text-2xl mb-6">
              Venezuela &amp; Middle East Recovery Zones Are Active Today
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { stat: '$10–$100M', label: 'Lost per day when facilities are down' },
                { stat: '24 hrs', label: 'IPXCOM comms deployment time' },
                { stat: '72 hrs', label: 'Full field kit mobilization' },
                { stat: '100+', label: 'Global engineers ready to deploy' },
              ].map(item => (
                <div key={item.label} className="p-4 bg-[#060e1a] border border-white/5">
                  <div className="text-[#f43f5e] font-['Orbitron'] font-bold text-2xl mb-1">{item.stat}</div>
                  <div className="text-gray-400 text-xs leading-snug">{item.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-[#f43f5e] text-white px-8 py-3 font-bold text-sm tracking-wide hover:bg-red-600 transition-colors">
                  <Mail className="w-4 h-4" />
                  Request Rapid Recovery Briefing
                </button>
              </Link>
              <Link href="/spartan-contact">
                <button className="inline-flex items-center gap-2 border border-[#f43f5e]/40 text-[#f43f5e] px-8 py-3 font-bold text-sm tracking-wide hover:border-[#f43f5e] hover:bg-[#f43f5e]/5 transition-colors">
                  Get a Field Recovery Quote
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM LINE CTA ── */}
      <section className="py-20 bg-[#0a1628] border-t border-[#ffb627]/20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <TrendingUp className="w-10 h-10 text-[#ffb627] mx-auto mb-6" />
          <div className="text-[#ffb627] text-xs font-['Fira_Code'] tracking-widest mb-4">THE BOTTOM LINE</div>
          <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-6">
            To Expand Oil Production,<br />
            <span className="text-[#ffb627]">Venezuela Needs Four Things.</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { icon: Zap, label: "Power to restart assets", color: "#ffb627" },
              { icon: Globe, label: "Visibility to manage operations", color: "#00d9ff" },
              { icon: Shield, label: "Security to protect output", color: "#f43f5e" },
              { icon: Radio, label: "Connectivity to tie it all together", color: "#22c55e" },
            ].map(item => (
              <div key={item.label} className="p-4 bg-[#060e1a] border border-white/5 text-center">
                <item.icon className="w-6 h-6 mx-auto mb-2" style={{ color: item.color }} />
                <div className="text-white text-xs font-semibold leading-snug">{item.label}</div>
              </div>
            ))}
          </div>
          <p className="text-gray-300 text-xl font-semibold mb-8">
            IPXCOM can deliver all four — in one integrated solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 bg-[#ffb627] text-[#060e1a] px-10 py-4 font-bold text-sm tracking-wide hover:bg-white transition-colors">
                <Mail className="w-4 h-4" />
                Schedule a Venezuela Briefing
              </button>
            </Link>
            <Link href="/spartan-buildings">
              <button className="inline-flex items-center gap-2 border border-[#ffb627]/40 text-[#ffb627] px-10 py-4 font-bold text-sm tracking-wide hover:border-[#ffb627] hover:bg-[#ffb627]/5 transition-colors">
                View Green Technology Solutions
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
