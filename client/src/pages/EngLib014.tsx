import { useEffect } from 'react';
/**
 * ENG-LIB-2026-014: Oil & Gas Operations — Kuwait, Middle East & Global EPC
 * Full detail page with all 6 engineering graphics from the document
 */
import { Link } from 'wouter';
import { Download, ArrowLeft, FileText, CheckCircle2, ExternalLink, ChevronRight } from 'lucide-react';

const ZIP_URL = 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/CjAQuPdgUUvdPsyN.zip';

// CDN URLs for the 6 engineering graphics extracted from the document
const IMGS = {
  fig1: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image1_3a9fa2d2.png',
  fig2: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image2_bd209a61.png',
  fig3: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image3_f6d79cee.png',
  fig4: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image4_c1226a5a.png',
  fig5: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image5_39071fd0.png',
  fig6: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image6_e215f2b1.png',
};

const sections = [
  {
    num: '1',
    title: 'Executive Summary',
    content: `IPXCOM delivers comprehensive oil and gas infrastructure services from Kuwait and the broader Middle East to global operations — combining Engineering, Procurement, and Construction (EPC) capabilities with advanced SCADA systems, oilfield communications, Microsoft Teams Direct Routing, site remediation, and vendor management. IPXCOM's one-stop-shop model eliminates the complexity of managing multiple specialist contractors, providing a single point of accountability from concept through continuous operations.`,
    highlights: [
      'Full-lifecycle EPC: concept through commissioning and 24×7 operations',
      'Kuwait-based operations team with regional regulatory expertise',
      'SCADA + Teams integration: operational alarms to mobile notifications',
      '200+ qualified specialist vendors managed on client behalf',
      'Zero security breaches across 25 years of operations',
    ],
  },
  {
    num: '2',
    title: 'EPC Engineering Services',
    content: `IPXCOM provides full Engineering, Procurement, and Construction services for upstream and midstream oil and gas infrastructure — from wellhead to pipeline to processing facility. Our EPC capability spans onshore and offshore environments, with particular strength in brownfield modernization and remote/off-grid deployments where conventional contractors lack experience.`,
    highlights: [
      'Front-end engineering design (FEED) and HAZOP studies',
      'P&IDs, process flow diagrams, and 3D plant modeling',
      'International procurement with 200+ qualified vendors',
      'Construction management: civil, mechanical, electrical, instrumentation',
      'Pre-commissioning, commissioning, and performance acceptance testing',
      'O&M contracts and 24×7 NOC support post-handover',
    ],
    figure: { src: IMGS.fig3, caption: 'Figure 3: IPXCOM EPC Project Delivery Framework — 6-phase process from Concept & Feasibility through Handover & Support, covering Onshore & Offshore, Remote & Off-Grid, and International Procurement environments.' },
  },
  {
    num: '3',
    title: 'SCADA & Industrial Communications',
    content: `IPXCOM's SCADA platform provides real-time supervisory control and data acquisition for oil and gas operations — connecting wellheads, pipelines, compressor stations, and processing facilities into a unified operational picture. Our SCADA systems are designed for harsh environments, with redundant communications paths and cybersecurity controls that meet IEC 62443 and NIST SP 800-82 requirements.`,
    highlights: [
      'Multi-vendor SCADA integration: Ignition, Wonderware, OSIsoft PI',
      'RTU/PLC connectivity: Modbus, DNP3, IEC 61850, OPC-UA',
      'Redundant communications: fiber, microwave, VSAT, 4G/LTE',
      'SCADA alarm management with Teams and mobile notification integration',
      'Cybersecurity: IEC 62443 Zone & Conduit model, Zero Trust OT/IT',
      'Digital twin and AI analytics integration',
    ],
    figure: { src: IMGS.fig2, caption: 'Figure 2: IPXCOM Oilfield Communications Stack — 5-layer architecture from Physical Infrastructure (wellheads, pipelines) through Field Devices, Communications Network (VSAT, 4G/LTE, fiber), Cloud & Edge Computing (AWS IoT, AI Analytics, Digital Twin) to Enterprise Applications (Microsoft Teams, SCADA HMI, ERP, GIS).' },
  },
  {
    num: '4',
    title: 'Microsoft Teams Direct Routing',
    content: `Microsoft Teams Direct Routing enables oil and gas operators to use Teams as their primary voice communications platform — connecting field personnel, operations centers, and corporate offices into a single unified communications environment. IPXCOM deploys Direct Routing with certified Session Border Controllers (SBCs) that provide HD voice quality, E-911 compliance, and SCADA alarm integration.`,
    highlights: [
      'Certified SBC deployment: AudioCodes, Ribbon, Oracle',
      'HD voice quality with E-911 compliance for remote sites',
      'SCADA alarm routing to Teams channels and on-call groups',
      'AltiGen UCaaS integration (25-year certified master dealer)',
      'Satellite-optimized voice: Starlink, VSAT, 4G/LTE fallback',
      'Microsoft 365 GCC High for government and defense clients',
    ],
    figure: { src: IMGS.fig4, caption: 'Figure 4: Teams Direct Routing Architecture for Oilfield Operations — SBC connecting Teams Phone System to PSTN and SCADA alarm systems, with remote worker support, E-911 compliance, and satellite link optimization for remote sites.' },
  },
  {
    num: '5',
    title: 'SCADA & Teams Integration',
    content: `IPXCOM's SCADA and Teams integration platform connects operational technology alarm management with Microsoft Teams notifications — ensuring that critical alarms reach the right personnel immediately, regardless of their location. SCADA alarms are routed to Teams channels, individual users, or on-call groups based on alarm priority, asset type, and time of day.`,
    highlights: [
      'Real-time alarm routing from SCADA historian to Teams channels',
      'Priority-based escalation: P1 alarms to on-call engineer within 60 seconds',
      'Asset-based routing: wellhead alarms to field team, pipeline to control room',
      'Two-way acknowledgment: Teams message confirms alarm receipt in SCADA',
      'Shift handover automation: daily summary reports to Teams channels',
      'Integration with Ignition, Wonderware, OSIsoft PI, and custom SCADA platforms',
    ],
    figure: { src: IMGS.fig5, caption: 'Figure 5: SCADA & Teams Integration Architecture — alarm routing from SCADA historian through integration middleware to Teams channels and mobile notifications, with two-way acknowledgment and shift handover automation.' },
  },
  {
    num: '6',
    title: 'Site Remediation & Environmental Services',
    content: `IPXCOM provides site remediation and environmental services for oil and gas operations — from emergency spill response through long-term contaminated land remediation. Our remediation platform is fully integrated with our oilfield operations services, enabling operators to address environmental liabilities while maintaining production. Detailed remediation methodology is documented in ENG-LIB-2026-003 (Advanced Bioremediation) and ENG-LIB-2026-004 (Integrated Oil Field Rehabilitation).`,
    highlights: [
      'Emergency spill response: 24-hour mobilization globally',
      'Soil and groundwater assessment: Phase I, II, III ESA',
      'In-situ bioremediation: nano-biosurfactants, nZVI, microbial consortia',
      'Ex-situ treatment: soil washing, thermal desorption, stabilization',
      'Regulatory closure: Kuwait EPL No. 42/2014, ISO 14001, IFC PS3',
      'Long-term monitoring: IoT sensor networks with cloud data management',
    ],
    figure: { src: IMGS.fig6, caption: 'Figure 6: Site Remediation Process — integrated approach from Source Control and Emergency Response through Assessment, Active Remediation (bioremediation, chemical oxidation, soil washing), Long-Term Monitoring, and Regulatory Closure.' },
  },
  {
    num: '7',
    title: 'Kuwait & Middle East Operations',
    content: `Kuwait represents one of IPXCOM's core operating regions — a market characterized by large-scale oil and gas infrastructure, significant brownfield modernization requirements, and a regulatory environment that rewards technically capable, locally-present contractors. IPXCOM's Kuwait operations team provides the local presence, regulatory knowledge, and contractor relationships required to deliver complex projects efficiently.`,
    highlights: [
      'Kuwait Oil Company (KOC) and Kuwait National Petroleum Company (KNPC) experience',
      'Local content compliance: Kuwait Offset Program and Kuwaitization requirements',
      'Regional operations: Kuwait, UAE, Saudi Arabia, Oman, Iraq',
      'Regulatory expertise: MEW, EPA Kuwait, Kuwait Environmental Protection Law',
      'Established contractor relationships across all oil and gas disciplines',
      'Arabic-language project management and stakeholder engagement capability',
    ],
  },
];

const kpis = [
  { value: '20+', label: 'Years Experience', sub: 'Oil & Gas Sector' },
  { value: '70%', label: 'Repeat Clients', sub: 'Long-Term Partnerships' },
  { value: '250+', label: 'Sites Deployed', sub: 'Global Portfolio' },
  { value: '40+', label: 'Countries', sub: 'International Presence' },
  { value: '0', label: 'Security Breaches', sub: 'Zero in 25 Years' },
  { value: '200+', label: 'Vendors Managed', sub: 'Qualified Specialists' },
];

const standards = [
  'API Standard 570: Piping Inspection Code',
  'API Standard 653: Tank Inspection & Reconstruction',
  'IEC 62443: Industrial Automation & Control Systems Security',
  'NIST SP 800-82 Rev. 3: Guide to OT Security',
  'Microsoft Teams Direct Routing Documentation',
  'ISO 14001:2015: Environmental Management Systems',
  'ISO 45001:2018: Occupational Health & Safety',
  'Kuwait Environmental Protection Law No. 42/2014',
  'IFC Performance Standard 3: Resource Efficiency',
  'PMBOK Guide 7th Edition — PMI',
  'NIST Cybersecurity Framework v2.0',
  'LoRaWAN Specification v1.0.4',
];

export default function EngLib014() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-[#060e1a] pt-24">

      {/* ── BREADCRUMB ─────────────────────────────────────────────────── */}
      <div className="border-b border-[#00d9ff]/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2 text-sm">
          <Link href="/engineering-library">
            <button className="flex items-center gap-1.5 text-[#00d9ff] hover:text-white transition-colors font-medium">
              <ArrowLeft className="w-4 h-4" /> Engineering Library
            </button>
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-600" />
          <span className="text-gray-500 font-mono text-xs">ENG-LIB-2026-014</span>
        </div>
      </div>

      {/* ── HERO / COVER ───────────────────────────────────────────────── */}
      <section className="relative py-16 border-b border-[#00d9ff]/10 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{backgroundImage:'linear-gradient(#00d9ff 1px, transparent 1px), linear-gradient(90deg, #00d9ff 1px, transparent 1px)',backgroundSize:'60px 60px'}} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-3 gap-10 items-start">

            {/* Left: metadata */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#00d9ff]/10 border border-[#00d9ff]/30 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#00d9ff]" />
                </div>
                <div>
                  <div className="text-[#00d9ff] text-xs font-mono tracking-[0.25em]">ENG-LIB-2026-014</div>
                  <div className="text-gray-600 text-xs">February 2026 · Version 2.0 · IPXCOM Engineering Library</div>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-3">
                Oil & Gas Operations:<br />
                <span className="text-[#00d9ff]">Kuwait, Middle East</span><br />
                & Global EPC
              </h1>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed max-w-2xl">
                Comprehensive oil and gas infrastructure services — EPC engineering, SCADA systems, Microsoft Teams Direct Routing, site remediation, and vendor management — from Kuwait to global operations.
              </p>

              {/* Metadata table */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
                {[
                  { label: 'Document Reference', value: 'ENG-LIB-2026-014' },
                  { label: 'Version', value: '2.0 — February 2026' },
                  { label: 'Classification', value: 'Client Distribution' },
                  { label: 'Primary Focus', value: 'Kuwait & Middle East' },
                  { label: 'Standards', value: 'API, IEC 62443, NIST' },
                  { label: 'Graphics', value: '6 Engineering Figures' },
                ].map(item => (
                  <div key={item.label} className="bg-[#0a1628] border border-[#00d9ff]/10 p-3">
                    <div className="text-gray-600 text-xs mb-0.5">{item.label}</div>
                    <div className="text-white text-sm font-medium">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a href={ZIP_URL} target="_blank" rel="noopener noreferrer">
                  <button className="flex items-center gap-2 bg-[#00d9ff] text-[#060e1a] px-6 py-3 font-bold text-sm hover:bg-white transition-colors">
                    <Download className="w-4 h-4" /> Download Complete Library (1.1 GB)
                  </button>
                </a>
                <Link href="/contact">
                  <button className="flex items-center gap-2 border border-[#00d9ff]/40 text-[#00d9ff] px-6 py-3 font-bold text-sm hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 transition-colors">
                    Request Technical Briefing <ChevronRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Right: KPI grid */}
            <div className="grid grid-cols-2 gap-3">
              {kpis.map(kpi => (
                <div key={kpi.label} className="bg-[#0d1f35] border border-[#00d9ff]/15 p-4 text-center">
                  <div className="text-2xl font-black text-[#00d9ff] font-mono">{kpi.value}</div>
                  <div className="text-white text-xs font-bold mt-0.5">{kpi.label}</div>
                  <div className="text-gray-600 text-xs">{kpi.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FIGURE 1: Global Operations Map ────────────────────────────── */}
      <section className="py-12 border-b border-[#00d9ff]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-3">FIGURE 1</div>
          <h2 className="text-2xl font-black text-white mb-6">IPXCOM Oil & Gas Global Operations</h2>
          <div className="bg-[#0a1628] border border-[#00d9ff]/15 p-2">
            <img
              src={IMGS.fig1}
              alt="IPXCOM Oil & Gas Global Operations Map"
              className="w-full object-contain"
              style={{ maxHeight: '520px' }}
            />
          </div>
          <p className="text-gray-500 text-sm italic mt-3 text-center">
            Figure 1: IPXCOM Oil & Gas Global Operations — Core Capability Pillars (EPC Engineering, SCADA & Communications, Site Remediation, Vendor Management) with Middle East deployment map showing Kuwait, UAE, Saudi Arabia, Oman, and Iraq operations. Key Performance Indicators: 20+ years experience, 70% repeat clients, 250+ sites deployed, 40+ countries, 0 security breaches.
          </p>
        </div>
      </section>

      {/* ── SECTIONS ───────────────────────────────────────────────────── */}
      {sections.map((sec, idx) => (
        <section key={sec.num} className={`py-14 border-b border-[#00d9ff]/10 ${idx % 2 === 1 ? 'bg-[#040b14]' : ''}`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-5 gap-10">
              {/* Section header */}
              <div className="lg:col-span-2">
                <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-2">SECTION {sec.num}</div>
                <h2 className="text-2xl font-black text-white mb-4 leading-tight">{sec.title}</h2>
                <div className="h-px w-12 bg-[#00d9ff] mb-5" />
                {sec.highlights && (
                  <ul className="space-y-2.5">
                    {sec.highlights.map(h => (
                      <li key={h} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#00d9ff] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm leading-snug">{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Content + figure */}
              <div className="lg:col-span-3">
                <p className="text-gray-300 leading-relaxed mb-6">{sec.content}</p>
                {sec.figure && (
                  <div className="bg-[#0a1628] border border-[#00d9ff]/15 p-2">
                    <img
                      src={sec.figure.src}
                      alt={sec.figure.caption}
                      className="w-full object-contain"
                      style={{ maxHeight: '420px' }}
                    />
                    <p className="text-gray-600 text-xs italic mt-2 px-2 pb-1 text-center">{sec.figure.caption}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── VENDOR MANAGEMENT ──────────────────────────────────────────── */}
      <section className="py-14 border-b border-[#00d9ff]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2">
              <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-2">SECTION 8</div>
              <h2 className="text-2xl font-black text-white mb-4 leading-tight">Vendor Management & Supply Chain</h2>
              <div className="h-px w-12 bg-[#00d9ff] mb-5" />
              <ul className="space-y-2.5">
                {[
                  '200+ qualified specialist vendors across all disciplines',
                  'Vendor pre-qualification, tender management, and QA/QC',
                  'International logistics: air freight, sea freight, customs clearance',
                  'Local content compliance: Kuwait Offset Program',
                  'Expediting and inspection services for critical equipment',
                  'Vendor performance monitoring and KPI reporting',
                ].map(h => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00d9ff] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm leading-snug">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <p className="text-gray-300 leading-relaxed mb-6">
                IPXCOM's vendor management capability is a key differentiator for oil and gas clients operating in complex, multi-vendor environments. We maintain a qualified vendor database of 200+ specialist companies across all oil and gas disciplines — from drilling contractors and pipeline specialists through technology vendors and environmental consultants — enabling rapid mobilization of the right expertise for any project requirement.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Our supply chain management platform provides end-to-end visibility from purchase order through delivery and installation — with real-time tracking, expediting alerts, and quality inspection integration. For Kuwait and Middle East projects, IPXCOM manages all import/export documentation, customs clearance, and in-country logistics through established relationships with regional freight forwarders and customs brokers.
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[{v:'200+',l:'Vendors'},{v:'40+',l:'Countries'},{v:'24hr',l:'Mobilization'}].map(s => (
                  <div key={s.l} className="bg-[#0a1628] border border-[#00d9ff]/15 p-4 text-center">
                    <div className="text-2xl font-black text-[#00d9ff] font-mono">{s.v}</div>
                    <div className="text-gray-500 text-xs tracking-wider uppercase mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES SUMMARY ───────────────────────────────────────── */}
      <section className="py-14 border-b border-[#00d9ff]/10 bg-[#040b14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-3">SECTION 10</div>
          <h2 className="text-2xl font-black text-white mb-8">IPXCOM Capabilities & Differentiators</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {[
              { title: 'One-Stop-Shop', desc: 'Single point of accountability from concept through continuous 24×7 operations. No dangerous handoffs between builder and operator.' },
              { title: 'Kuwait to Global', desc: 'Local presence in Kuwait with established regulatory relationships, combined with global delivery capability across 40+ countries.' },
              { title: '25 Years. Zero Breaches.', desc: 'A quarter-century of operations in the world\'s most targeted sectors with zero confirmed security breaches. Zero Trust is operational, not aspirational.' },
              { title: 'US Leadership + India Scale', desc: 'Senior US engineers lead a 50+ person India-based engineering team, delivering 24×7 NOC operations and software development at scale.' },
              { title: 'AltiGen Master Dealer (25yr)', desc: 'IPXCOM is an AltiGen Certified Master Dealer with 25 years of partnership — the longest-standing AltiGen partner in the Americas.' },
              { title: 'Rapid Deployment', desc: 'SIP construction and pre-configured technology systems enable 5–21 day facility deployment vs. 4–12 months conventional construction.' },
            ].map(cap => (
              <div key={cap.title} className="bg-[#0a1628] border border-[#00d9ff]/10 p-6 flex gap-4">
                <div className="w-1 bg-[#00d9ff] flex-shrink-0 self-stretch" />
                <div>
                  <h3 className="text-white font-bold mb-1">{cap.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REFERENCES & STANDARDS ─────────────────────────────────────── */}
      <section className="py-14 border-b border-[#00d9ff]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-3">REFERENCES & STANDARDS</div>
          <h2 className="text-2xl font-black text-white mb-8">Applicable Standards</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {standards.map((std, i) => (
              <div key={std} className="flex items-start gap-3 bg-[#0a1628] border border-[#00d9ff]/10 p-4">
                <span className="text-[#00d9ff] font-mono text-xs flex-shrink-0 mt-0.5">[{String(i + 1).padStart(2, '0')}]</span>
                <span className="text-gray-300 text-sm">{std}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED DOCUMENTS ──────────────────────────────────────────── */}
      <section className="py-14 border-b border-[#00d9ff]/10 bg-[#040b14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-3">RELATED DOCUMENTS</div>
          <h2 className="text-2xl font-black text-white mb-8">Cross-Referenced Engineering Library Documents</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { ref: 'ENG-LIB-2026-003', title: 'Advanced Bioremediation & Environmental Engineering', rel: 'Site remediation methodology' },
              { ref: 'ENG-LIB-2026-004', title: 'Integrated Oil Field Rehabilitation', rel: 'Brownfield modernization' },
              { ref: 'ENG-LIB-2026-008', title: 'Advanced IoT: LoRa, NB-IoT, u-blox', rel: 'Field sensor networks' },
              { ref: 'ENG-LIB-2026-010', title: 'VoIP, Teams & AltiGen', rel: 'Teams Direct Routing' },
              { ref: 'ENG-LIB-2026-011', title: 'Zero Trust Cybersecurity', rel: 'OT/IT security framework' },
              { ref: 'ENG-LIB-2026-012', title: 'Multi-Orbit VSAT & Hybrid Connectivity', rel: 'Remote site communications' },
            ].map(doc => (
              <Link key={doc.ref} href="/engineering-library">
                <div className="bg-[#0a1628] border border-[#00d9ff]/10 hover:border-[#00d9ff]/30 p-5 cursor-pointer transition-colors group">
                  <div className="text-[#00d9ff] text-xs font-mono mb-1">{doc.ref}</div>
                  <div className="text-white text-sm font-bold leading-snug mb-1 group-hover:text-[#00d9ff] transition-colors">{doc.title}</div>
                  <div className="text-gray-600 text-xs italic">{doc.rel}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER / CTA ───────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#0a1628] border border-[#00d9ff]/15 p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-3">DOCUMENT FOOTER</div>
                <div className="text-gray-400 text-sm space-y-1 font-mono">
                  <div>IPXCOM Engineering Library — ENG-LIB-2026-014</div>
                  <div>February 2026 · Version 2.0</div>
                  <div className="flex items-center gap-2 mt-2">
                    <ExternalLink className="w-3 h-3 text-[#00d9ff]" />
                    <a href="mailto:engineering@ipxcom.com" className="text-[#00d9ff] hover:text-white transition-colors">engineering@ipxcom.com</a>
                  </div>
                  <div className="text-gray-600 text-xs mt-3">© 2026 IPXCOM. All rights reserved. May be reproduced for non-commercial purposes with attribution.</div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-white font-black text-xl">Ready to Discuss Your Oil & Gas Requirements?</h3>
                <p className="text-gray-400 text-sm">Our Kuwait and global engineering team is available for technical briefings, capability demonstrations, and proposal support.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/contact">
                    <button className="bg-[#00d9ff] text-[#060e1a] px-6 py-3 font-bold text-sm hover:bg-white transition-colors">SCHEDULE A BRIEFING</button>
                  </Link>
                  <a href={ZIP_URL} target="_blank" rel="noopener noreferrer">
                    <button className="border border-[#00d9ff]/40 text-[#00d9ff] px-6 py-3 font-bold text-sm hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 transition-colors flex items-center gap-2">
                      <Download className="w-4 h-4" /> DOWNLOAD LIBRARY
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
