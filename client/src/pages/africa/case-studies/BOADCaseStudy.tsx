/**
 * IPXAFRICA Case Study — BOAD West African Development Bank, 8-Nation VSAT Network
 */
import { Link } from 'wouter';
import { ArrowLeft, Satellite, Globe, Network, CheckCircle2, Phone, MessageCircle, MapPin, Calendar, DollarSign, Users } from 'lucide-react';

const NATIONS = [
  { flag: '🇧🇯', name: 'Benin', city: 'Cotonou' },
  { flag: '🇧🇫', name: 'Burkina Faso', city: 'Ouagadougou' },
  { flag: '🇨🇮', name: 'Côte d\'Ivoire', city: 'Abidjan' },
  { flag: '🇬🇼', name: 'Guinea-Bissau', city: 'Bissau' },
  { flag: '🇲🇱', name: 'Mali', city: 'Bamako' },
  { flag: '🇳🇪', name: 'Niger', city: 'Niamey' },
  { flag: '🇸🇳', name: 'Senegal', city: 'Dakar' },
  { flag: '🇹🇬', name: 'Togo', city: 'Lomé (HUB)' },
];

export default function BOADCaseStudy() {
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
          <span className="text-gray-400 text-sm font-mono">BOAD — West African Development Bank</span>
        </div>
      </div>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d150d] border-b border-[#f59e0b]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🌍</span>
                <div>
                  <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase">CASE STUDY — DEVELOPMENT FINANCE</div>
                  <div className="text-gray-500 text-xs font-mono">8 UEMOA Nations · 2013–2014</div>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                BOAD West African<br />
                <span className="text-[#00d9ff]">Development Bank</span><br />
                8-Nation VSAT Network
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                IPXAFRICA deployed a Viasat Linkway S2 VSAT hub in Lomé, Togo with 8 remote terminals across the UEMOA economic zone — delivering broadband, VoIP, video conferencing, and 24x7 NOC support to the West African Development Bank's regional offices.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Development Finance', 'VSAT Hub', '8 Nations', 'Hughes Networks', 'Viasat Linkway S2', 'VoIP', 'Video Conference'].map(tag => (
                  <span key={tag} className="text-xs font-mono bg-[#00d9ff]/5 text-[#00d9ff]/70 border border-[#00d9ff]/20 px-2 py-1">{tag}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: MapPin, label: 'Hub Location', value: 'Lomé, Togo\n+ 8 Remotes' },
                { icon: Calendar, label: 'Period', value: 'March 2013\nto March 2014' },
                { icon: DollarSign, label: 'Contract Value', value: '$120,000\n(Final)' },
                { icon: Users, label: 'Prime Contractor', value: 'IPX International\n(Hughes Partner)' },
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

      {/* ── 8-NATION MAP ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0f0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">NETWORK COVERAGE</div>
          <h2 className="text-3xl font-bold text-white mb-3">8 UEMOA Nations Connected</h2>
          <p className="text-gray-400 mb-10 max-w-2xl">The Viasat Linkway S2 hub in Lomé provided the central satellite gateway, with remote terminals deployed at BOAD branch offices across the West African Economic and Monetary Union.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {NATIONS.map(n => (
              <div key={n.name} className={`border p-5 ${n.city.includes('HUB') ? 'border-[#f59e0b]/40 bg-[#f59e0b]/5' : 'border-[#00d9ff]/10 bg-[#111a11]'}`}>
                <div className="text-3xl mb-3">{n.flag}</div>
                <div className={`text-xs font-mono mb-1 ${n.city.includes('HUB') ? 'text-[#f59e0b]' : 'text-[#00d9ff]/60'}`}>
                  {n.city.includes('HUB') ? 'VSAT HUB' : 'REMOTE TERMINAL'}
                </div>
                <div className="text-white font-bold">{n.name}</div>
                <div className="text-gray-500 text-xs">{n.city.replace(' (HUB)', '')}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCOPE OF WORK ────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d150d] border-t border-b border-[#f59e0b]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">SCOPE OF WORK</div>
              <h2 className="text-3xl font-bold text-white mb-6">What IPXAFRICA Delivered</h2>
              <ul className="space-y-4">
                {[
                  { title: 'Site Survey & Assessment', desc: 'Comprehensive site surveys at all 8 branch locations with standardized forms, photographs, and equipment availability assessments.' },
                  { title: 'Viasat Linkway S2 Hub', desc: 'Central VSAT hub installation in Lomé, Togo — the primary satellite gateway for the entire BOAD network.' },
                  { title: '8 Remote Terminal Installations', desc: 'VSAT dish installation, alignment, and commissioning at each BOAD branch office across the UEMOA zone.' },
                  { title: 'VoIP & Video Conferencing', desc: 'IP telephony and video conferencing integration enabling real-time communication between all 8 offices and BOAD headquarters.' },
                  { title: 'Microsoft Exchange Integration', desc: 'Email and collaboration services routed over the VSAT network for all branch offices.' },
                  { title: '24x7 NOC Monitoring', desc: 'Round-the-clock network operations center support with Hughes NOC coordination and escalation management.' },
                ].map(item => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#00d9ff] mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-white text-sm font-bold mb-1">{item.title}</div>
                      <div className="text-gray-400 text-xs leading-relaxed">{item.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">CHALLENGES & RESOLUTION</div>
              <h2 className="text-3xl font-bold text-white mb-6">Field Engineering Excellence</h2>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                The BOAD deployment required IPXAFRICA engineers to navigate complex multi-country logistics, institutional bureaucracy, and variable site conditions. The team developed systematic solutions for every challenge encountered.
              </p>
              <div className="space-y-4">
                {[
                  { challenge: 'Moving schedule targets', resolution: 'IPX provided advance alerts and real-time status updates to local bank personnel at each site.' },
                  { challenge: 'Substandard initial VSAT work', resolution: 'All site engineers were briefed for worst-case scenarios and corrected pre-existing installation deficiencies.' },
                  { challenge: 'Incorrect spare parts inventory', resolution: 'Field engineers sourced compatible hardware locally (LNBs, radios, cabling, conduit) to maintain project timelines.' },
                  { challenge: 'NOC registration delays', resolution: 'IPX escalated directly to VP-level management at Hughes to resolve dish registration and configuration issues.' },
                  { challenge: 'Bank official signature compliance', resolution: 'Site survey forms escalated to Group Management level when local officials were unavailable.' },
                ].map(item => (
                  <div key={item.challenge} className="bg-[#0a0f0a] border border-[#f59e0b]/10 p-4">
                    <div className="text-[#f59e0b] text-xs font-mono mb-1">CHALLENGE</div>
                    <div className="text-white text-sm font-bold mb-2">{item.challenge}</div>
                    <div className="text-[#00d9ff] text-xs font-mono mb-1">RESOLUTION</div>
                    <div className="text-gray-400 text-xs">{item.resolution}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTRACT DATA ────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0f0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-8">CONTRACT REFERENCE DATA</div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#111a11] border border-[#f59e0b]/10 p-6">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-[#f59e0b]/5">
                  {[
                    ['Project Owner', 'Hughes Networks / African Development Bank (BOAD)'],
                    ['Prime Contractor', 'IPX International'],
                    ['Contracting Officer', 'Dennis Comis, Houston TX'],
                    ['Contract Type', 'Preventative Maintenance & Site Support'],
                    ['Original Value', '$130,000'],
                    ['Final Value', '$120,000'],
                    ['Period of Performance', 'March 2013 – March 2014'],
                    ['Place of Performance', 'Africa — 8 UEMOA Countries'],
                    ['Personnel Assigned', '3 (PM, Systems Engineer, Admin)'],
                  ].map(([label, value]) => (
                    <tr key={label}>
                      <td className="py-3 text-gray-500 text-xs font-mono pr-4 align-top w-40">{label}</td>
                      <td className="py-3 text-white text-xs">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-[#111a11] border border-[#00d9ff]/10 p-6">
              <div className="text-[#00d9ff] text-xs font-mono mb-4">RELEVANCY MATRIX</div>
              <div className="space-y-3">
                {[
                  'Satellite System Design',
                  'System Configuration',
                  'Equipment Purchasing',
                  'Installation / Relocation / Maintenance',
                  'Help Desk Support',
                  'VSAT Monitoring',
                  'Technical Documentation',
                  'Training',
                ].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#00d9ff] flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d150d] border-t border-[#f59e0b]/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">MULTI-COUNTRY VSAT NETWORKS</div>
          <h2 className="text-3xl font-bold text-white mb-4">Need a Regional Network Across Africa?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            IPXAFRICA has deployed VSAT networks across 32+ African countries for development banks, government agencies, and multinational corporations. Our field engineers are experienced in every challenge Africa presents.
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
