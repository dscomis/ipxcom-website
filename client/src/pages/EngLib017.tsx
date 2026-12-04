import { useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function EngLib017() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-[#080c10] text-white">

      {/* ── Back nav ── */}
      <div className="max-w-5xl mx-auto px-6 pt-10 pb-0">
        <Link href="/engineering-library"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#00d9ff',
            fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.2em',
            textTransform: 'uppercase', textDecoration: 'none' }}>
          <ArrowLeft size={13} /> Engineering Library
        </Link>
      </div>

      {/* ── Header ── */}
      <header style={{ background: 'linear-gradient(135deg, #0a0f14 0%, #0d1a2a 100%)',
        borderBottom: '1px solid rgba(0,217,255,0.12)', padding: '3rem 0 2.5rem' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
            <span style={{ background: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.25)',
              color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.3rem 0.85rem' }}>
              ENG-LIB-2026-017
            </span>
            <span style={{ background: 'rgba(255,59,59,0.1)', border: '1px solid rgba(255,59,59,0.3)',
              color: '#ff3b3b', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.3rem 0.85rem' }}>
              Active Combat Zone
            </span>
            <span style={{ background: 'rgba(255,182,39,0.08)', border: '1px solid rgba(255,182,39,0.25)',
              color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.3rem 0.85rem' }}>
              Case Study · Baghdad 2004
            </span>
          </div>

          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)',
            fontWeight: 900, lineHeight: 1.15, color: '#ffffff', marginBottom: '1rem' }}>
            IPXCOM Installs 300-Man Compound<br />
            <span style={{ color: '#00d9ff' }}>in Baghdad — January 2004</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.05rem', lineHeight: 1.75, maxWidth: '680px' }}>
            Turnkey IT and telecommunications infrastructure deployed inside an active insurgency zone.
            VSAT satellite backhaul, VOIP, structured cabling, Cisco core network, and UPS power —
            all installed and operational under armed escort in Baghdad's Green Zone and surrounding
            operational areas.
          </p>
        </div>
      </header>

      {/* ── Key data points strip ── */}
      <div style={{ background: '#0a0f14', borderBottom: '1px solid rgba(0,217,255,0.08)' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', borderLeft: '1px solid rgba(0,217,255,0.08)' }}>
            {[
              { v: '300',       l: 'Personnel Served',   s: 'LBG Compound' },
              { v: '5 Yrs',     l: 'In-Country',         s: '2004–2009' },
              { v: '8+',        l: 'Major Clients',      s: 'US Gov · UN · Tier 1' },
              { v: 'C-Band',    l: 'VSAT Backhaul',      s: 'Baghdad ↔ Germany' },
              { v: '30 min',    l: 'UPS Backup',         s: 'All nodes' },
              { v: 'Free VOIP', l: 'Troops Calling Home', s: 'US telephone network' },
            ].map(({ v, l, s }, i) => (
              <div key={i} style={{ padding: '1.25rem 1rem', borderRight: '1px solid rgba(0,217,255,0.08)',
                borderBottom: '1px solid rgba(0,217,255,0.08)' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)',
                  fontWeight: 700, color: '#00d9ff', marginBottom: '0.2rem' }}>{v}</div>
                <div style={{ color: '#e2e8f0', fontSize: '0.72rem', fontWeight: 600, marginBottom: '0.15rem' }}>{l}</div>
                <div style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.58rem',
                  letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <main className="max-w-5xl mx-auto px-6 py-16">

        {/* Clients */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.1rem', fontWeight: 700,
            color: '#00d9ff', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem',
            paddingBottom: '0.6rem', borderBottom: '1px solid rgba(0,217,255,0.15)' }}>
            Clients Served
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {['DynCorp International', 'Parsons Corporation', 'Louis Berger Group (LBG)',
              'Lucent Technologies', 'United States Air Force', 'UN Oil-for-Food Program',
              'University of Baghdad', 'The Sandi Group'].map(c => (
              <span key={c} style={{ background: 'rgba(0,217,255,0.07)', border: '1px solid rgba(0,217,255,0.2)',
                color: '#cbd5e1', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem',
                letterSpacing: '0.05em', padding: '0.35rem 0.85rem' }}>{c}</span>
            ))}
          </div>
        </section>

        {/* Scope of work */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.1rem', fontWeight: 700,
            color: '#00d9ff', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem',
            paddingBottom: '0.6rem', borderBottom: '1px solid rgba(0,217,255,0.15)' }}>
            Scope of Work — Turnkey Deliverables
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            {[
              { title: 'Tier 1 VSAT Satellite', body: 'C-Band satellite link Baghdad ↔ Germany ↔ global Internet. Reliable data and voice over satellite in a zero-terrestrial-infrastructure environment.' },
              { title: 'VOIP Phone System', body: '4 trunk lines to Washington DC area US telephone network. Free calls home for troops — eliminating costly Thuraya satellite phone dependency.' },
              { title: 'PA / Paging System', body: 'Overhead public announcement speaker system integrated with VOIP for compound-wide communications and emergency alerts.' },
              { title: 'Cisco Core Network', body: 'Cisco Catalyst 48-port switches, Cisco firewalls, Cisco routers, 72-inch server racks. All Tier 1 US-branded equipment.' },
              { title: 'Structured Cabling', body: 'CAT 6 cabling from wiring closets to all jacks. All jacks, cables, and patch panels labeled. International-grade components throughout.' },
              { title: 'UPS Power & Backup', body: 'Surge protection, power conditioning, and online battery backup with external battery units providing 30 minutes of backup power across all nodes.' },
              { title: 'Local Support Contract', body: 'Next-day on-site service by qualified technician. Full in-country replacement capability for all equipment. Security-aware support protocols for insurgent-activity scenarios.' },
              { title: 'Policies & Procedures', body: 'Network management standards, security protocols, and maintenance procedures established from scratch — creating a functional operational framework where none existed.' },
            ].map(({ title, body }) => (
              <div key={title} style={{ background: '#0a1628', border: '1px solid rgba(0,217,255,0.1)',
                padding: '1.25rem 1.25rem' }}>
                <h3 style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.6rem' }}>{title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.7, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Operational narrative */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.1rem', fontWeight: 700,
            color: '#00d9ff', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem',
            paddingBottom: '0.6rem', borderBottom: '1px solid rgba(0,217,255,0.15)' }}>
            Operational Context
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              'In January 2004, IPXCOM arrived in Baghdad as part of a mission to help rebuild critical telecommunications and infrastructure systems in the aftermath of the Iraq War. The environment was unlike anything experienced before — an active operational zone where insurgents were actively targeting Americans. IPXCOM delivered stability, communications, and basic services in a zone where all basic services were in various stages of disruption.',
              'One of the most immediate and meaningful objectives was to provide U.S. troops with free VOIP calling capabilities back home. By deploying robust VOIP systems over satellite backhaul, IPXCOM significantly reduced reliance on expensive Thuraya satellite phones while dramatically improving call quality and accessibility — giving soldiers consistent, affordable communication with their families during extended deployments.',
              'Large portions of Iraq\'s telecommunications infrastructure had been damaged or rendered inoperable. Existing systems were fragmented, power was inconsistent, and there was little to no reliable terrestrial network coverage across many operational zones. IPXCOM designed and deployed end-to-end communications systems capable of functioning in a high-risk, low-infrastructure environment.',
              'Power was a critical challenge. Grid electricity was unreliable or nonexistent in many locations, requiring deployment and integration of generator-based power systems with battery backup and redundancy. Every communications node had to be self-sustaining, capable of operating continuously despite fuel constraints, environmental conditions, and security risks.',
              'Over the course of five years, IPXCOM played a key role in stabilizing and modernizing communications infrastructure across Baghdad. That experience reinforced a core principle: in complex and unstable environments, resilient communications are not a luxury — they are the foundation upon which everything else depends.',
            ].map((para, i) => (
              <p key={i} style={{ color: '#94a3b8', fontSize: '0.97rem', lineHeight: 1.85, margin: 0,
                paddingLeft: '1rem', borderLeft: '2px solid rgba(0,217,255,0.15)' }}>{para}</p>
            ))}
          </div>
        </section>

        {/* Danger / risk callout */}
        <section style={{ marginBottom: '3rem' }}>
          <div style={{ background: 'rgba(255,59,59,0.06)', border: '1px solid rgba(255,59,59,0.2)',
            padding: '1.5rem 1.75rem' }}>
            <h3 style={{ color: '#ff3b3b', fontFamily: "'Fira Code', monospace", fontSize: '0.75rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              ⚠ Operational Risk — Active Combat Zone
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.75, margin: 0 }}>
              All deployments were conducted under armed escort. Insurgent and security activities
              required adaptive support protocols — local technicians were pre-positioned to maintain
              service continuity when travel to sites was precluded by security conditions. Equipment
              was modular and rapidly replaceable to ensure resilience under hostile-environment
              constraints. Zero personnel incidents across the full engagement.
            </p>
          </div>
        </section>

        {/* Related docs / CTAs */}
        <section style={{ borderTop: '1px solid rgba(0,217,255,0.12)', paddingTop: '2rem' }}>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1rem', fontWeight: 700,
            color: '#00d9ff', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
            Related Documents
          </h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <Link href="/stories/baghdad-2004"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: '#00d9ff', color: '#06090d', fontFamily: "'Fira Code', monospace",
                fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase',
                padding: '0.85rem 1.75rem', textDecoration: 'none' }}>
              Full Baghdad Story <ArrowRight size={13} />
            </Link>
            <Link href="/engineering-library/016"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                border: '1px solid rgba(0,217,255,0.35)', color: '#00d9ff',
                fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', fontWeight: 600,
                letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.85rem 1.75rem',
                textDecoration: 'none' }}>
              Caspian Corridor Case Study
            </Link>
            <Link href="/engineering-library"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                border: '1px solid rgba(255,255,255,0.1)', color: '#64748b',
                fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', fontWeight: 600,
                letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.85rem 1.75rem',
                textDecoration: 'none' }}>
              ← All Library Docs
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
}
