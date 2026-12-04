import { Link } from 'wouter';
import { ArrowRight, Zap, Radio, Shield, Settings, DollarSign, CheckCircle, AlertTriangle, Globe } from 'lucide-react';

const WHY_IPXCOM = [
  '25+ years mission-critical infrastructure',
  'Remote & hostile environment expertise',
  'SCADA + Telecom + Cloud under one roof',
  'Zero-breach operational history',
  'Asset-light, politically insulated delivery model',
  'Proven Team in Venezuela since 2017',
];

const IDEAL_CLIENTS = [
  'Mining operators',
  'EPC contractors',
  'Mineral processors',
  'Logistics & port operators',
  'Government-licensed concessions',
  'International partners needing local execution',
];

const SWEET_SPOT = [
  'SCADA modernization and field telemetry',
  'Power automation and generator control',
  'Telecom backhaul: VSAT, LTE, microwave',
  'IT/OT convergence and cybersecurity',
  'Industrial Strength Solar — 5 kWh to 100 kWh',
];

const SERVICE_PILLARS = [
  {
    icon: Settings,
    color: '#00d9ff',
    title: 'Primary Entry Services',
    items: [
      'SCADA audits and rapid stabilization',
      'Automation retrofits for wells, pipelines, terminals',
      'Remote Operations Center (ROC) enablement',
      'Telemetry, metering, and data integrity',
    ],
  },
  {
    icon: Zap,
    color: '#ffb627',
    title: 'Power & Energy Control',
    items: [
      'Generator automation and load balancing',
      'Gas-to-power SCADA integration',
      'Microgrid control for remote assets',
      'Energy monitoring and optimization',
    ],
  },
  {
    icon: Radio,
    color: '#22c55e',
    title: 'Telecom & Connectivity',
    items: [
      'VSAT and hybrid satellite/cellular networks',
      'Private LTE for fields and terminals',
      'Secure SD-WAN for remote sites',
      'Designed for unreliable environments',
    ],
  },
  {
    icon: Shield,
    color: '#a855f7',
    title: 'Cybersecurity & Compliance',
    items: [
      'OT/ICS hardening and segmentation',
      'Secure remote access for sanctioned regions',
      'SOC/NOC monitoring outside-country',
      'Compliance-driven architecture',
    ],
  },
];

const COMMERCIAL = [
  { label: 'Service contracts', sub: 'No equity exposure' },
  { label: 'Milestone-based payments', sub: 'Aligned to delivery' },
  { label: 'Offshore escrow', sub: 'Third-party payment mechanisms' },
  { label: 'Expandable managed services', sub: 'Scale with minimal capital risk' },
];

const NEXT_STEPS = [
  { num: '01', title: 'Confidential Site Assessment', desc: 'Rapid evaluation of existing SCADA, power, and telecom infrastructure against operational requirements.' },
  { num: '02', title: 'Pilot SCADA Stabilization', desc: 'Targeted stabilization project to demonstrate capability and establish a baseline for the full engagement.' },
  { num: '03', title: '6–12 Month Services Roadmap', desc: 'Phased delivery plan aligned to your operational priorities, budget, and risk tolerance.' },
  { num: '04', title: 'Scale with Minimal Capital Risk', desc: 'Expand managed services incrementally as confidence and operational stability grow.' },
];

const OPERATIONAL_CHALLENGES = [
  'Remote locations',
  'Aging infrastructure',
  'Power instability',
  'Limited visibility',
  'Security and safety risk',
];

const ASSET_TYPES = [
  'Oil & gas fields',
  'Processing plants',
  'Pipelines & terminals',
  'Mines & mineral facilities',
];

export default function IPXVenezuela() {
  return (
    <div className="min-h-screen bg-[#0a0f14]" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── HEADER BAR ── */}
      <div style={{ width: '100%', background: '#000', display: 'flex', alignItems: 'center', padding: '0 clamp(2rem, 8vw, 8rem)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '0.85rem 0' }}>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 3vw, 2.6rem)', fontWeight: 900, color: '#ffffff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>IPX</span>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 3vw, 2.6rem)', fontWeight: 900, color: '#cf4520', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Venezuela</span>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ minHeight: 540, background: 'linear-gradient(135deg, #0a0f14 0%, #0f1a10 50%, #0a0f14 100%)' }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #cf4520 0%, transparent 60%), radial-gradient(circle at 80% 30%, #00d9ff 0%, transparent 50%)' }} />
        <div className="container relative z-10 pt-20 pb-16">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(207,69,32,0.4)', background: 'rgba(207,69,32,0.07)', padding: '0.3rem 0.9rem', marginBottom: '1.5rem' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#cf4520', display: 'inline-block' }} />
            <span style={{ color: '#cf4520', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>IPXCOM · VENEZUELA ENTRY STRATEGY · SINCE 2017</span>
          </div>

          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2rem, 4.5vw, 3.6rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1rem', maxWidth: 760 }}>
            Sanctions-Resilient<br />
            <span style={{ color: '#cf4520' }}>SCADA, Power &</span><br />
            <span style={{ color: '#00d9ff' }}>Telecom Enablement</span>
          </h1>

          <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.8, maxWidth: 640, marginBottom: '1rem' }}>
            Venezuela holds world-class hydrocarbon assets with severely degraded infrastructure. Immediate needs exist across SCADA, power, telecom, and automation — creating a high-demand environment for IPXCOM's proven capabilities.
          </p>
          <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.75, maxWidth: 640, marginBottom: '2.5rem' }}>
            <strong style={{ color: '#ffffff' }}>IPXCOM has worked in the field in Venezuela since 2017.</strong> Our asset-light, politically insulated delivery model is purpose-built for high-risk, high-reward environments.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/contact">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#cf4520', color: '#ffffff', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.85rem 1.75rem', textDecoration: 'none', cursor: 'pointer' }}>
                Request Confidential Assessment →
              </span>
            </Link>
            <Link href="/contact">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.4)', color: '#00d9ff', background: 'transparent', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.05em', padding: '0.85rem 1.75rem', textDecoration: 'none', cursor: 'pointer' }}>
                Talk to an Engineer
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── OPERATIONAL REALITY ── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#cf4520', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// OPERATIONAL REALITY</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '3rem', lineHeight: 1.15 }}>
            Why Venezuela — <span style={{ color: '#cf4520' }}>The Challenge</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Operational gaps */}
            <div style={{ background: '#0a0f14', border: '1px solid rgba(207,69,32,0.2)', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <AlertTriangle className="w-5 h-5" style={{ color: '#cf4520' }} />
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0 }}>Infrastructure Gaps</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {['World-class hydrocarbon assets with degraded infrastructure', 'Severe SCADA, power, telecom, and automation gaps', 'Immediate need for brownfield rehabilitation', 'High political risk requires low-ownership entry models'].map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <span style={{ width: 6, height: 6, background: '#cf4520', borderRadius: '50%', flexShrink: 0, marginTop: '0.45rem' }} />
                    <span style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.6 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ideal clients */}
            <div style={{ background: '#0a0f14', border: '1px solid rgba(0,217,255,0.15)', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <Globe className="w-5 h-5" style={{ color: '#00d9ff' }} />
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0 }}>Ideal Clients</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {IDEAL_CLIENTS.map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: '#00d9ff' }} />
                    <span style={{ color: '#e2e8f0', fontSize: '0.875rem' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Why IPXCOM */}
            <div style={{ background: '#0a0f14', border: '1px solid rgba(0,217,255,0.15)', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <CheckCircle className="w-5 h-5" style={{ color: '#00d9ff' }} />
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0 }}>Why IPXCOM</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {WHY_IPXCOM.map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <span style={{ width: 6, height: 6, background: '#00d9ff', borderRadius: '50%', flexShrink: 0, marginTop: '0.45rem' }} />
                    <span style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.6 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── SWEET SPOT ── */}
      <section style={{ background: '#060a0f', padding: '5rem 0', borderTop: '1px solid rgba(0,217,255,0.08)' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// IPXCOM SWEET SPOT</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '3rem', lineHeight: 1.15 }}>
            Where IPXCOM <span style={{ color: '#00d9ff' }}>Delivers Value</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.75rem' }}>
            {SWEET_SPOT.map((item, i) => (
              <div key={item} style={{ background: '#0d1520', border: '1px solid rgba(0,217,255,0.12)', padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.65rem', color: '#00d9ff', fontWeight: 700, minWidth: 24, paddingTop: '0.1rem' }}>{String(i + 1).padStart(2, '0')}</span>
                <span style={{ color: '#e2e8f0', fontSize: '0.875rem', lineHeight: 1.55 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE PILLARS ── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// SERVICE CAPABILITIES</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '3rem', lineHeight: 1.15 }}>
            Four Integrated <span style={{ color: '#00d9ff' }}>Service Pillars</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {SERVICE_PILLARS.map(({ icon: Icon, color, title, items }) => (
              <div key={title} style={{ background: '#0a0f14', border: `1px solid ${color}25`, padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <Icon style={{ color, width: 20, height: 20 }} />
                  <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.05em', textTransform: 'uppercase', margin: 0 }}>{title}</h3>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {items.map(item => (
                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <span style={{ width: 5, height: 5, background: color, borderRadius: '50%', flexShrink: 0, marginTop: '0.45rem' }} />
                      <span style={{ color: '#94a3b8', fontSize: '0.83rem', lineHeight: 1.6 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMERCIAL STRUCTURE ── */}
      <section style={{ background: '#060a0f', padding: '5rem 0', borderTop: '1px solid rgba(0,217,255,0.08)' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// COMMERCIAL STRUCTURE</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '3rem', lineHeight: 1.15 }}>
            Structured for <span style={{ color: '#00d9ff' }}>Minimal Risk</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {COMMERCIAL.map(({ label, sub }, i) => (
              <div key={label} style={{ background: '#0d1520', border: '1px solid rgba(0,217,255,0.12)', padding: '1.5rem' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.6rem', color: '#00d9ff', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>0{i + 1}</div>
                <div style={{ color: '#ffffff', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.3rem' }}>{label}</div>
                <div style={{ color: '#475569', fontSize: '0.78rem', fontFamily: "'Fira Code', monospace" }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUMMARY ── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// ONE INTEGRATED PLATFORM</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '1rem', lineHeight: 1.15 }}>
            Enabling Reliable Operations Across<br /><span style={{ color: '#00d9ff' }}>Oil, Gas & Mineral Assets</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', maxWidth: 680, marginBottom: '3rem', lineHeight: 1.75 }}>
            Natural resource value is unlocked only when operations are connected, powered, and controlled. Whether in oil & gas fields, processing plants, pipelines, terminals, mines, or mineral facilities — the operational challenges are the same.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
            <div>
              <div style={{ fontFamily: "'Fira Code', monospace", color: '#cf4520', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Asset Types Served</div>
              {ASSET_TYPES.map(a => (
                <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                  <span style={{ width: 5, height: 5, background: '#cf4520', borderRadius: '50%' }} />
                  <span style={{ color: '#e2e8f0', fontSize: '0.875rem' }}>{a}</span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontFamily: "'Fira Code', monospace", color: '#cf4520', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Operational Challenges IPXCOM Solves</div>
              {OPERATIONAL_CHALLENGES.map(c => (
                <div key={c} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                  <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: '#00d9ff' }} />
                  <span style={{ color: '#e2e8f0', fontSize: '0.875rem' }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NEXT STEPS ── */}
      <section style={{ background: '#060a0f', padding: '5rem 0', borderTop: '1px solid rgba(0,217,255,0.08)' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// NEXT STEPS</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '3rem', lineHeight: 1.15 }}>
            How We <span style={{ color: '#00d9ff' }}>Engage</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
            {NEXT_STEPS.map(({ num, title, desc }) => (
              <div key={num} style={{ background: '#0d1520', border: '1px solid rgba(0,217,255,0.12)', padding: '1.75rem' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.5rem', fontWeight: 900, color: 'rgba(0,217,255,0.15)', marginBottom: '0.75rem' }}>{num}</div>
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.83rem', lineHeight: 1.65, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '2rem' }}>All engagements begin with a confidential consultation. IPXCOM responds within 24 hours.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#cf4520', color: '#ffffff', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.9rem 2rem', textDecoration: 'none', cursor: 'pointer' }}>
                  Request Confidential Assessment <ArrowRight style={{ width: 16, height: 16 }} />
                </span>
              </Link>
              <Link href="/contact">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.4)', color: '#00d9ff', background: 'transparent', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.05em', padding: '0.9rem 2rem', textDecoration: 'none', cursor: 'pointer' }}>
                  Talk to an Engineer
                </span>
              </Link>
            </div>
            <p style={{ color: '#475569', fontSize: '0.8rem', marginTop: '1.5rem' }}>
              EMAIL: Sales@ipxcom.com &nbsp;·&nbsp; PHONE: +1 (713) 357-5600
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
