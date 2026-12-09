/**
 * IPXAFRICA Case Study — DynCorp International, Uyo Nigeria
 */
import { Link } from 'wouter';
import { ArrowLeft, Shield, Wifi, Radio, CheckCircle2, ArrowRight, Phone, MessageCircle, MapPin, Calendar, DollarSign, Users } from 'lucide-react';

export default function DynCorpCaseStudy() {
  return (
    <div className="min-h-screen bg-[#0a0f0a] text-white">

      {/* ── BACK NAV ─────────────────────────────────────────────────────── */}
      <div className="bg-[#0d150d] border-b border-[#f59e0b]/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link href="/africa">
            <span className="flex items-center gap-2 text-[#f59e0b] text-sm font-mono hover:text-white transition-colors cursor-pointer">
              <ArrowLeft className="w-4 h-4" /> IPXAFRICA
            </span>
          </Link>
          <span className="text-gray-600">/</span>
          <span className="text-gray-400 text-sm font-mono">DynCorp International — Uyo, Nigeria</span>
        </div>
      </div>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d150d] border-b border-[#f59e0b]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🇳🇬</span>
                <div>
                  <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase">CASE STUDY — DEFENSE</div>
                  <div className="text-gray-500 text-xs font-mono">Akwa Ibom State, Nigeria · 2003–2010</div>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                DynCorp International<br />
                <span className="text-[#00d9ff]">Uyo Security Sites</span><br />
                & Airport Backhaul
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                IPXAFRICA delivered VSAT connectivity and wireless backhaul infrastructure for DynCorp International's defense contractor security operations in Akwa Ibom State, Nigeria — including a Phase II expansion linking Uyo sites to the international airport.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Defense Contractor', 'VSAT', 'Wireless Backhaul', 'Phase I & II', 'Nigeria'].map(tag => (
                  <span key={tag} className="text-xs font-mono bg-[#00d9ff]/5 text-[#00d9ff]/70 border border-[#00d9ff]/20 px-2 py-1">{tag}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: MapPin, label: 'Location', value: 'Uyo, Akwa Ibom\nNigeria' },
                { icon: Calendar, label: 'Period', value: '2003–2010\nPhase I + II' },
                { icon: DollarSign, label: 'Contract', value: 'Multi-year\nManaged Services' },
                { icon: Users, label: 'Client', value: 'DynCorp Intl\nDefense Contractor' },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="bg-[#111a11] border border-[#00d9ff]/10 p-5">
                    <Icon className="w-5 h-5 text-[#00d9ff] mb-3" />
                    <div className="text-gray-500 text-xs font-mono mb-1">{item.label}</div>
                    <div className="text-white text-sm font-bold whitespace-pre-line">{item.value}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECT SCOPE ────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0f0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">PHASE I — VSAT DEPLOYMENT</div>
              <h2 className="text-3xl font-bold text-white mb-6">Security Site Connectivity</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                DynCorp International, one of the world's largest defense and security services companies, required reliable satellite communications for its security contractor operations in Akwa Ibom State. IPXAFRICA designed and deployed a full VSAT solution providing mission-critical connectivity to multiple security sites in and around Uyo.
              </p>
              <ul className="space-y-3">
                {[
                  'VSAT dish installation and commissioning at multiple Uyo security sites',
                  'Satellite modem configuration and network integration',
                  'VoIP telephony over satellite for site-to-HQ communications',
                  'Managed service agreement with 24x7 monitoring',
                  '18-month recurring service contract with IPX',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#00d9ff] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">PHASE II — WIRELESS BACKHAUL</div>
              <h2 className="text-3xl font-bold text-white mb-6">Airport Wireless Link</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Following the success of Phase I, DynCorp authorized IPXAFRICA to design and install a high-capacity wireless backhaul link connecting the Uyo security sites to Akwa Ibom International Airport. The system used Trango Atlas 5 GHz radios with high-gain parabolic antennas for a reliable point-to-point microwave connection.
              </p>
              <div className="bg-[#111a11] border border-[#f59e0b]/10 p-6">
                <div className="text-[#f59e0b] text-xs font-mono mb-4">PHASE II EQUIPMENT — COST PROPOSAL #011807-DYN</div>
                <div className="space-y-3">
                  {[
                    { item: 'Trango Atlas 510 5 GHz Radios (Qty 2)', cost: '$2,895' },
                    { item: '36" Parabolic Dish Antenna, 31.4 dBi (Qty 2)', cost: '$2,590' },
                    { item: 'Misc Hardware — lightning arrestors, cabling', cost: '$800' },
                    { item: 'Installation & Testing', cost: '$4,000' },
                  ].map(row => (
                    <div key={row.item} className="flex justify-between items-center border-b border-[#f59e0b]/5 pb-2">
                      <span className="text-gray-400 text-xs">{row.item}</span>
                      <span className="text-white text-xs font-mono">{row.cost}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-[#f59e0b] text-xs font-bold">SUBTOTAL</span>
                    <span className="text-[#f59e0b] text-sm font-bold font-mono">$10,285</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TECHNICAL SPECS ──────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d150d] border-t border-b border-[#f59e0b]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">TECHNICAL SPECIFICATIONS</div>
          <h2 className="text-3xl font-bold text-white mb-10">Deployed Technology Stack</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Wifi, color: '#00d9ff', title: 'VSAT System',
                specs: ['Ku-band satellite connectivity', 'Comtech modem platform', '18-month managed service SLA', 'IPX NOC monitoring 24x7', 'VoIP integration over satellite'],
              },
              {
                icon: Radio, color: '#f59e0b', title: 'Wireless Backhaul',
                specs: ['Trango Atlas 510 — 5 GHz band', '36" parabolic dish, 31.4 dBi gain', 'Point-to-point microwave link', 'Uyo sites ↔ Airport connection', 'Lightning protection installed'],
              },
              {
                icon: Shield, color: '#00ff87', title: 'Security & Compliance',
                specs: ['DynCorp-authorized PO signed', 'F.O.B. freight terms', 'Security clearance compliant', 'All taxes/duties passed through', 'On-site installation & testing'],
              },
            ].map(block => {
              const Icon = block.icon;
              return (
                <div key={block.title} className="bg-[#0a0f0a] border border-[#f59e0b]/10 p-6">
                  <div className="w-10 h-10 flex items-center justify-center mb-4" style={{background:`${block.color}10`, border:`1px solid ${block.color}30`}}>
                    <Icon className="w-5 h-5" style={{color: block.color}} />
                  </div>
                  <h3 className="text-white font-bold mb-4">{block.title}</h3>
                  <ul className="space-y-2">
                    {block.specs.map(s => (
                      <li key={s} className="flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{background: block.color}} />
                        <span className="text-gray-400 text-xs">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── OUTCOME ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0f0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { value: '2', label: 'Project Phases', sub: 'VSAT + Wireless Backhaul' },
              { value: '7+', label: 'Years of Service', sub: '2003 to 2010' },
              { value: '100%', label: 'Mission Uptime', sub: 'Defense-grade reliability' },
            ].map(stat => (
              <div key={stat.label} className="text-center border border-[#f59e0b]/10 p-8 bg-[#111a11]">
                <div className="text-5xl font-bold text-[#f59e0b] mb-2">{stat.value}</div>
                <div className="text-white font-bold mb-1">{stat.label}</div>
                <div className="text-gray-500 text-sm">{stat.sub}</div>
              </div>
            ))}
          </div>
          <div className="bg-[#111a11] border border-[#00d9ff]/10 p-8">
            <div className="text-[#00d9ff] text-xs font-mono mb-3">CLIENT AUTHORIZATION</div>
            <p className="text-gray-300 italic text-lg leading-relaxed">
              "DynCorp International hereby authorizes IPX Communications Corp. to proceed on the purchase of goods and/or services based on the 'Not to Exceed' quantities and prices listed in this cost proposal."
            </p>
            <div className="mt-4 text-gray-500 text-sm">— DynCorp International, Cost Proposal Authorization #011807-DYN, January 2007</div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d150d] border-t border-[#f59e0b]/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">SIMILAR REQUIREMENTS?</div>
          <h2 className="text-3xl font-bold text-white mb-4">Defense & Security Communications in Africa</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            IPXAFRICA has 23 years of experience delivering mission-critical communications for defense contractors, security operations, and government agencies across Africa. Tell us about your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/africa/qualify">
              <button className="flex items-center gap-2 bg-[#f59e0b] text-[#0a0f0a] px-8 py-4 font-black text-sm hover:bg-white transition-colors">
                <MessageCircle className="w-5 h-5" /> START PROJECT QUALIFICATION
              </button>
            </Link>
            <a href="tel:+17132999928">
              <button className="flex items-center gap-2 border border-[#f59e0b]/40 text-[#f59e0b] px-8 py-4 font-bold text-sm hover:border-[#f59e0b] hover:bg-[#f59e0b]/5 transition-colors">
                <Phone className="w-4 h-4" /> +1 (713) 299-9928
              </button>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
