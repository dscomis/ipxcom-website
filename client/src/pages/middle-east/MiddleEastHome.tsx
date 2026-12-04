import { Link } from "wouter";
import {
  Radio,
  Shield,
  Wifi,
  Phone,
  Globe,
  Zap,
  Building2,
  MapPin,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Network,
  Satellite,
} from "lucide-react";

const reconstructionMarkets = [
  {
    country: "Iraq",
    flag: "🇮🇶",
    status: "Active — 25+ Year Track Record",
    statusColor: "text-green-400",
    description:
      "IPX has operated continuously in Iraq since 2003 — Baghdad, Erbil, Tallil Air Base, and Al-Mansour District. Proven 99.99% uptime in active conflict zones with USAID, US Army, and major reconstruction contractors.",
    sectors: ["Oil & Gas", "Government", "Military", "USAID Programs"],
    opportunity: "Ongoing reconstruction, oil sector expansion, government digitization",
  },
  {
    country: "Syria",
    flag: "🇸🇾",
    status: "Emerging — Post-Assad Reconstruction 2025",
    statusColor: "text-amber-400",
    description:
      "Syria's post-conflict reconstruction represents one of the largest infrastructure rebuilding opportunities in the region. Telecommunications, power, and government connectivity are priority sectors.",
    sectors: ["Government", "NGO/USAID", "Oil & Gas", "Telecom"],
    opportunity: "National telecom rebuild, government connectivity, international aid programs",
  },
  {
    country: "Lebanon",
    flag: "🇱🇧",
    status: "Active — Beirut Port & South Lebanon Rebuild",
    statusColor: "text-amber-400",
    description:
      "Beirut port explosion aftermath and South Lebanon conflict reconstruction demand advanced communications infrastructure. Banking sector and government agencies require secure, resilient networks.",
    sectors: ["Government", "Banking", "Port/Maritime", "NGO"],
    opportunity: "Port reconstruction, government connectivity, banking sector resilience",
  },
  {
    country: "Yemen",
    flag: "🇾🇪",
    status: "Planning — Ceasefire Reconstruction Phase",
    statusColor: "text-orange-400",
    description:
      "Yemen's ceasefire creates a window for infrastructure planning. VSAT and HF radio are the only viable communications in many regions — exactly IPX's core capability since 2003.",
    sectors: ["Humanitarian", "Government", "Oil & Gas", "Military"],
    opportunity: "Humanitarian communications, oil sector restart, government rebuild",
  },
  {
    country: "Gaza / Palestine",
    flag: "🇵🇸",
    status: "Planning — Post-Conflict Infrastructure",
    statusColor: "text-orange-400",
    description:
      "Post-conflict Gaza reconstruction will require complete telecommunications infrastructure rebuild. International reconstruction programs will need proven conflict-zone communications partners.",
    sectors: ["Humanitarian", "Government", "NGO/UN", "Healthcare"],
    opportunity: "Complete telecom rebuild, hospital connectivity, government infrastructure",
  },
  {
    country: "Libya",
    flag: "🇱🇾",
    status: "Active — Oil Sector Stabilization",
    statusColor: "text-amber-400",
    description:
      "Libya's oil sector stabilization and government consolidation create demand for VSAT, SCADA, and secure government communications — all core IPX capabilities proven in similar environments.",
    sectors: ["Oil & Gas", "Government", "Military", "Port/Maritime"],
    opportunity: "Oil field communications, government connectivity, port security",
  },
];

const verifiedProjects = [
  {
    client: "The Sandi Group",
    project: "Baghdad — VSAT, VOIP, Video Conference, Cyber, Complete Network",
    period: "2001",
    scope: "Full network deployment: VSAT, VOIP, Video Conferencing, Cybersecurity, and complete network infrastructure for Baghdad operations.",
    performance: "Complete network delivered — VSAT, VOIP, Video, Cyber",
    prime: "The Sandi Group",
    location: "Baghdad, Iraq",
    tags: ["VSAT", "VOIP", "Video Conference", "Cyber", "Network"],
    caseStudyHref: null,
  },
  {
    client: "Lucent Technology",
    project: "Baghdad — VSAT, VOIP, Video Conference, Cyber Complete Network",
    period: "2004",
    scope: "Full network deployment: VSAT, VOIP, Video Conferencing, and complete Cyber network infrastructure for Baghdad operations.",
    performance: "Complete network delivered — VSAT, VOIP, Video, Cyber",
    prime: "Lucent Technology",
    location: "Baghdad, Iraq",
    tags: ["VSAT", "VOIP", "Video Conference", "Cyber", "Lucent"],
    caseStudyHref: null,
  },
  {
    client: "Louis Berger Group",
    project: "Baghdad Compound — Full IT Infrastructure",
    period: "Dec 2004 – 2008+",
    scope: "C-Band VSAT, AltiGen IP Telephony, 10+ miles CAT6, Cisco full campus, Sonicwall firewalls, APC UPS",
    performance: "99.99% uptime — documented over 3+ years in active conflict zone",
    prime: "USAID (Tijara / Inma Programs)",
    location: "Al-Mansour District, Baghdad",
    tags: ["VSAT", "VoIP", "Cisco", "USAID"],
    caseStudyHref: "/middle-east/case-studies/lbg-baghdad",
  },
  {
    client: "DynCorp International / Lucent",
    project: "Presidential Palace Complex — Baghdad",
    period: "2004–2005",
    scope: "VSAT, Video Conferencing, IP Telephony — high-security government communications for Presidential Palace complex",
    performance: "Mission-critical government communications delivered on schedule",
    prime: "DynCorp International",
    location: "Baghdad, Iraq",
    tags: ["VSAT", "Video", "VoIP", "Government"],
    caseStudyHref: null,
  },
  {
    client: "Parsons Corporation / TSG",
    project: "Tallil Air Base — VSAT & VoIP",
    period: "September 2005",
    scope: "Tier 1 2.4M C-Band VSAT, Intelsat backbone (Washington DC), Cisco Router 1721, 5x VoIP phones with US DID lines (713/972 area codes)",
    performance: "Turnkey delivery — troops calling US with local area codes from active air base",
    prime: "Parsons Corporation",
    location: "Tallil Air Base, Southern Iraq",
    tags: ["VSAT", "Military", "VoIP", "Parsons"],
    caseStudyHref: null,
  },
  {
    client: "US Army / Comtech Mobile Datacom",
    project: "World Wide GPS Blue Force Tracking",
    period: "2007–2009",
    scope: "GPS-based Blue Force Tracking network — real-time military asset tracking across Iraq theater of operations",
    performance: "Mission-critical military asset visibility — zero tracking failures reported",
    prime: "Comtech Mobile Datacom",
    location: "Iraq Theater of Operations",
    tags: ["GPS", "Military", "Tracking", "US Army"],
    caseStudyHref: null,
  },
  {
    client: "Iraqi Media Network (IMN)",
    project: "National Broadcasting Infrastructure",
    period: "2004–2005",
    scope: "Broadcasting infrastructure and network connectivity for Iraq's post-war national media network — Contract IPX 1002524",
    performance: "National media network restored and operational",
    prime: "Coalition Provisional Authority",
    location: "Baghdad, Iraq",
    tags: ["Broadcasting", "Government", "Media"],
    caseStudyHref: null,
  },
  {
    client: "Lightning Strike Force Iraq",
    project: "Military VSAT & Voice Networks",
    period: "September 2009",
    scope: "i-Direct modems, radios, LNB, VoIP phones — rapid deployment military communications network",
    performance: "Immediate timeline delivery — IPX standard for conflict zone deployments",
    prime: "US Government",
    location: "Iraq",
    tags: ["VSAT", "Military", "i-Direct"],
    caseStudyHref: null,
  },
  {
    client: "UN Oil-for-Food Program",
    project: "HF Radio Network — Iraq",
    period: "November 2003",
    scope: "Codan NGT SR HF Base & Mobile Stations (16 mobile units), CALM (Codan Automated Link Management), $103,200+ equipment package",
    performance: "Delivered to UN specifications — Codan factory (Adelaide, Australia) to Iraq",
    prime: "WWNS / Washington DC",
    location: "Iraq-wide deployment",
    tags: ["HF Radio", "UN", "Codan"],
    caseStudyHref: null,
  },
  {
    client: "USAID Iraq Reconstruction",
    project: "Multi-Site Reconstruction Support",
    period: "2003–2009",
    scope: "Security and reconstruction communications across Baghdad, Erbil, and multiple Iraq provinces — USAID programs",
    performance: "Continuous support across 6+ years of reconstruction programs",
    prime: "USAID",
    location: "Baghdad, Erbil, Iraq-wide",
    tags: ["USAID", "Government", "Reconstruction"],
    caseStudyHref: null,
  },
];

const capabilities = [
  {
    icon: Satellite,
    title: "C-Band VSAT",
    desc: "2.4M C-Band satellite networks proven in Baghdad, Tallil Air Base, and active conflict zones. 99.99% uptime documented.",
  },
  {
    icon: Phone,
    title: "AltiGen IP Telephony",
    desc: "Full AltiGen contact center and PBX deployments — from Baghdad compounds to the Lagos 767 emergency call center.",
  },
  {
    icon: Network,
    title: "Cisco Infrastructure",
    desc: "Full Cisco campus deployments — routers, switches, wireless APs, Sonicwall firewalls — in the most hostile environments on earth.",
  },
  {
    icon: Radio,
    title: "HF Radio & GPS Tracking",
    desc: "Codan HF radio networks and GPS Blue Force Tracking — when satellite fails, HF keeps communications alive.",
  },
  {
    icon: Shield,
    title: "Conflict Zone Operations",
    desc: "Baghdad curfews, movement restrictions, active fire — IPX has operated through it all since December 24, 2004.",
  },
  {
    icon: Zap,
    title: "Rapid Deployment",
    desc: '"Timeline is immediate" — the IPX standard. We mobilize faster than any competitor because we have done it before.',
  },
];

export default function MiddleEastHome() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      {/* ── Navigation ─────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d1117]/95 backdrop-blur border-b border-[#c8a84b]/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <span className="text-[#c8a84b] font-mono text-sm tracking-widest cursor-pointer hover:text-white transition-colors">
                ← IPXCOM
              </span>
            </Link>
            <span className="text-[#c8a84b]/40">|</span>
            <span className="text-white font-bold text-lg tracking-wide">IPX MIDDLE EAST</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#markets" className="text-gray-400 hover:text-[#c8a84b] transition-colors">Markets</a>
            <a href="#projects" className="text-gray-400 hover:text-[#c8a84b] transition-colors">Projects</a>
            <a href="#capabilities" className="text-gray-400 hover:text-[#c8a84b] transition-colors">Capabilities</a>
            <Link href="/middle-east/qualify">
              <span className="bg-[#c8a84b] text-black px-4 py-2 font-semibold text-sm cursor-pointer hover:bg-[#e8c86b] transition-colors">
                Qualify Your Project
              </span>
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1117]/85 via-[#0d1117]/70 to-[#0d1117]" />

        {/* Desert grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(200,168,75,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,168,75,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 mb-8 border border-[#c8a84b]/40 bg-[#c8a84b]/10">
              <AlertTriangle className="w-4 h-4 text-[#c8a84b]" />
              <span className="text-[#c8a84b] text-sm font-mono tracking-widest">
                IN THE MIDDLE EAST SINCE OCTOBER 2001 — SAUDI ARABIA &amp; IRAQ
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              When the Bombs Stop,
              <br />
              <span className="text-[#c8a84b]">Reconstruction Begins.</span>
              <br />
              <span className="text-3xl md:text-4xl text-gray-300 font-normal">IPX Was Already There.</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-3xl leading-relaxed">
              IPX Communications first arrived in the Middle East in October 2001 — installing the first
              VOIP Call Centers in Jeddah, Saudi Arabia. IPX then deployed to Baghdad in January 2004,
              delivering Internet, Cyber, Video Conferencing, and VOIP to our troops in Iraq. IPX deployed
              to the Louis Berger Group compound, delivering VSAT, AltiGen IP telephony, and a full Cisco
              campus network with 99.99% uptime through curfews, active conflict, and movement restrictions
              for 4+ years. When Syria, Lebanon, Yemen, Gaza, and Libya enter reconstruction, we are ready.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { value: "8", label: "Years in Iraq" },
                { value: "12", label: "Major Projects" },
                { value: "99.99%", label: "Baghdad Uptime" },
                { value: "6", label: "Reconstruction Markets" },
              ].map((stat) => (
                <div key={stat.label} className="border border-[#c8a84b]/30 bg-[#c8a84b]/5 p-4 text-center">
                  <div className="text-3xl font-bold text-[#c8a84b] mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/middle-east/qualify">
                <span className="inline-flex items-center gap-2 bg-[#c8a84b] text-black px-8 py-4 font-bold text-lg cursor-pointer hover:bg-[#e8c86b] transition-colors">
                  Qualify Your Project <ChevronRight className="w-5 h-5" />
                </span>
              </Link>
              <a
                href="tel:+17133575600"
                className="inline-flex items-center gap-2 border border-[#c8a84b] text-[#c8a84b] px-8 py-4 font-bold text-lg hover:bg-[#c8a84b]/10 transition-colors"
              >
                <Phone className="w-5 h-5" /> +1 713-357-5600
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Reconstruction Markets ─────────────────────────────── */}
      <section id="markets" className="py-24 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <div className="text-[#c8a84b] font-mono text-sm tracking-widest mb-4">TARGET MARKETS</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Post-Conflict Reconstruction
              <br />
              <span className="text-[#c8a84b]">Is the Largest Infrastructure Opportunity of Our Generation</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl">
              Six countries bombed by the USA, Israel, and Iran are entering reconstruction phases simultaneously.
              Each requires the same core infrastructure IPX has delivered in Iraq since 2003 — VSAT, VoIP,
              Cisco networking, and secure government communications. No competitor has our track record.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reconstructionMarkets.map((market) => (
              <div
                key={market.country}
                className="border border-[#c8a84b]/20 bg-[#161b22] p-6 hover:border-[#c8a84b]/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{market.flag}</span>
                  <div>
                    <h3 className="text-white font-bold text-xl">{market.country}</h3>
                    <span className={`text-xs font-mono ${market.statusColor}`}>{market.status}</span>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{market.description}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {market.sectors.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 bg-[#c8a84b]/10 text-[#c8a84b] border border-[#c8a84b]/20">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-gray-500 border-t border-[#c8a84b]/10 pt-3 mt-3">
                  <span className="text-[#c8a84b]">Opportunity:</span> {market.opportunity}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Saudi Arabia 2001 ────────────────────────── */}
      <section className="py-24 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <div className="text-[#c8a84b] font-mono text-sm tracking-widest mb-4">SAUDI ARABIA — OCTOBER 2001</div>
            <h2 className="text-4xl font-bold mb-4">
              First VOIP Call Centers
              <span className="text-[#c8a84b]"> Installed in the Middle East</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl">
              Jeddah, Saudi Arabia — October 2001. IPX installed the first VOIP Call Centers in the Middle East,
              working with Prince Turki (Destinations of The Kingdom Holdings) and Raed Habiss (Saudi Business Insight).
              5 Major Networks and Call Centers deployed.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { client: "Destinations of the World", detail: "50 Agents", icon: "🏢" },
              { client: "Saudi Business Insight", detail: "50 Agents", icon: "📊" },
              { client: "Manaz Al Haramain", detail: "Holy Lands — Mecca Medina — 70 Agents", icon: "🕌" },
              { client: "Bridges", detail: "66 Agents", icon: "🌉" },
              { client: "Middle East Broadcasting Company", detail: "Systems Consulting", icon: "📡" },
            ].map((item) => (
              <div key={item.client} className="border border-[#c8a84b]/20 bg-[#161b22] p-6 flex items-start gap-4">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="text-white font-bold mb-1">{item.client}</h3>
                  <p className="text-[#c8a84b] text-sm font-mono">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Verified Projects ────────────────────────── */}
      <section id="projects" className="py-24 bg-[#0a0f14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <div className="text-[#c8a84b] font-mono text-sm tracking-widest mb-4">VERIFIED DEPLOYMENTS</div>
            <h2 className="text-4xl font-bold mb-4">
              25 Years of Iraq Operations —
              <span className="text-[#c8a84b]"> Every Project Documented</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl">
              From the UN Oil-for-Food program in November 2003 to the Lightning Strike Force in 2009,
              every IPX Middle East project is documented with signed statements of work, purchase orders,
              and performance records. This is not a brochure — it is a 25-year operational history.
            </p>
          </div>

          <div className="space-y-4">
            {verifiedProjects.map((project, i) => (
              <div
                key={i}
                className="border border-[#c8a84b]/20 bg-[#161b22] p-6 hover:border-[#c8a84b]/40 transition-colors"
              >
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <div className="flex items-start gap-3 mb-2">
                      <CheckCircle className="w-5 h-5 text-[#c8a84b] mt-0.5 shrink-0" />
                      <div>
                        <h3 className="text-white font-bold text-lg">{project.client}</h3>
                        <p className="text-[#c8a84b] text-sm font-mono">{project.project}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm ml-8 mb-3 leading-relaxed">{project.scope}</p>
                    <div className="ml-8 flex flex-wrap gap-2">
                      {project.tags.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 bg-[#c8a84b]/10 text-[#c8a84b] border border-[#c8a84b]/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="border-l border-[#c8a84b]/20 pl-4 space-y-2 text-sm">
                    <div>
                      <span className="text-gray-500 text-xs uppercase tracking-wider">Period</span>
                      <p className="text-gray-300">{project.period}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 text-xs uppercase tracking-wider">Location</span>
                      <p className="text-gray-300 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#c8a84b]" /> {project.location}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-500 text-xs uppercase tracking-wider">Performance</span>
                      <p className="text-green-400 text-xs">{project.performance}</p>
                    </div>
                    {project.caseStudyHref && (
                      <Link href={project.caseStudyHref}>
                        <span className="inline-flex items-center gap-1 text-[#c8a84b] text-xs hover:underline cursor-pointer">
                          View Case Study <ChevronRight className="w-3 h-3" />
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ───────────────────────────────────────── */}
      <section id="capabilities" className="py-24 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <div className="text-[#c8a84b] font-mono text-sm tracking-widest mb-4">TECHNICAL CAPABILITIES</div>
            <h2 className="text-4xl font-bold">
              Proven in Baghdad.
              <span className="text-[#c8a84b]"> Ready for the Next Reconstruction.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title} className="border border-[#c8a84b]/20 bg-[#161b22] p-6">
                  <div className="w-12 h-12 bg-[#c8a84b]/10 border border-[#c8a84b]/30 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[#c8a84b]" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{cap.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── The IPX Iraq Story ─────────────────────────────────── */}
      <section className="py-24 bg-[#0a0f14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-[#c8a84b] font-mono text-sm tracking-widest mb-4">THE IPX IRAQ STORY</div>
              <h2 className="text-4xl font-bold mb-6">
                December 24, 2004.
                <br />
                <span className="text-[#c8a84b]">Baghdad. Christmas Eve.</span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                While most companies were celebrating the holidays, IPX Communications deployed to the
                Louis Berger Group compound in the Al-Mansour District of Baghdad. We installed VSAT,
                AltiGen IP telephony, and a full Cisco campus network — and kept it running at 99.99%
                uptime for the next four years through curfews, active conflict, and movement restrictions.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                That deployment became the template for everything that followed: DynCorp at the
                Presidential Palace, Parsons at Tallil Air Base, GPS Blue Force Tracking with the US Army,
                the Iraqi Media Network, and the UN Oil-for-Food HF radio network. Nine documented projects
                across 20 years — every one delivered on time, under fire.
              </p>
              <p className="text-gray-400 leading-relaxed">
                When Syria, Lebanon, Yemen, Gaza, and Libya enter reconstruction, they will need exactly
                what IPX has been delivering in Iraq since 2003. No competitor has been there longer.
                No competitor has our documentation. No competitor has our track record.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { year: "2001", event: "First VOIP Call Centers in the Middle East — Jeddah, Saudi Arabia (October)" },
                { year: "2003", event: "UN Oil-for-Food HF Radio Network — first Iraq deployment" },
                { year: "2004", event: "LBG Baghdad compound — VSAT + AltiGen + Cisco (Dec 24)" },
                { year: "2004", event: "DynCorp / Lucent — Presidential Palace communications" },
                { year: "2005", event: "Parsons / Tallil Air Base — VSAT + VoIP for US forces" },
                { year: "2005", event: "Iraqi Media Network — national broadcasting infrastructure" },
                { year: "2007", event: "US Army GPS Blue Force Tracking (Comtech Mobile Datacom)" },
                { year: "2008", event: "LBG Baghdad renewal — 99.99% uptime confirmed 3+ years" },
                { year: "2008", event: "LBG Erbil — USAID Tijara/Inma internet & firewall services" },
                { year: "2009", event: "Lightning Strike Force Iraq — i-Direct VSAT & voice" },
                { year: "2018", event: "Hughes Network Systems VSAT Service Agreement — Iraq" },
              ].map((item) => (
                <div key={item.year + item.event} className="flex gap-4 items-start">
                  <div className="w-16 shrink-0 text-[#c8a84b] font-mono text-sm font-bold">{item.year}</div>
                  <div className="flex-1 border-l border-[#c8a84b]/30 pl-4 pb-4">
                    <p className="text-gray-300 text-sm">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Clients & Partners ──────────────────────────────────── */}
      <section className="py-20 bg-[#0a0f14] border-t border-[#c8a84b]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="inline-block px-4 py-1 mb-4 border border-[#c8a84b]/40 bg-[#c8a84b]/10">
              <span className="text-[#c8a84b] text-xs font-mono tracking-widest">CLIENTS & PARTNERS — IRAQ, SAUDI ARABIA & BEYOND</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-3">
              Organizations We've <span className="text-[#c8a84b]">Served</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From DynCorp and Louis Berger Group in Baghdad to Northrop Grumman BFT and SpaceX — 25 years of trusted partnerships across the Middle East, Africa, and globally.
            </p>
          </div>
          <div className="bg-white rounded-sm p-6 md:p-10">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/rId7_a5dba512.png"
              alt="IPXCOM Client & Partner Organizations — Northrop Grumman, Shell, SpaceX, United Nations, Hughes, DynCorp, Parsons, Halliburton, Baker Hughes, World Bank, Transocean, Trafigura and more"
              className="w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#c8a84b]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Reconstruction Is Starting.
            <br />
            Is Your Project Ready?
          </h2>
          <p className="text-black/80 text-xl mb-10 max-w-2xl mx-auto">
            Whether you are a government agency, NGO, oil company, or reconstruction contractor —
            IPX has the credentials, the equipment, and the in-country experience to deliver.
            Let our AI qualifier match your project to the right IPX capability.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/middle-east/qualify">
              <span className="inline-flex items-center gap-2 bg-black text-[#c8a84b] px-10 py-5 font-bold text-xl cursor-pointer hover:bg-gray-900 transition-colors">
                Qualify Your Project <ChevronRight className="w-6 h-6" />
              </span>
            </Link>
            <a
              href="tel:+17133575600"
              className="inline-flex items-center gap-2 border-2 border-black text-black px-10 py-5 font-bold text-xl hover:bg-black/10 transition-colors"
            >
              <Phone className="w-6 h-6" /> +1 713-357-5600
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-[#0a0f14] border-t border-[#c8a84b]/20 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-[#c8a84b] font-bold text-lg mb-2">IPX MIDDLE EAST</div>
              <p className="text-gray-500 text-sm">
                A division of IPXCOM Technology Group.<br />
                Operational in Iraq since 2003.
              </p>
            </div>
            <div>
              <div className="text-gray-400 text-sm font-semibold mb-3 uppercase tracking-wider">Markets</div>
              <div className="space-y-1 text-sm text-gray-500">
                {["Iraq", "Syria", "Lebanon", "Yemen", "Gaza / Palestine", "Libya"].map((m) => (
                  <div key={m}>{m}</div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-gray-400 text-sm font-semibold mb-3 uppercase tracking-wider">Contact</div>
              <div className="space-y-2 text-sm text-gray-500">
                <div>IPXCOM Technology Group</div>
                <div>Houston, Texas USA</div>
                <a href="tel:+17133575600" className="text-[#c8a84b] hover:underline block">+1 713-357-5600</a>
                <a href="mailto:middleeast@ipxcom.com" className="text-[#c8a84b] hover:underline block">middleeast@ipxcom.com</a>
              </div>
            </div>
          </div>
          <div className="border-t border-[#c8a84b]/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-600 text-xs">
              © 2026 IPXCOM Technology Group. All rights reserved. IPX Middle East Division.
            </div>
            <Link href="/">
              <span className="text-gray-600 text-xs hover:text-[#c8a84b] cursor-pointer transition-colors">
                ← Back to IPXCOM Main Site
              </span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
