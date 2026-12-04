/**
 * IPXCOM — Somaliland Data Center
 * Strategic Horn of Africa infrastructure hub
 * Berbera, Somaliland — the crossroads of East Africa, the Red Sea, and the Gulf
 */
import { Link } from 'wouter';
import { Server, Globe2, Shield, Zap, Radio, Network, ArrowRight, Satellite, Anchor, Cpu } from 'lucide-react';

const CDN = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz';

const VIDEO_URL = `${CDN}/pasted_file_TDWJFX_SmartDataCenter_348ebb83.mp4`;
const IMG_BERBERA_PORT = `${CDN}/nweN28n9jXaC_c616f469.png`;
const IMG_BERBERA_AERIAL = `${CDN}/LWaGBlhcIFCB_5eb98e53.jpg`;
const IMG_DC_AFRICA = `${CDN}/ojK9c1N5knG5_4d6440eb.jpg`;

const cables = [
  {
    name: 'DARE1',
    full: 'Djibouti Africa Regional Express 1',
    capacity: '36 Tbps',
    tech: 'Space Division Multiplexing (SDM)',
    desc: 'Direct high-capacity link connecting Berbera to the Red Sea and East Africa backbone. Joint venture between Somtel and Djibouti Telecom.',
    color: '#00d9ff',
  },
  {
    name: 'PEACE',
    full: 'Pakistan & East Africa Connecting Europe',
    capacity: '200G WDM',
    tech: 'Wavelength Division Multiplexing',
    desc: 'Direct link between Pakistan, East Africa, and France — low-latency access to European markets and the Digital Silk Road. Commissioned late 2024.',
    color: '#f59e0b',
  },
  {
    name: 'G2A',
    full: 'Gulf to Africa Interconnector',
    capacity: 'Enterprise-grade',
    tech: 'Redundant fail-safe path',
    desc: 'Connects Salalah, Oman to Berbera — bypasses the congested Bab-el-Mandeb strait. Critical redundancy in the event of regional conflict or seismic activity.',
    color: '#10b981',
  },
];

const advantages = [
  {
    icon: Globe2,
    title: 'Geopolitical Crossroads',
    desc: 'Berbera sits at the intersection of East Africa, the Red Sea, and the Arabian Gulf. 30% of global maritime trade transits the adjacent Bab-el-Mandeb strait. No other location in Africa commands this geography.',
    color: '#00d9ff',
  },
  {
    icon: Anchor,
    title: 'DP World Port — $442M Investment',
    desc: 'UAE\'s DP World holds a 30-year concession on Berbera Port. UK\'s BII is a minority investor. The Berbera Economic Zone is operational. International capital has already validated this location.',
    color: '#f59e0b',
  },
  {
    icon: Satellite,
    title: 'Triple Submarine Cable Landing',
    desc: 'DARE1, PEACE, and G2A cables all land at Berbera — the only location in the Horn of Africa with three independent international submarine cable systems. 36 Tbps+ aggregate capacity.',
    color: '#10b981',
  },
  {
    icon: Shield,
    title: 'Stable, Business-Friendly Jurisdiction',
    desc: 'Somaliland has maintained peace and democratic governance since 1991 — independent of Mogadishu\'s instability. Recognized by Israel (Dec 2025), Taiwan, and UAE. A functioning state with its own currency, courts, and military.',
    color: '#8b5cf6',
  },
  {
    icon: Zap,
    title: 'Djibouti Alternative — Lower Cost',
    desc: 'Djibouti\'s data center market is saturated and expensive. Berbera offers comparable submarine cable access, superior port infrastructure, and significantly lower land and operating costs — with none of the overcrowding.',
    color: '#ef4444',
  },
  {
    icon: Network,
    title: 'Ethiopia Gateway — 130M People',
    desc: 'Ethiopia — Africa\'s second most populous nation — is landlocked. Berbera is its closest deep-water port. DP World\'s road corridor to Addis Ababa makes Berbera the digital gateway for 130 million Ethiopians.',
    color: '#f59e0b',
  },
];

const services = [
  { icon: Server, title: 'Colocation', desc: 'Carrier-neutral rack space, cage, and suite colocation. Redundant power, precision cooling, and 24×7 NOC operations from our US and India engineering teams.' },
  { icon: Radio, title: 'VSAT Teleport Hub', desc: 'IPX operates the Berbera Teleport — a fully operational VSAT hub providing GEO satellite connectivity across East Africa, the Gulf, and the Indian Ocean.' },
  { icon: Cpu, title: 'Edge Compute', desc: 'Low-latency edge compute nodes for financial services, maritime operations, and government workloads requiring in-country data residency.' },
  { icon: Globe2, title: 'IP Transit & Peering', desc: 'Direct access to DARE1, PEACE, and G2A submarine cables. Carrier-neutral IP transit and BGP peering for regional ISPs, telcos, and enterprise networks.' },
  { icon: Shield, title: 'Managed Security', desc: 'Zero Trust architecture, IEC 62443 compliance, and 24×7 SOC operations. Physical security with biometric access, CCTV, and armed response.' },
  { icon: Satellite, title: 'Vessel Traffic System & AIS Network', desc: 'IPXCOM designed a modern AIS Network, Vessel Traffic Monitor, and modern radar systems for the Port of Berbera. Full maritime domain awareness for the Horn of Africa coastline — tracking all vessel movements in real time.' },
  { icon: Globe2, title: 'FiberSat — Green Data Center', desc: 'IPXCOM’s FiberSat platform links all major cities in Somaliland via a modern VSAT Teleport and fiber backbone. The Berbera Green Data Center is designed for low-carbon, high-reliability operations powered by renewable energy.' },
];

const stats = [
  { value: '36 Tbps', label: 'Submarine Cable Capacity', sub: 'DARE1 alone — 3 cables total' },
  { value: '2015', label: 'IPXCOM in Berbera', sub: 'Decade of in-country operations' },
  { value: '130M', label: 'Ethiopia Market Access', sub: 'Via Berbera corridor' },
  { value: 'Tier III', label: 'Berbera CLS Standard', sub: 'High-security cable landing station' },
];

const timeline = [
  { year: '2015', event: 'IPX designed and consulted to build the Port of Berbera Teleport and Data Center — VSAT hub, GSM backhaul, IPTV, DTH broadcasting, and VNO services for SomTel and SomCable. Designed the Vessel Traffic System for the Horn of Africa.' },
  { year: '2017', event: 'DP World signs 30-year Berbera Port concession. $442M investment validates Berbera as a Tier 1 Horn of Africa logistics hub.' },
  { year: '2022', event: 'PEACE and 2Africa submarine cables land at Berbera. Berbera Cable Landing Station achieves Tier III classification.' },
  { year: '2024', event: 'DARE1 and G2A cables commissioned. Berbera now has three independent international submarine cable systems — 36 Tbps+ capacity.' },
  { year: '2025', event: 'Israel formally recognizes Somaliland (Dec 26, 2025). UAE, Taiwan, and UK deepen bilateral ties. International legitimacy accelerates.' },
  { year: '2026', event: 'IPXCOM launches Somaliland Data Center — carrier-neutral colocation, edge compute, and managed services for the Horn of Africa market.' },
];

export default function SomalilandDataCenter() {
  return (
    <div style={{ background: '#060b10', minHeight: '100vh', color: '#ffffff', fontFamily: 'Inter, sans-serif' }}>

      {/* ── HERO — full-bleed video ── */}
      <div style={{ position: 'relative', width: '100%', height: '100vh', minHeight: '600px', overflow: 'hidden' }}>
        {/* Video background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(6,11,16,0.92) 0%, rgba(6,11,16,0.65) 60%, rgba(6,11,16,0.4) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,11,16,1) 0%, transparent 40%)' }} />

        {/* Subtle grid */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'linear-gradient(#00d9ff 1px, transparent 1px), linear-gradient(90deg, #00d9ff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        {/* Hero content */}
        <div style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 'clamp(2rem, 6vw, 6rem)', paddingBottom: 'clamp(4rem, 8vw, 8rem)' }}>
          {/* Back link */}
          <Link href="/africa">
            <a style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.25em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', opacity: 0.8 }}>
              ← IPXAFRICA Operations
            </a>
          </Link>

          {/* Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', border: '1px solid rgba(0,217,255,0.4)', background: 'rgba(0,217,255,0.08)', padding: '0.4rem 1rem', marginBottom: '1.5rem', width: 'fit-content' }}>
            <div style={{ width: '6px', height: '6px', background: '#00d9ff', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
            <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
              BERBERA · SOMALILAND · HORN OF AFRICA
            </span>
          </div>

          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.0, color: '#ffffff', marginBottom: '1.5rem', maxWidth: '800px' }}>
            Somaliland<br />
            <span style={{ color: '#00d9ff' }}>Data Center.</span>
          </h1>

          <p style={{ color: '#94a3b8', fontSize: 'clamp(1rem, 2vw, 1.2rem)', lineHeight: 1.75, maxWidth: '600px', marginBottom: '2.5rem' }}>
            The Horn of Africa's most strategically positioned data center — at the intersection of three submarine cables, a DP World port, and the gateway to 130 million Ethiopians.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#services" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#060b10', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.85rem 2rem', textDecoration: 'none' }}>
              Explore Services <ArrowRight size={14} />
            </a>
            <Link href="/contact">
              <a style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.4)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.85rem 2rem', textDecoration: 'none' }}>
                Request Briefing
              </a>
            </Link>
          </div>
        </div>
      </div>

      {/* ── STATS STRIP ── */}
      <div style={{ background: '#0a1018', borderTop: '1px solid rgba(0,217,255,0.1)', borderBottom: '1px solid rgba(0,217,255,0.1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(1.5rem, 4vw, 3rem)', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {stats.map(({ value, label, sub }, i) => (
            <div key={i} style={{ padding: '2rem 1rem', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(0,217,255,0.08)' : 'none' }}>
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 700, color: '#00d9ff', marginBottom: '0.35rem' }}>{value}</div>
              <div style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.2rem' }}>{label}</div>
              <div style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHY BERBERA — strategic case ── */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 3rem)' }}>
        <div style={{ marginBottom: '3.5rem' }}>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            THE STRATEGIC CASE
          </p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem', lineHeight: 1.2 }}>
            Why Berbera.<br />
            <span style={{ color: '#00d9ff' }}>Why Now.</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1.05rem', lineHeight: 1.85, maxWidth: '680px' }}>
            Djibouti built its data center market on a single geographic advantage — submarine cable access. Berbera now has three cables, a superior port, lower costs, and a stable government. The window to establish first-mover position is open.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {advantages.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={i} style={{ background: '#0a1018', border: '1px solid rgba(255,255,255,0.06)', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: '40px', height: '40px', background: `${color}15`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={18} color={color} />
                </div>
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.9rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.3, margin: 0 }}>{title}</h3>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BERBERA PORT PHOTO ── */}
      <div style={{ position: 'relative', width: '100%', height: '500px', overflow: 'hidden' }}>
        <img
          src={IMG_BERBERA_AERIAL}
          alt="Berbera, Somaliland — aerial view of the city and port"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', display: 'block' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(6,11,16,0.85) 0%, rgba(6,11,16,0.3) 60%, rgba(6,11,16,0.1) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,11,16,1) 0%, transparent 30%)' }} />
        <div style={{ position: 'absolute', top: '50%', left: 'clamp(2rem, 6vw, 6rem)', transform: 'translateY(-50%)', maxWidth: '500px' }}>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>BERBERA, SOMALILAND</p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 700, color: '#ffffff', lineHeight: 1.2, marginBottom: '1rem' }}>
            The Djibouti<br />
            <span style={{ color: '#00d9ff' }}>Alternative.</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.75 }}>
            Djibouti is saturated. Berbera has the same cables, a better port, and room to grow. IPXCOM has been operating here since 2015.
          </p>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.6)', padding: '10px 16px' }}>
          <p style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', margin: 0 }}>
            Berbera, Somaliland — strategic Horn of Africa hub · Red Sea corridor · Gateway to Ethiopia
          </p>
        </div>
      </div>

      {/* ── SUBMARINE CABLES ── */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 3rem)' }}>
        <div style={{ marginBottom: '3rem' }}>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            CONNECTIVITY INFRASTRUCTURE
          </p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 700, color: '#ffffff', marginBottom: '1rem' }}>
            Three Submarine Cables.<br />
            <span style={{ color: '#00d9ff' }}>One Landing Station.</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.85, maxWidth: '600px' }}>
            The Berbera Cable Landing Station (CLS) is a Tier III facility — the physical hub where DARE1, PEACE, and G2A cables surface. IPXCOM has direct access to all three systems.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {cables.map(({ name, full, capacity, tech, desc, color }, i) => (
            <div key={i} style={{ background: '#0a1018', border: `1px solid ${color}25`, padding: '2rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: color }} />
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.6rem', fontWeight: 900, color: color, marginBottom: '0.25rem' }}>{name}</div>
              <div style={{ color: '#64748b', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>{full}</div>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                <div style={{ background: `${color}12`, border: `1px solid ${color}30`, padding: '0.3rem 0.75rem' }}>
                  <span style={{ color: color, fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', fontWeight: 700 }}>{capacity}</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '0.3rem 0.75rem' }}>
                  <span style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem' }}>{tech}</span>
                </div>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={{ background: '#0a1018', borderTop: '1px solid rgba(0,217,255,0.08)', borderBottom: '1px solid rgba(0,217,255,0.08)', padding: 'clamp(4rem, 8vw, 8rem) 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(1.5rem, 4vw, 3rem)' }}>
          <div style={{ marginBottom: '3rem' }}>
            <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              WHAT WE OPERATE
            </p>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 700, color: '#ffffff' }}>
              Data Center Services
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {services.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} style={{ padding: '1.75rem', borderBottom: '1px solid rgba(0,217,255,0.1)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Icon size={18} color="#00d9ff" />
                  <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>{title}</h3>
                </div>
                <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IPXCOM TRACK RECORD TIMELINE ── */}
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 3rem)' }}>
        <div style={{ marginBottom: '3rem' }}>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            IPXCOM IN SOMALILAND
          </p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 700, color: '#ffffff' }}>
            A Decade of<br />
            <span style={{ color: '#00d9ff' }}>In-Country Operations.</span>
          </h2>
        </div>

        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{ position: 'absolute', left: '60px', top: 0, bottom: 0, width: '1px', background: 'rgba(0,217,255,0.15)' }} />

          {timeline.map(({ year, event }, i) => (
            <div key={i} style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', alignItems: 'flex-start' }}>
              <div style={{ width: '60px', flexShrink: 0, textAlign: 'right' }}>
                <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.8rem', fontWeight: 700, color: '#00d9ff' }}>{year}</span>
              </div>
              {/* Dot */}
              <div style={{ width: '10px', height: '10px', background: '#00d9ff', borderRadius: '50%', flexShrink: 0, marginTop: '0.2rem', position: 'relative', zIndex: 1 }} />
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.75, margin: 0, flex: 1 }}>{event}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BERBERA PORT PHOTO 2 ── */}
      <div style={{ position: 'relative', width: '100%', height: '420px', overflow: 'hidden' }}>
        <img
          src={IMG_BERBERA_PORT}
          alt="Port of Berbera — DP World container terminal"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(6,11,16,0.3) 0%, rgba(6,11,16,0.85) 100%)' }} />
        <div style={{ position: 'absolute', bottom: 'clamp(2rem, 4vw, 4rem)', left: 'clamp(2rem, 6vw, 6rem)', right: 'clamp(2rem, 6vw, 6rem)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>PORT OF BERBERA</p>
            <p style={{ color: '#ffffff', fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', fontWeight: 700, margin: 0 }}>
              DP World · $442M Investment · 30-Year Concession
            </p>
          </div>
          <div style={{ background: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)', padding: '0.75rem 1.5rem' }}>
            <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              2,490 Jobs · $45.1M GDP Impact (2024)
            </span>
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: 'clamp(5rem, 10vw, 10rem) clamp(1.5rem, 4vw, 3rem)', textAlign: 'center' }}>
        <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          FIRST-MOVER OPPORTUNITY
        </p>
        <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700, color: '#ffffff', marginBottom: '1.5rem', lineHeight: 1.2 }}>
          The window to establish<br />
          <span style={{ color: '#00d9ff' }}>Horn of Africa presence is open.</span>
        </h2>
        <p style={{ color: '#94a3b8', fontSize: '1.05rem', lineHeight: 1.85, marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
          IPXCOM has operated in Berbera since 2015. We have the relationships, the infrastructure, and the in-country knowledge to deliver. Talk to our team about colocation, connectivity, or a full data center partnership.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#060b10', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '1rem 2.5rem', textDecoration: 'none' }}>
            Request a Briefing <ArrowRight size={14} />
          </Link>
          <Link href="/africa" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.4)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '1rem 2.5rem', textDecoration: 'none' }}>
            ← IPXAFRICA Operations
          </Link>
        </div>
      </section>

    </div>
  );
}
