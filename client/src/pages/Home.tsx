import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/hero-operations-team_63dc1158.jpg";
const FIELD_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/field-engineers-sunrise_ac821fe2.jpg";
const UN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/un-monitoring-room_fbeb60f6.jpg";
const DEPLOY_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/rapid-deploy-building_0a5a4e12.jpg";

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-[#0a0f14] text-white">
      <Navigation />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
        {/* Full-bleed image */}
        <img
          src={HERO_IMG}
          alt="IPXCOM global operations team"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Gradient overlay — dark at bottom for text legibility, lighter at top */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f14] via-[#0a0f14]/55 to-transparent" />

        {/* Hero text — bottom-left, gallery-style breathing room */}
        <div className="relative z-10 w-full pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto px-8 md:px-16">
            <p className="text-[#00d9ff] font-['Fira_Code'] text-sm tracking-[0.25em] uppercase mb-6 opacity-90">
              IPXCOM · Est. 1999
            </p>
            <h1 className="font-['Orbitron'] font-bold text-5xl md:text-[4.5rem] lg:text-[5.5rem] leading-[1.05] mb-8 max-w-3xl">
              When It Has<br />
              to <span className="text-[#00d9ff]">Work.</span>
            </h1>
            <p className="text-gray-300 text-xl md:text-2xl max-w-xl mb-10 leading-relaxed font-light">
              Critical infrastructure. Extreme environments.<br />
              90 countries. Zero failures.
            </p>
            <Link href="/about">
              <button className="inline-flex items-center gap-3 px-10 py-4 bg-[#00d9ff] text-[#0a0f14] font-bold text-base tracking-wide hover:bg-white transition-colors duration-300">
                Talk to an Engineer
                <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROOF STRIP ──────────────────────────────────────────────────── */}
      <section className="bg-[#0d1520] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-8 md:px-16 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-white/10">
          {[
            { value: "248+", label: "Sites Worldwide" },
            { value: "100",  label: "Countries" },
            { value: "25",   label: "Years Operating" },
            { value: "0",    label: "Security Breaches" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center md:px-8">
              <div className="font-['Orbitron'] font-bold text-4xl md:text-5xl text-[#00d9ff] mb-2">{value}</div>
              <div className="text-gray-400 text-sm tracking-wide uppercase">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── NORTHROP GRUMMAN AWARD — BLAZONED ───────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#0a0f14]">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Award image — large, prominent */}
            <div className="relative">
              <div className="absolute -inset-4 bg-[#00d9ff]/5 blur-2xl rounded-full" />
              <img
                src="https://dev.ipxcom.com/wp-content/uploads/2025/01/northrop-grumman-award.jpg"
                alt="Northrop Grumman Supplier Excellence Award — IPX International Systems"
                className="relative w-full max-w-sm mx-auto object-contain drop-shadow-2xl"
                onError={(e) => {
                  // fallback: show a styled placeholder if image 404s
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              {/* Fallback award display */}
              <div className="relative w-full max-w-sm mx-auto bg-gradient-to-br from-[#1a2535] to-[#0d1520] border border-[#00d9ff]/20 p-12 text-center">
                <div className="text-6xl mb-4">🏆</div>
                <div className="font-['Orbitron'] text-[#00d9ff] text-sm tracking-widest uppercase mb-2">Supplier Excellence</div>
                <div className="font-['Orbitron'] font-bold text-2xl text-white mb-1">Award Winner</div>
                <div className="text-gray-400 text-sm">Northrop Grumman</div>
              </div>
            </div>

            {/* Award copy */}
            <div>
              <p className="text-[#00d9ff] font-['Fira_Code'] text-xs tracking-[0.3em] uppercase mb-4">
                SYSTEMS INTEGRATION EXCELLENCE
              </p>
              <h2 className="font-['Orbitron'] font-bold text-3xl md:text-4xl leading-tight mb-6">
                Northrop Grumman chose us.<br />
                <span className="text-[#00d9ff]">Beat 3,000 competitors.</span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                IPXCOM was selected by Northrop Grumman, Comtech, and ViaSat to deploy 
                17 Earth Stations globally for the Blue Force Tracking network — the 
                battlefield command-and-control system that keeps soldiers alive.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Seven years contracted. 99.999% network uptime. Northrop Grumman's 
                highest supplier honor, awarded for extraordinary performance in 
                mission-critical defense infrastructure.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { n: "7", sub: "Years Contracted" },
                  { n: "99.999%", sub: "Network Uptime" },
                  { n: "#1", sub: "of 3,000+ Suppliers" },
                ].map(({ n, sub }) => (
                  <div key={sub} className="border-l-2 border-[#00d9ff]/40 pl-4">
                    <div className="font-['Orbitron'] font-bold text-2xl text-[#00d9ff]">{n}</div>
                    <div className="text-gray-500 text-xs mt-1">{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THREE MISSION IMAGES — SHOW DON'T TELL ──────────────────────── */}
      <section className="bg-[#0d1520] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="mb-16">
            <p className="text-[#00d9ff] font-['Fira_Code'] text-xs tracking-[0.3em] uppercase mb-4">WHAT WE DO</p>
            <h2 className="font-['Orbitron'] font-bold text-3xl md:text-4xl max-w-xl leading-tight">
              Three capabilities.<br />
              <span className="text-[#00d9ff]">One team.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Build */}
            <Link href="/services#build">
              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-6 aspect-[4/3]">
                  <img
                    src={DEPLOY_IMG}
                    alt="Rapid deployment in extreme environments"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-[#00d9ff] font-['Fira_Code'] text-xs tracking-widest uppercase mb-2">BUILD</p>
                <h3 className="font-['Orbitron'] font-bold text-xl mb-3 group-hover:text-[#00d9ff] transition-colors">
                  Infrastructure in Days
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  SIP buildings, satellite hubs, and field networks deployed in 5–21 days 
                  where conventional projects take months. Desert, Arctic, offshore, conflict zone.
                </p>
                <div className="flex items-center gap-2 text-[#00d9ff] text-sm mt-4 font-medium">
                  Explore <ArrowRight size={14} />
                </div>
              </div>
            </Link>

            {/* Operate */}
            <Link href="/services#operate">
              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-6 aspect-[4/3]">
                  <img
                    src={FIELD_IMG}
                    alt="Field engineers operating critical systems"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-[#00ff87] font-['Fira_Code'] text-xs tracking-widest uppercase mb-2">OPERATE</p>
                <h3 className="font-['Orbitron'] font-bold text-xl mb-3 group-hover:text-[#00ff87] transition-colors">
                  24 × 7 × 365
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  Global NOC, zero-trust cybersecurity, and managed field operations. 
                  We run the systems we build — no handoff, no gap, no excuse.
                </p>
                <div className="flex items-center gap-2 text-[#00ff87] text-sm mt-4 font-medium">
                  Explore <ArrowRight size={14} />
                </div>
              </div>
            </Link>

            {/* Intelligence */}
            <Link href="/services#intelligence">
              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-6 aspect-[4/3]">
                  <img
                    src={UN_IMG}
                    alt="Global monitoring and operational intelligence"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-[#ffb627] font-['Fira_Code'] text-xs tracking-widest uppercase mb-2">INTELLIGENCE</p>
                <h3 className="font-['Orbitron'] font-bold text-xl mb-3 group-hover:text-[#ffb627] transition-colors">
                  Data Becomes Decisions
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  SCADA platforms, digital twins, and real-time analytics that turn 
                  raw field data into operational clarity — from wellheads to war rooms.
                </p>
                <div className="flex items-center gap-2 text-[#ffb627] text-sm mt-4 font-medium">
                  Explore <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── UN / CTBTO REFERENCE ─────────────────────────────────────────── */}
      <section
        className="relative py-28 md:py-40 overflow-hidden"
        style={{
          backgroundImage: `url(${UN_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f14]/95 via-[#0a0f14]/80 to-[#0a0f14]/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">
          <div className="max-w-2xl">
            <p className="text-[#00d9ff] font-['Fira_Code'] text-xs tracking-[0.3em] uppercase mb-4">
              UN AGENCY · CTBTO · 8-YEAR CONTRACT
            </p>
            <h2 className="font-['Orbitron'] font-bold text-3xl md:text-5xl leading-tight mb-6">
              Monitoring the world<br />
              for nuclear tests.
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              248 installations. 100 countries. Every continent and ocean region. 
              IPXCOM provided 100+ engineers supporting the CTBTO International 
              Monitoring System — the planet's most sensitive seismic, hydroacoustic, 
              infrasound, and radionuclide network.
            </p>
            <div className="flex gap-10 mb-10">
              {[
                { n: "248", sub: "Global Stations" },
                { n: "100+", sub: "IPXCOM Engineers" },
                { n: "8th yr", sub: "of 10-Year Contract" },
              ].map(({ n, sub }) => (
                <div key={sub}>
                  <div className="font-['Orbitron'] font-bold text-3xl text-[#00d9ff]">{n}</div>
                  <div className="text-gray-400 text-xs mt-1 uppercase tracking-wide">{sub}</div>
                </div>
              ))}
            </div>
            <Link href="/past-performance">
              <button className="inline-flex items-center gap-3 px-8 py-3 border border-[#00d9ff]/50 text-[#00d9ff] text-sm font-medium tracking-wide hover:bg-[#00d9ff]/10 transition-colors">
                View Full Past Performance
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES GRID ──────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#0a0f14]">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="mb-16">
            <p className="text-[#00d9ff] font-['Fira_Code'] text-xs tracking-[0.3em] uppercase mb-4">SECTORS</p>
            <h2 className="font-['Orbitron'] font-bold text-3xl md:text-4xl leading-tight">
              Where failure<br />
              <span className="text-[#00d9ff]">is not an option.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
            {[
              { label: "Energy & Oil & Gas",       icon: "⚡", accent: "#00d9ff", href: "/industries" },
              { label: "Defense & Government",      icon: "🛡",  accent: "#00ff87", href: "/industries" },
              { label: "UN & International Bodies", icon: "🌐", accent: "#ffb627", href: "/industries" },
              { label: "Healthcare & Emergency",    icon: "🏥", accent: "#00d9ff", href: "/industries" },
              { label: "Mining & Resources",        icon: "⛏",  accent: "#00ff87", href: "/industries" },
              { label: "Maritime & Offshore",       icon: "🚢", accent: "#ffb627", href: "/industries" },
              { label: "Broadcast & Media",         icon: "📡", accent: "#00d9ff", href: "/industries" },
              { label: "Education & Research",      icon: "🎓", accent: "#00ff87", href: "/industries" },
            ].map(({ label, icon, accent, href }) => (
              <Link key={label} href={href}>
                <div
                  className="bg-[#0d1520] p-8 flex flex-col gap-4 cursor-pointer group hover:bg-[#111d2e] transition-colors"
                  style={{ borderBottom: `2px solid transparent` }}
                >
                  <span className="text-3xl">{icon}</span>
                  <span
                    className="font-['Orbitron'] font-bold text-sm leading-tight group-hover:transition-colors"
                    style={{ color: "inherit" }}
                  >
                    {label}
                  </span>
                  <ArrowRight
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: accent }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── GLOBAL FOOTPRINT STRIP ───────────────────────────────────────── */}
      <section className="bg-[#0d1520] border-y border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-8 md:px-16 text-center">
          <p className="text-[#00d9ff] font-['Fira_Code'] text-xs tracking-[0.3em] uppercase mb-6">GLOBAL FOOTPRINT</p>
          <h2 className="font-['Orbitron'] font-bold text-4xl md:text-6xl mb-4">
            248 Sites. 90 Countries.
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12">
            From Arctic seismic arrays to Pacific island relay stations, from Baghdad 
            compounds to West African jungle fiber — IPXCOM engineers have been 
            deployed on every continent and across every ocean region.
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
            {[
              { region: "Africa",      sites: "41" },
              { region: "Middle East", sites: "15" },
              { region: "Europe",      sites: "28" },
              { region: "Asia",        sites: "32" },
              { region: "Americas",    sites: "35" },
              { region: "Pacific",     sites: "18" },
            ].map(({ region, sites }) => (
              <div key={region}>
                <div className="font-['Orbitron'] font-bold text-2xl text-[#00d9ff]">{sites}</div>
                <div className="text-gray-500 text-xs mt-1 uppercase tracking-wide">{region}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="py-28 md:py-40 bg-[#0a0f14]">
        <div className="max-w-7xl mx-auto px-8 md:px-16 text-center">
          <p className="text-[#00d9ff] font-['Fira_Code'] text-xs tracking-[0.3em] uppercase mb-6">READY?</p>
          <h2 className="font-['Orbitron'] font-bold text-4xl md:text-6xl leading-tight mb-8">
            Your infrastructure.<br />
            <span className="text-[#00d9ff]">Our engineers.</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-xl mx-auto mb-12">
            Tell us where. Tell us when. We'll handle the rest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/about">
              <button className="px-12 py-4 bg-[#00d9ff] text-[#0a0f14] font-bold text-base tracking-wide hover:bg-white transition-colors duration-300">
                Schedule a Consultation
              </button>
            </Link>
            <Link href="/past-performance">
              <button className="px-12 py-4 border border-white/20 text-white text-base tracking-wide hover:border-[#00d9ff]/50 hover:text-[#00d9ff] transition-colors duration-300">
                View Past Performance
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
