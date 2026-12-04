import { Link } from 'wouter';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Leaf,
  Network,
  Radio,
  ServerCog,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react';

const DATA_CENTER_VIDEO =
  'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_KNG1Mh_DataCenterRevisedFinal_fd2cc824.mp4';

const surface = '#0a0f14';
const panel = '#0d1520';
const cyan = '#00d9ff';
const amber = '#ffb627';

function ProgramHeader({
  code,
  title,
  accent = cyan,
  meta,
}: {
  code: string;
  title: string;
  accent?: string;
  meta: string;
}) {
  return (
    <div style={{ width: '100%', background: '#000000', padding: '0.75rem clamp(2rem, 8vw, 8rem)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
        <span
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 'clamp(1.45rem, 3.5vw, 3rem)',
            fontWeight: 900,
            color: '#ffffff',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {title}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.4rem', flexWrap: 'wrap' }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            border: `1px solid ${accent}80`,
            background: `${accent}14`,
            padding: '0.2rem 0.6rem',
            color: accent,
            fontFamily: "'Fira Code', monospace",
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.15em',
          }}
        >
          {code}
        </span>
        <span
          style={{
            color: '#94a3b8',
            fontFamily: "'Fira Code', monospace",
            fontSize: '0.7rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          {meta}
        </span>
      </div>
    </div>
  );
}

function Pillar({
  icon: Icon,
  title,
  body,
  items,
  accent,
}: {
  icon: typeof Building2;
  title: string;
  body: string;
  items: string[];
  accent: string;
}) {
  return (
    <div style={{ background: panel, border: `1px solid ${accent}35`, borderTop: `2px solid ${accent}`, padding: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.8rem' }}>
        <Icon size={19} style={{ color: accent }} />
        <h3 style={{ fontFamily: "'Orbitron', sans-serif", color: '#ffffff', fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0 }}>
          {title}
        </h3>
      </div>
      <p style={{ color: '#cbd5e1', fontSize: '0.86rem', lineHeight: 1.7, margin: '0 0 1rem' }}>{body}</p>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        {items.map((item) => (
          <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: '#94a3b8', fontSize: '0.78rem', lineHeight: 1.55 }}>
            <CheckCircle2 size={13} style={{ color: accent, flexShrink: 0, marginTop: '0.12rem' }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function VenezuelaProgram() {
  const serviceRows = [
    {
      icon: Cpu,
      title: 'SCADA & Field Control',
      body: 'Audits, rapid stabilization, telemetry, metering, data integrity, automation retrofits, and ROC enablement for wells, pipelines, terminals, and mineral facilities.',
      items: ['SCADA modernization', 'Field telemetry and metering', 'Remote operations centers'],
      accent: cyan,
    },
    {
      icon: Zap,
      title: 'Power & Energy Control',
      body: 'Generator automation, load balancing, gas-to-power SCADA, microgrid control, industrial solar, and energy monitoring for unreliable environments.',
      items: ['Generator automation', 'Gas-to-power integration', 'Remote-asset microgrids'],
      accent: amber,
    },
    {
      icon: Radio,
      title: 'Telecom & Connectivity',
      body: 'Hybrid satellite and cellular networks that keep remote assets visible and connected when terrestrial infrastructure is unreliable.',
      items: ['VSAT and hybrid satellite/cellular', 'Private LTE and microwave', 'Secure SD-WAN for remote sites'],
      accent: '#22c55e',
    },
    {
      icon: ShieldCheck,
      title: 'OT / ICS Security',
      body: 'Segmentation, secure remote access, SOC/NOC monitoring, IT/OT convergence, and cloud/data integration built around operational continuity.',
      items: ['OT/ICS hardening', 'Secure access and segmentation', 'SOC/NOC and cloud integration'],
      accent: '#a855f7',
    },
  ];

  return (
    <section id="ipx-03" style={{ background: '#070d12', borderTop: `1px solid ${amber}25` }}>
      <ProgramHeader code="IPX-03" title="IPX VENEZUELA" accent={amber} meta="Oil · Gas · Minerals · SCADA · Power · Telecom · Since 2017" />
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(3rem, 6vw, 5rem) clamp(2rem, 8vw, 8rem)' }}>
        <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: '4rem', alignItems: 'start' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', border: `1px solid ${amber}55`, background: `${amber}12`, padding: '0.35rem 0.9rem', marginBottom: '1.4rem' }}>
              <div style={{ width: 5, height: 5, background: amber, borderRadius: '50%' }} />
              <span style={{ color: amber, fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>VENEZUELA ENTRY STRATEGY</span>
            </div>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', margin: '0 0 1.25rem' }}>
              Operational in Venezuela.<br /><span style={{ color: amber }}>Since 2017.</span>
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.85, margin: '0 0 1rem' }}>
              Venezuela combines world-class oil, gas, and mineral assets with severe SCADA, power, telecom, and automation gaps. IPXCOM brings a low-ownership, field-oriented delivery model for brownfield rehabilitation and reliable operations.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.8, margin: '0 0 1.75rem' }}>
              IPXCOM has worked in the field in Venezuela since 2017, supported by a three-person local support team. The public program is designed for mining operators, EPC contractors, mineral processors, logistics and port operators, licensed concessions, and international partners needing local execution.
            </p>
            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
              <Link href="/ipx-venezuela" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: amber, color: '#070d12', fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '0.85rem 1.4rem', textDecoration: 'none' }}>
                View Venezuela Profile <ArrowRight size={14} />
              </Link>
              <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: `1px solid ${cyan}55`, color: cyan, fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '0.85rem 1.4rem', textDecoration: 'none' }}>
                Confidential Assessment
              </Link>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: `1px solid ${amber}30`, background: surface }}>
              {[
                { value: '2017', label: 'Field entry' },
                { value: '03', label: 'Local support team' },
                { value: '6–12 mo', label: 'Roadmap horizon' },
              ].map(({ value, label }, index) => (
                <div key={label} style={{ textAlign: 'center', padding: '1rem 0.5rem', borderRight: index < 2 ? `1px solid ${amber}18` : 'none' }}>
                  <div style={{ color: amber, fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1rem, 2vw, 1.35rem)', fontWeight: 700 }}>{value}</div>
                  <div style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '0.3rem' }}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: `${amber}08`, border: `1px solid ${amber}30`, padding: '1.25rem' }}>
              <div style={{ color: amber, fontFamily: "'Fira Code', monospace", fontSize: '0.63rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.7rem' }}>ENTRY PATH</div>
              <div style={{ display: 'grid', gap: '0.6rem' }}>
                {['Confidential site assessment', 'Pilot SCADA stabilization', '6–12 month services roadmap', 'Scale with minimal capital risk'].map((step, index) => (
                  <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', color: '#e2e8f0', fontSize: '0.82rem' }}>
                    <span style={{ color: amber, fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', minWidth: 22 }}>{String(index + 1).padStart(2, '0')}</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: '3rem', fontFamily: "'Fira Code', monospace", color: cyan, fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.15rem' }}>// INTEGRATED ENABLEMENT STACK</div>
        <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {serviceRows.map((row) => (
            <Pillar key={row.title} {...row} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function DataCenterProgram() {
  const pillars = [
    {
      icon: Truck,
      title: 'Supply Chain',
      body: 'Procurement, staging, logistics, vendor coordination, and lifecycle support keep mission-critical equipment moving on the delivery schedule.',
      items: ['Strategic procurement', 'Phased staging and delivery', 'Lifecycle and spare-parts planning'],
      accent: cyan,
    },
    {
      icon: Leaf,
      title: 'Green Buildings',
      body: 'SIP rapid-build shells, efficient envelopes, and sustainability planning create a faster path to resilient edge and campus infrastructure.',
      items: ['SIP / rapid-build construction', 'Low-power-by-design architecture', 'LEED Gold target — not certification'],
      accent: '#22c55e',
    },
    {
      icon: Zap,
      title: 'Power',
      body: 'IPXCOM integrates generator, solar, battery, microgrid, control, and resilience layers so compute stays available in demanding locations.',
      items: ['Solar and battery storage', 'Generator and microgrid control', 'Resilience and energy visibility'],
      accent: amber,
    },
  ];

  return (
    <section id="ipx-04" style={{ background: '#071019', borderTop: `1px solid ${cyan}25` }}>
      <ProgramHeader code="IPX-04" title="IPXCOM DATA CENTER SERVICES" meta="Proposed Louisiana development · Supply Chain · Green Buildings · Power" />
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(3rem, 6vw, 5rem) clamp(2rem, 8vw, 8rem)' }}>
        <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', border: `1px solid ${cyan}55`, background: `${cyan}10`, padding: '0.35rem 0.9rem', marginBottom: '1.4rem' }}>
              <ServerCog size={14} style={{ color: cyan }} />
              <span style={{ color: cyan, fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase' }}>PROPOSED DEVELOPMENT · LOUISIANA</span>
            </div>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', margin: '0 0 1.25rem' }}>
              Power the compute.<br /><span style={{ color: cyan }}>Control the site.</span>
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.85, margin: '0 0 1rem' }}>
              IPXCOM Data Center Services coordinates the operational backbone for proposed data-center developments: site and resource coordination, technology and engineering integration, commercial coordination, procurement, and phased delivery.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.8, margin: '0 0 1.75rem' }}>
              The Louisiana campus is presented as a concept and planning direction, not an operating or financed campus. Public scope stays focused on the systems IPXCOM can integrate across supply chain, green buildings, power, cooling, connectivity, and remote operations.
            </p>
            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
              <Link href="/spartan-mock" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: cyan, color: '#071019', fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '0.85rem 1.4rem', textDecoration: 'none' }}>
                Explore Green Data Centers <ArrowRight size={14} />
              </Link>
              <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: `1px solid ${cyan}55`, color: cyan, fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '0.85rem 1.4rem', textDecoration: 'none' }}>
                Scope a Development
              </Link>
            </div>
          </div>
          <div style={{ background: '#02070b', border: `1px solid ${cyan}30`, padding: '0.65rem' }}>
            <video autoPlay muted loop playsInline preload="metadata" style={{ width: '100%', display: 'block', aspectRatio: '16 / 10', objectFit: 'cover', background: '#02070b' }} aria-label="Concept animation for a proposed IPXCOM data center development">
              <source src={DATA_CENTER_VIDEO} type="video/mp4" />
            </video>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', padding: '0.75rem 0.4rem 0.2rem' }}>
              <span style={{ color: cyan, fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Concept illustration</span>
              <span style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Planning direction · October 2026</span>
            </div>
          </div>
        </div>
        <div style={{ marginTop: '3rem', fontFamily: "'Fira Code', monospace", color: cyan, fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.15rem' }}>// THREE INTEGRATED DELIVERY PILLARS</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {pillars.map((pillar) => (
            <Pillar key={pillar.title} {...pillar} />
          ))}
        </div>
        <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1rem' }}>
          <div style={{ background: panel, border: `1px solid ${cyan}24`, padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.7rem' }}>
              <Network size={17} style={{ color: cyan }} />
              <h3 style={{ fontFamily: "'Orbitron', sans-serif", color: '#ffffff', fontSize: '0.82rem', letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0 }}>Integrated by design</h3>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.7, margin: 0 }}>
              Technology, power, cooling, connectivity, SCADA, and remote operations are planned as one operating system rather than disconnected construction packages.
            </p>
          </div>
          <div style={{ background: `${amber}08`, border: `1px solid ${amber}30`, padding: '1.25rem' }}>
            <div style={{ color: amber, fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '0.65rem' }}>FIELD DEPLOYMENT PROOF</div>
            <p style={{ color: '#e2e8f0', fontSize: '0.82rem', lineHeight: 1.65, margin: '0 0 0.55rem' }}>100 tower upgrades · zero incidents · Ericsson / Bechtel</p>
            <Link href="/supply-chain#towers" style={{ color: amber, fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>View deployment capability <ArrowRight size={11} style={{ verticalAlign: 'middle' }} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
