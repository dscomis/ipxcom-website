/**
 * IPXAFRICA — Homepage
 * Brand: Deep forest green + gold + warm white on near-black
 * Tagline: "Connecting Africa. Powering Progress."
 */
import { Link } from 'wouter';
import { ArrowRight, Phone, Shield, Zap, Globe2, Radio, CheckCircle2, ChevronRight, MessageCircle, Wifi, Network, Satellite, Building, Camera, Truck, Globe } from 'lucide-react';

const clientHistory = [
  {
    flag: '🇳🇬', country: 'Nigeria — Akwa Ibom', client: 'DynCorp International', year: '2003–2010',
    title: 'Uyo Security Sites & Airport Wireless Backhaul',
    desc: 'VSAT installation and wireless backhaul linking DynCorp defense contractor security sites in Uyo to the airport. Phase II expansion delivered for one of the world\'s largest defense services companies.',
    tags: ['Defense', 'VSAT', 'Wireless Backhaul'], icon: Shield, color: '#00d9ff', caseStudyHref: '/africa/case-studies/dyncorp',
  },
  {
    flag: '🇬🇦', country: 'Gabon — Upstream Operations', client: 'Marathon Oil', year: '2005–2015',
    title: 'Gabon Upstream — VSAT & Field Communications',
    desc: 'VSAT and communications infrastructure supporting Marathon Oil\'s Gabon upstream operations. Satellite connectivity for field data networks, offshore platforms, and operations center communications.',
    tags: ['Oil & Gas', 'VSAT', 'Upstream', 'Gabon'], icon: Wifi, color: '#f59e0b',
  },
  {
    flag: '🇬🇶', country: 'Equatorial Guinea — Malabo', client: 'K5 Oil Centre', year: '2009–ongoing',
    title: 'VSAT + VoIP Telephone Service Agreement',
    desc: 'Full VSAT connectivity and IPX Telephone Service Agreement for the K5 Oil Centre on Bioko Island. DID lines, VoIP long distance, and managed satellite communications.',
    tags: ['Oil & Gas', 'VSAT', 'VoIP'], icon: Wifi, color: '#00ff87',
  },
  {
    flag: '🇬🇶', country: 'Equatorial Guinea — Malabo', client: 'Kuehne & Nagel (K&N)', year: '2006',
    title: 'VSAT + AltiGen IP PBX Office Network',
    desc: 'Turnkey VSAT (2.4M Prodelin dish, Comtech modem), AltiGen IP 710 phones, Cisco 1841 router, SonicWall firewall, and VoIP from Malabo to Houston for the global logistics leader.',
    tags: ['Logistics', 'VSAT', 'AltiGen', 'VoIP'], icon: Network, color: '#00d9ff',
  },
  {
    flag: '🇨🇩', country: 'Congo (DRC)', client: 'Trafigura', year: '2010–2015',
    title: 'VSAT & VOIP — Commodity Trading Operations',
    desc: 'VSAT and VOIP network design and supply for Trafigura\'s oil and commodity trading operations across Singapore, London, Congo and Nigeria. Mission-critical connectivity for commodity traders linking to all aspects of Trafigura databases and pricing software.',
    tags: ['Commodity Trading', 'VOIP', 'VSAT'], icon: Globe, color: '#f59e0b', caseStudyHref: '/africa/case-studies/trafigura',
  },
  {
    flag: '🌍', country: 'Togo + 8 UEMOA Nations', client: 'BOAD — West African Development Bank', year: '2013',
    title: 'Linkway S2 VSAT Hub — 8-Nation Network',
    desc: 'Viasat Linkway S2 VSAT hub in Lomé, Togo with 8 remote terminals across Benin, Burkina Faso, Côte d\'Ivoire, Guinea-Bissau, Mali, Niger, Senegal, and Togo. VoIP, video conferencing, Exchange, 24x7 NOC.',
    tags: ['Development Bank', 'VSAT', '8 Nations', 'Video Conference'], icon: Satellite, color: '#00d9ff', caseStudyHref: '/africa/case-studies/boad',
  },
  {
    flag: '🇸🇴', country: 'Somaliland — Berbera', client: 'Port of Berbera / SomTel / SomCable', year: '2015–ongoing',
    title: 'Virtual Teleport, Data Center & VTS',
    desc: 'IPX built and operates the Berbera Teleport and Data Center — VSAT hub, GSM backhaul, IPTV, DTH broadcasting, and VNO services for SomTel and SomCable. Vessel Traffic System for the Horn of Africa.',
    tags: ['Maritime', 'VTS', 'Teleport', 'Data Center'], icon: Radio, color: '#00ff87',
  },
  {
    flag: '🇬🇦', country: 'Gabon — Offshore & Onshore', client: 'Gabon Oil Industry', year: '2003–2012',
    title: 'Offshore Platform Fiber & VSAT — Founding Deployment',
    desc: 'IPXAFRICA\'s founding Africa deployment in 2003. IPX AFRICA covered over 80% of oil and gas companies operating in Gabon. Fiber backbone and VSAT connectivity for Gabon oil and gas operators. Offshore platform communications and onshore field networks.',
    tags: ['Oil & Gas', 'VSAT', 'Fiber', 'Offshore', '80% Gabon Market'], icon: Building, color: '#f59e0b',
  },
  {
    flag: '🌍', country: 'Sub-Saharan Africa', client: 'SpaceX / Starlink Integration', year: '2020–present',
    title: 'Low-Earth Orbit Satellite Integration',
    desc: 'Integration of SpaceX Starlink LEO satellite connectivity with existing VSAT and fiber infrastructure. Hybrid multi-orbit solutions providing redundancy and high-speed broadband for remote locations.',
    tags: ['Starlink', 'LEO', 'Multi-Orbit', 'SpaceX'], icon: Satellite, color: '#00d9ff',
  },
  {
    flag: '🇲🇼', country: 'Malawi — National', client: 'Malawi Telecommunications Limited', year: '2015',
    title: 'National Fiber Optic Backbone SPV',
    desc: 'Designed and structured a Special Purpose Vehicle (SPV) for Malawi\'s national fiber optic cable backbone. Full investor prospectus, network architecture, and revenue model.',
    tags: ['Fiber', 'National Backbone', 'Infrastructure', 'SPV'], icon: Network, color: '#00ff87',
  },
  {
    flag: '🌍', country: 'Africa-Wide', client: 'United Nations — Fleet & Asset Tracking', year: '2010–2020',
    title: 'UN GPS & Fleet Management Solutions',
    desc: 'Iridium + GSM satellite GPS tracking, command and control, and fleet management for UN operations across Africa. Disaster recovery communications and emergency response systems.',
    tags: ['UN', 'GPS', 'Fleet Tracking', 'Iridium'], icon: Truck, color: '#f59e0b',
  },
  {
    flag: '🇬🇶', country: 'Equatorial Guinea — Malabo', client: 'Malabo Security Infrastructure', year: '2010',
    title: 'Mobotix IP Surveillance Network',
    desc: 'High-resolution Mobotix IP camera surveillance system for Malabo. 3.1-megapixel cameras with internal/external recording, FTP, email alerts, SMS notifications, and remote monitoring.',
    tags: ['Security', 'Surveillance', 'IP Cameras'], icon: Camera, color: '#00d9ff',
  },
  {
    flag: '🇳🇬', country: 'Nigeria — Lagos', client: 'Sterling Africa Network', year: '2013',
    title: 'Telecommunications Network — SOW & Contract',
    desc: 'Full Statement of Work and contract for Sterling Africa Network telecommunications infrastructure. Network design, installation, and managed services for the Nigeria financial services sector.',
    tags: ['Telecom', 'Nigeria', 'Financial Services'], icon: Network, color: '#00ff87',
  },
];

const CDN = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz';

const IMGS = {
  hero:    `${CDN}/berbera-port-hero_0a664be4.png`,
  cyber:   `${CDN}/cyber-security-center_57440f61.png`,
  fiber:   `${CDN}/fiber-network-gateway_ed24b604.png`,
  marine:  `${CDN}/marine-security-operations_66246570.png`,
  modular: `${CDN}/modular-construction_72d21488.png`,
};

const markets = [
  {
    flag: '🇳🇬', country: 'Nigeria', highlight: '767 Emergency Call Center',
    desc: 'Designed, deployed, and operate the national 767 emergency dispatch platform serving Lagos — a reference deployment for modern emergency services across Africa.',
    tags: ['Emergency Services', 'VoIP', 'Contact Center'],
  },
  {
    flag: '🇸🇴', country: 'Somaliland', highlight: 'Port of Berbera VTS',
    desc: 'Vessel Traffic Management System, AIS network, and port IoT infrastructure for the Port of Berbera — connecting the Horn of Africa to global trade.',
    tags: ['Maritime', 'VTS', 'AIS'],
  },
  {
    flag: '🌍', country: 'West Africa', highlight: 'Oil & Gas Operations',
    desc: 'SCADA systems, oilfield communications, site remediation, and EPC project delivery for upstream and midstream oil and gas operations across the Gulf of Guinea.',
    tags: ['Oil & Gas', 'SCADA', 'EPC'],
  },
  {
    flag: '🌍', country: 'East Africa', highlight: 'Government & Defense',
    desc: 'Integrated coastal security, maritime domain awareness, Zero Trust cybersecurity, and rapid-build command centers for East African government and defense clients.',
    tags: ['Defense', 'Coastal Security', 'Cybersecurity'],
  },
];

const services = [
  { icon: Phone, title: 'Emergency Call Centers', desc: '767 / 911 / 999 national emergency dispatch platforms. AI-assisted triage, multi-agency routing, and 24×7 NOC operations.', color: '#f59e0b' },
  { icon: Radio, title: 'VoIP & UCaaS', desc: 'Microsoft Teams Direct Routing, AltiGen UCaaS, and SIP trunking for government, enterprise, and remote operations across Africa.', color: '#10b981' },
  { icon: Globe2, title: 'Satellite & VSAT', desc: 'Multi-orbit connectivity: Starlink, GEO VSAT, and 4G/LTE hybrid networks for remote sites, offshore platforms, and conflict-adjacent zones.', color: '#3b82f6' },
  { icon: Shield, title: 'Cybersecurity', desc: 'Zero Trust architecture for African government and critical infrastructure. IEC 62443, NIST CSF, and CMMC 2.0 compliance frameworks.', color: '#ef4444' },
  { icon: Zap, title: 'Rapid Build Facilities', desc: 'SIP construction: command centers, NOC facilities, and field operations bases deployed in 5–21 days vs. 4–12 months conventional construction.', color: '#8b5cf6' },
  { icon: Globe2, title: 'SCADA & IoT', desc: 'Industrial control systems, field sensor networks, and digital twin platforms for oil & gas, mining, utilities, and smart city infrastructure.', color: '#f59e0b' },
];

const stats = [
  { value: '767', label: 'Lagos Emergency Center', sub: 'Nigeria Reference Deployment' },
  { value: '40+', label: 'Countries Served', sub: 'Global Delivery Capability' },
  { value: '25yr', label: 'Zero Breaches', sub: 'Security Track Record' },
  { value: '24/7', label: 'NOC Operations', sub: 'US + India Engineering Team' },
];

export default function AfricaHome() {
  return (
    <div className="min-h-screen bg-[#0a0f0a] text-white">

      {/* ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMGS.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f0a]/95 via-[#0a0f0a]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0a] via-transparent to-transparent" />

        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage:'linear-gradient(#f59e0b 1px, transparent 1px), linear-gradient(90deg, #f59e0b 1px, transparent 1px)',backgroundSize:'80px 80px'}} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <div className="max-w-3xl">
            {/* Brand badge */}
            <div className="inline-flex items-center gap-2 border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-4 py-2 mb-8">
              <div className="w-2 h-2 bg-[#f59e0b] rounded-full animate-pulse" />
              <span className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase">IPXAFRICA — Operational Infrastructure</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[0.95] mb-6">
              Connecting<br />
              <span className="text-[#f59e0b]">Africa.</span><br />
              Powering<br />
              Progress.
            </h1>

            <p className="text-gray-300 text-xl leading-relaxed mb-8 max-w-xl">
              From the 767 Emergency Call Center in Lagos to the Port of Berbera — IPXAFRICA delivers mission-critical communications, security, and infrastructure across the continent.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/africa/qualify">
                <button className="flex items-center gap-2 bg-[#f59e0b] text-[#0a0f0a] px-8 py-4 font-black text-sm hover:bg-white transition-colors">
                  <MessageCircle className="w-5 h-5" /> START YOUR PROJECT
                </button>
              </Link>
              <Link href="/africa/case-studies">
                <button className="flex items-center gap-2 border border-[#f59e0b]/40 text-[#f59e0b] px-8 py-4 font-bold text-sm hover:border-[#f59e0b] hover:bg-[#f59e0b]/5 transition-colors">
                  VIEW DEPLOYMENTS <ChevronRight className="w-4 h-4" />
                </button>
              </Link>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map(s => (
                <div key={s.label} className="border-l-2 border-[#f59e0b] pl-4">
                  <div className="text-2xl font-black text-[#f59e0b] font-mono">{s.value}</div>
                  <div className="text-white text-xs font-bold">{s.label}</div>
                  <div className="text-gray-600 text-xs">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-gradient-to-b from-[#f59e0b] to-transparent" />
          <span className="text-[#f59e0b] text-xs font-mono tracking-widest">SCROLL</span>
        </div>
      </section>

      {/* ── */}
      <section className="py-20 bg-gradient-to-b from-[#0a0f0a] to-[#0d150d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#f59e0b]/10 border border-[#f59e0b]/30 px-3 py-1.5 mb-6">
                <span className="text-[#f59e0b] text-xs font-mono tracking-widest">REFERENCE DEPLOYMENT</span>
              </div>
              <div className="text-6xl font-black text-[#f59e0b] font-mono mb-2">767</div>
              <h2 className="text-4xl font-black text-white mb-4 leading-tight">
                Lagos Emergency<br />Call Center
              </h2>
              <div className="h-px w-16 bg-[#f59e0b] mb-6" />
              <p className="text-gray-300 leading-relaxed mb-6">
                IPXAFRICA designed, supplied, and deployed the <strong className="text-white">767 national emergency dispatch platform</strong> for Lagos, Nigeria — one of Africa&apos;s largest metropolitan emergency services operations. The system handles multi-agency dispatch, AI-assisted triage, and real-time call routing for police, fire, and medical services.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Multi-agency dispatch: police, fire, medical, traffic',
                  'AI-assisted call triage and priority routing',
                  'Microsoft Teams integration for supervisor monitoring',
                  'Redundant VoIP infrastructure with 99.99% uptime SLA',
                  'Real-time GIS mapping of incident locations',
                  '24×7 NOC monitoring from IPXAFRICA operations center',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#f59e0b] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/africa/case-studies">
                <button className="flex items-center gap-2 text-[#f59e0b] font-bold text-sm hover:text-white transition-colors">
                  Read Full Case Study <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-px bg-gradient-to-br from-[#f59e0b]/20 to-transparent" />
              <img src={IMGS.cyber} alt="767 Lagos Emergency Call Center" className="w-full object-cover" style={{height:'480px'}} />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a0f0a]/80 to-transparent p-6">
                <div className="text-[#f59e0b] text-xs font-mono tracking-widest mb-1">🇳🇬 LAGOS, NIGERIA</div>
                <div className="text-white font-bold">767 National Emergency Services Platform</div>
                <div className="text-gray-400 text-sm">Operational 24×7 · Multi-Agency Dispatch · AI-Assisted Triage</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── */}
      <section className="py-20 bg-[#0d150d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-3">WHERE WE OPERATE</div>
            <h2 className="text-4xl font-black text-white">Africa Deployments</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {markets.map(m => (
              <div key={m.country} className="bg-[#111a11] border border-[#f59e0b]/10 hover:border-[#f59e0b]/30 transition-colors p-8">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl">{m.flag}</span>
                  <div>
                    <div className="text-gray-500 text-xs font-mono tracking-widest uppercase">{m.country}</div>
                    <h3 className="text-white font-black text-xl">{m.highlight}</h3>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{m.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {m.tags.map(t => (
                    <span key={t} className="text-xs font-mono bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20 px-2 py-0.5">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── */}
      <section className="py-24 bg-[#0a0f0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-14">
            <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-3">23 YEARS — VERIFIED DEPLOYMENTS</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">Africa Client History</h2>
            <p className="text-gray-400 max-w-2xl">Every project below is sourced from actual contracts, proposals, and project documents. This is a verified operational record spanning 2003 to present.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {clientHistory.map(c => {
              const Icon = c.icon;
              return (
                <div key={c.client} className="bg-[#111a11] border border-[#f59e0b]/10 hover:border-[#f59e0b]/30 transition-all p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center border flex-shrink-0" style={{background:`${c.color}10`, borderColor:`${c.color}30`}}>
                      <Icon className="w-5 h-5" style={{color: c.color}} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{c.flag}</span>
                        <span className="text-xs font-mono border px-1.5 py-0.5" style={{color: c.color, borderColor:`${c.color}30`}}>{c.year}</span>
                      </div>
                      <div className="text-gray-500 text-xs font-mono truncate">{c.country}</div>
                    </div>
                  </div>
                  <div className="text-[#f59e0b]/70 text-xs font-mono mb-1">{c.client}</div>
                  <h4 className="text-white font-bold text-sm mb-2 leading-snug">{c.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed mb-3">{c.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {c.tags.map(t => (
                      <span key={t} className="text-xs font-mono bg-[#f59e0b]/5 text-[#f59e0b]/60 border border-[#f59e0b]/15 px-1.5 py-0.5">{t}</span>
                    ))}
                  </div>
                  {(c as any).caseStudyHref && (
                    <Link href={(c as any).caseStudyHref}>
                      <span className="flex items-center gap-1.5 text-xs font-mono text-[#00d9ff] hover:text-white transition-colors cursor-pointer mt-1">
                        <ChevronRight className="w-3 h-3" /> VIEW FULL CASE STUDY
                      </span>
                    </Link>
                  )}
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ── */}
      <section className="py-20 bg-[#0a0f0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-3">CAPABILITIES</div>
            <h2 className="text-4xl font-black text-white">What We Deliver</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map(svc => {
              const Icon = svc.icon;
              return (
                <div key={svc.title} className="bg-[#111a11] border border-[#f59e0b]/10 hover:border-[#f59e0b]/30 transition-colors p-7">
                  <div className="w-10 h-10 flex items-center justify-center mb-5" style={{backgroundColor:`${svc.color}15`}}>
                    <Icon className="w-5 h-5" style={{color: svc.color}} />
                  </div>
                  <h3 className="text-white font-black mb-3">{svc.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{svc.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INFRASTRUCTURE GALLERY */}
      <section className="py-20 bg-[#0d150d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-3">INFRASTRUCTURE</div>
            <h2 className="text-4xl font-black text-white">Built for Africa&apos;s Conditions</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative group overflow-hidden">
              <img src={IMGS.marine} alt="Maritime Security Operations" className="w-full object-cover group-hover:scale-105 transition-transform duration-500" style={{height:'280px'}} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <div className="text-[#f59e0b] text-xs font-mono">MARITIME SECURITY</div>
                <div className="text-white text-sm font-bold">Coastal Surveillance & MDA</div>
              </div>
            </div>
            <div className="relative group overflow-hidden">
              <img src={IMGS.fiber} alt="Fiber Network Gateway" className="w-full object-cover group-hover:scale-105 transition-transform duration-500" style={{height:'280px'}} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <div className="text-[#f59e0b] text-xs font-mono">CONNECTIVITY</div>
                <div className="text-white text-sm font-bold">Fiber, VSAT & 4G/LTE Networks</div>
              </div>
            </div>
            <div className="relative group overflow-hidden">
              <img src={IMGS.modular} alt="Modular Construction" className="w-full object-cover group-hover:scale-105 transition-transform duration-500" style={{height:'280px'}} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <div className="text-[#f59e0b] text-xs font-mono">RAPID BUILD</div>
                <div className="text-white text-sm font-bold">5–21 Day Facility Deployment</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOMALILAND DATA CENTER FEATURE ── */}
      <section className="py-20 bg-[#060e0a] border-t border-[#00d9ff]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — text */}
            <div>
              <div className="inline-flex items-center gap-2 border border-[#00d9ff]/30 bg-[#00d9ff]/08 px-3 py-1.5 mb-6">
                <div className="w-2 h-2 bg-[#00d9ff] rounded-full" style={{animation:'pulse 2s infinite'}} />
                <span className="text-[#00d9ff] text-xs font-mono tracking-[0.25em] uppercase">NEW — BERBERA · SOMALILAND</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                Somaliland<br />
                <span style={{color:'#00d9ff'}}>Data Center.</span>
              </h2>
              <div className="h-px w-16 mb-6" style={{background:'#00d9ff'}} />
              <p className="text-gray-300 leading-relaxed mb-4">
                The Horn of Africa&apos;s most strategically positioned data center — carrier-neutral colocation at the intersection of three submarine cables (DARE1, PEACE, G2A), a DP World port, and the digital gateway to 130 million Ethiopians.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                IPXCOM has operated in Berbera since 2015. We built the teleport, the VTS, and the GSM backhaul. Now we&apos;re opening the data center to the market.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  {v:'36 Tbps', l:'Cable Capacity'},
                  {v:'3', l:'Submarine Cables'},
                  {v:'2015', l:'IPXCOM in Berbera'},
                ].map(({v,l}) => (
                  <div key={l} className="border-l-2 pl-3" style={{borderColor:'#00d9ff'}}>
                    <div className="text-xl font-black font-mono" style={{color:'#00d9ff'}}>{v}</div>
                    <div className="text-gray-400 text-xs">{l}</div>
                  </div>
                ))}
              </div>
              <Link href="/africa/somaliland-data-center">
                <button className="flex items-center gap-2 px-8 py-4 font-black text-sm transition-colors" style={{background:'#00d9ff', color:'#060e0a'}}>
                  Explore the Project <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
            {/* Right — video preview */}
            <div className="relative overflow-hidden" style={{height:'420px'}}>
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={`${CDN}/pasted_file_TDWJFX_SmartDataCenter_348ebb83.mp4`} type="video/mp4" />
              </video>
              <div className="absolute inset-0" style={{background:'linear-gradient(to right, rgba(6,14,10,0.3) 0%, transparent 100%)'}} />
              <div className="absolute bottom-0 left-0 right-0 p-4" style={{background:'rgba(0,0,0,0.65)'}}>
                <div className="text-xs font-mono" style={{color:'#00d9ff', letterSpacing:'0.2em'}}>🇸🇴 BERBERA, SOMALILAND</div>
                <div className="text-white text-sm font-bold">Smart Data Center — Horn of Africa Hub</div>
                <div className="text-gray-400 text-xs">DARE1 · PEACE · G2A · DP World Port · Tier III CLS</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── */}
      <section className="py-20 bg-[#0a0f0a] border-t border-[#f59e0b]/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-[#f59e0b]/10 border border-[#f59e0b]/30 flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="w-8 h-8 text-[#f59e0b]" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4">
            Tell Us About Your Project
          </h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
            Our AI assistant will understand your requirements, qualify your project, and connect you directly with the right IPXAFRICA specialist — typically within 2 hours for high-priority projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/africa/qualify">
              <button className="flex items-center gap-2 bg-[#f59e0b] text-[#0a0f0a] px-10 py-4 font-black text-sm hover:bg-white transition-colors">
                <MessageCircle className="w-5 h-5" /> START QUALIFICATION
              </button>
            </Link>
            <a href="tel:+17133575600">
              <button className="flex items-center gap-2 border border-[#f59e0b]/40 text-[#f59e0b] px-10 py-4 font-bold text-sm hover:border-[#f59e0b] hover:bg-[#f59e0b]/5 transition-colors">
                <Phone className="w-4 h-4" /> +1 (713) 357-5600
              </button>
            </a>
          </div>
          <p className="text-gray-600 text-xs font-mono">
            IPXAFRICA · A Division of IPXCOM · Houston, TX USA · engineering@ipxcom.com
          </p>
        </div>
      </section>
    </div>
  );
}
