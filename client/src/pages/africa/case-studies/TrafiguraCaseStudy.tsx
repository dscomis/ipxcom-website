/**
 * IPXAFRICA Case Study — Trafigura, Congo & Nigeria
 */
import { Link } from 'wouter';
import { ArrowLeft, Network, Globe, Wifi, CheckCircle2, Phone, MessageCircle, MapPin, Calendar, DollarSign, Users, Fuel } from 'lucide-react';

export default function TrafiguraCaseStudy() {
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
          <span className="text-gray-400 text-sm font-mono">Trafigura — Congo & Nigeria</span>
        </div>
      </div>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d150d] border-b border-[#f59e0b]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1">
                  <span className="text-3xl">🇨🇩</span>
                  <span className="text-3xl">🇳🇬</span>
                </div>
                <div>
                  <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase">CASE STUDY — OIL & COMMODITY TRADING</div>
                  <div className="text-gray-500 text-xs font-mono">Congo (DRC) & Nigeria · 2010–2015</div>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                Trafigura<br />
                <span className="text-[#f59e0b]">Congo & Nigeria</span><br />
                Fiber & VSAT Network
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                IPXAFRICA designed and supplied fiber and VSAT network infrastructure for Trafigura's oil and commodity trading operations across the Democratic Republic of Congo and Nigeria — providing mission-critical connectivity for port terminals, field operations, and trading centers.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Commodity Trading', 'Fiber', 'VSAT', 'Port Operations', 'Oil & Gas', 'Multi-Country'].map(tag => (
                  <span key={tag} className="text-xs font-mono bg-[#f59e0b]/5 text-[#f59e0b]/70 border border-[#f59e0b]/20 px-2 py-1">{tag}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: MapPin, label: 'Countries', value: 'Congo (DRC)\n& Nigeria' },
                { icon: Calendar, label: 'Period', value: '2010–2015\n5-Year Engagement' },
                { icon: Fuel, label: 'Sector', value: 'Oil & Commodity\nTrading Operations' },
                { icon: Users, label: 'Client', value: 'Trafigura Group\nGlobal Top-5 Trader' },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="bg-[#111a11] border border-[#f59e0b]/10 p-5">
                    <Icon className="w-5 h-5 text-[#f59e0b] mb-3" />
                    <div className="text-gray-500 text-xs font-mono mb-1">{item.label}</div>
                    <div className="text-white text-sm font-bold whitespace-pre-line">{item.value}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── CLIENT BACKGROUND ────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0f0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { value: 'Top 5', label: 'Global Commodity Trader', sub: 'Oil, metals, minerals worldwide' },
              { value: '2', label: 'African Countries', sub: 'Congo DRC + Nigeria' },
              { value: '5+', label: 'Years of Service', sub: '2010 to 2015' },
            ].map(stat => (
              <div key={stat.label} className="text-center border border-[#f59e0b]/10 p-8 bg-[#111a11]">
                <div className="text-5xl font-bold text-[#f59e0b] mb-2">{stat.value}</div>
                <div className="text-white font-bold mb-1">{stat.label}</div>
                <div className="text-gray-500 text-sm">{stat.sub}</div>
              </div>
            ))}
          </div>
          <div className="bg-[#111a11] border border-[#f59e0b]/10 p-8">
            <div className="text-[#f59e0b] text-xs font-mono mb-4">CLIENT PROFILE</div>
            <p className="text-gray-300 leading-relaxed">
              Trafigura is one of the world's largest independent commodity trading companies, with operations spanning oil, petroleum products, metals, and minerals across more than 150 countries. Their Africa operations require robust, low-latency communications infrastructure connecting port terminals, storage facilities, field operations, and regional trading desks — all in environments where commercial telecom infrastructure is unreliable or non-existent.
            </p>
          </div>
        </div>
      </section>

      {/* ── SCOPE OF WORK ────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d150d] border-t border-b border-[#f59e0b]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">CONGO (DRC) OPERATIONS</div>
              <h2 className="text-3xl font-bold text-white mb-6">DRC Network Design & Supply</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                The Democratic Republic of Congo presents some of the most challenging connectivity environments in Africa. IPXAFRICA designed a hybrid fiber and VSAT architecture to connect Trafigura's port and terminal operations in the DRC, providing reliable data and voice communications despite the country's limited terrestrial infrastructure.
              </p>
              <ul className="space-y-3">
                {[
                  'Network architecture design for DRC port and terminal sites',
                  'VSAT primary connectivity for remote and field locations',
                  'Fiber backbone design for port terminal operations',
                  'VoIP integration for trading desk communications',
                  'Redundant connectivity design for mission-critical trading operations',
                  'Equipment procurement and logistics to DRC',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#f59e0b] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">NIGERIA OPERATIONS</div>
              <h2 className="text-3xl font-bold text-white mb-6">Nigeria Network Infrastructure</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Trafigura's Nigeria operations required connectivity across Lagos port facilities, upstream oil field locations, and regional offices. IPXAFRICA supplied and integrated fiber and VSAT solutions tailored to Nigeria's unique operational environment, including the Niger Delta region.
              </p>
              <ul className="space-y-3">
                {[
                  'Lagos port terminal fiber connectivity',
                  'Niger Delta field operations VSAT links',
                  'Multi-site network integration and management',
                  'Bandwidth optimization for trading data feeds',
                  'Managed service support and NOC monitoring',
                  'Scalable architecture for operational expansion',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#f59e0b] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGY ───────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0f0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">TECHNOLOGY DEPLOYED</div>
          <h2 className="text-3xl font-bold text-white mb-10">Hybrid Fiber & Satellite Architecture</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Network, color: '#f59e0b', title: 'Fiber Backbone',
                items: ['Port terminal fiber runs', 'Structured cabling systems', 'Fiber-to-the-desk at trading centers', 'Redundant fiber paths', 'High-capacity Ethernet switching'],
              },
              {
                icon: Wifi, color: '#00d9ff', title: 'VSAT Connectivity',
                items: ['Ku-band VSAT for remote sites', 'Managed bandwidth allocation', 'QoS prioritization for trading data', 'Failover and redundancy design', 'Satellite modem management'],
              },
              {
                icon: Globe, color: '#00ff87', title: 'Network Services',
                items: ['VoIP telephony integration', 'Secure VPN tunnels', 'Network monitoring & alerting', 'Bandwidth management', 'Multi-country NOC support'],
              },
            ].map(block => {
              const Icon = block.icon;
              return (
                <div key={block.title} className="bg-[#111a11] border border-[#f59e0b]/10 p-6">
                  <div className="w-10 h-10 flex items-center justify-center mb-4" style={{background:`${block.color}10`, border:`1px solid ${block.color}30`}}>
                    <Icon className="w-5 h-5" style={{color: block.color}} />
                  </div>
                  <h3 className="text-white font-bold mb-4">{block.title}</h3>
                  <ul className="space-y-2">
                    {block.items.map(s => (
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

      {/* ── IPXAFRICA VALUE ──────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d150d] border-t border-[#f59e0b]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">WHY IPXAFRICA</div>
              <h2 className="text-3xl font-bold text-white mb-6">The IPXAFRICA Advantage for Commodity Traders</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Commodity trading operations in Africa demand connectivity that is always on, low-latency for trading data, and resilient enough to survive power outages, political instability, and extreme weather. IPXAFRICA's 23-year track record in Africa means we understand these requirements better than any other provider.
              </p>
              <div className="space-y-4">
                {[
                  { title: 'Proven in Extreme Environments', desc: 'From Niger Delta oil fields to DRC port terminals — we have deployed in every challenging environment Africa offers.' },
                  { title: 'Multi-Country Logistics', desc: 'We manage equipment procurement, customs clearance, and last-mile delivery across all African markets.' },
                  { title: 'Trading-Grade Reliability', desc: 'Network architectures designed for the uptime requirements of commodity trading operations.' },
                ].map(item => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <div className="text-white font-bold text-sm mb-1">{item.title}</div>
                      <div className="text-gray-400 text-xs">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#111a11] border border-[#f59e0b]/10 p-8">
              <div className="text-[#f59e0b] text-xs font-mono mb-6">IPXAFRICA OIL & GAS CREDENTIALS</div>
              <div className="space-y-4">
                {[
                  { client: 'Trafigura', country: 'Congo & Nigeria', type: 'Fiber & VSAT' },
                  { client: 'Marathon Oil', country: 'Nigeria', type: 'VSAT & Field Comms' },
                  { client: 'K5 Oil Centre', country: 'Equatorial Guinea', type: 'VSAT + VoIP' },
                  { client: 'Gabon Oil Industry', country: 'Gabon', type: 'Offshore Fiber & VSAT' },
                  { client: 'DynCorp International', country: 'Nigeria', type: 'Defense VSAT' },
                ].map(item => (
                  <div key={item.client} className="flex items-center justify-between border-b border-[#f59e0b]/5 pb-3">
                    <div>
                      <div className="text-white text-sm font-bold">{item.client}</div>
                      <div className="text-gray-500 text-xs">{item.country}</div>
                    </div>
                    <span className="text-xs font-mono bg-[#f59e0b]/5 text-[#f59e0b]/70 border border-[#f59e0b]/15 px-2 py-1">{item.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a0f0a] border-t border-[#f59e0b]/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[#f59e0b] text-xs font-mono tracking-[0.3em] uppercase mb-4">OIL & GAS COMMUNICATIONS IN AFRICA</div>
          <h2 className="text-3xl font-bold text-white mb-4">Connecting Your Africa Operations</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Whether you need VSAT for remote field sites, fiber for port terminals, or a hybrid multi-country network — IPXAFRICA has the experience and local knowledge to deliver. Tell us about your project.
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
