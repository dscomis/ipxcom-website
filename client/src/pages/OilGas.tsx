import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const IMG_HERO   = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/sQSoUT4NleXQ_c360d15d.jpg';
const IMG_SCADA  = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/aZLFFBK0P0vD_b907e6ab.jpg';
const IMG_OILGAS = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_dzPu7i_image_54f2d22a.png';

const SERVICES = [
  'Cyber Security and Networks',
  'RIG Site COMS Packages',
  'VOIP & Business Phone Systems',
  'Internet of Things — LoRa WAN and 802.11 Wireless Networks',
  'Motorola UHF / VHF Radio Networks',
  'Starlink & Mobile Phone Solutions',
  'Gateways for Long Distance, Cell, PSTN, Fax, SMS Messaging',
  'Security Camera Solutions',
  'Video Conferencing',
  'Low Cost SCADA Services',
  'Telemedicine',
  'Solar and Generator Power Solutions',
];

const CHALLENGES = [
  { label: 'Tight Schedules', desc: 'Exploratory wells, seismic programs, and pipeline projects demand rapid mobilisation with zero tolerance for delays.' },
  { label: 'Short & Long-Term Deployments', desc: 'Infrastructure must scale from a 90-day seismic campaign to a decade-long production facility with equal reliability.' },
  { label: 'Large Crew Support', desc: 'Field camps of 50–500+ workers require enterprise-grade voice, data, and safety communications 24/7.' },
  { label: 'Network Segregation', desc: 'Contractor and public networks must remain isolated from production and SCADA systems at all times.' },
  { label: 'Safety & 100% Uptime', desc: 'Emergency communications, wellhead monitoring, and safety systems cannot tolerate downtime under any conditions.' },
];

const DECISION_SUPPORT = [
  {
    title: 'Regulatory Readiness',
    desc: 'Maintain version-controlled records aligned with API, ISO, and jurisdictional standards.',
  },
  {
    title: 'Cloud-Based Accessibility',
    desc: 'Access your data anywhere, with zero infrastructure overhead and automatic updates.',
  },
  {
    title: 'Aligned Teams',
    desc: 'Align field and office teams with shared, structured data, reducing redundancy and improving operational efficiency.',
  },
];

export default function OilGas() {
  return (
    <div className="min-h-screen bg-[#0a0f14]" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── FULL-WIDTH HEADER BAR ─────────────────────────────────────────── */}
      <div style={{ width: '100%', background: '#000000', display: 'flex', alignItems: 'center', padding: '0 clamp(2rem, 8vw, 8rem)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '0.85rem 0' }}>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#ffffff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>OIL &amp;</span>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#00d9ff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>GAS SERVICES</span>
        </div>
      </div>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: 580 }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${IMG_HERO}')` }}
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(10,15,20,0.97) 45%, rgba(10,15,20,0.45) 100%)' }} />
        </div>

        <div className="container relative z-10 pt-16 pb-16">
          {/* eyebrow */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.35)', background: 'rgba(0,217,255,0.07)', padding: '0.3rem 0.9rem', marginBottom: '1.5rem' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#00d9ff', display: 'inline-block' }} />
            <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>IPXCOM · OIL &amp; GAS CAPABILITIES</span>
          </div>

          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1rem', maxWidth: 700 }}>
            Decision Support<br />
            <span style={{ color: '#00d9ff' }}>Solutions.</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.8, maxWidth: 600, marginBottom: '1rem' }}>
            IPX Principals are oil and gas executives who understand the workflow cycle of overseas operations. Exploratory wells, seismic programs, pipeline projects, and military projects all share common denominators — and IPX has designed specific solutions for each.
          </p>
          <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.75, maxWidth: 600, marginBottom: '2.5rem' }}>
            <strong style={{ color: '#ffffff' }}>IPX provides extensive communications networks that deliver improved productivity and add value to overseas operations.</strong>
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/contact">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#0a0f14', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.85rem 1.75rem', textDecoration: 'none', cursor: 'pointer' }}>
                Request Consultation →
              </span>
            </Link>
            <Link href="/contact">
              <Button variant="outline" style={{ border: '1px solid rgba(0,217,255,0.5)', color: '#00d9ff', background: 'transparent', fontWeight: 600, letterSpacing: '0.05em', padding: '0.85rem 1.75rem' }}>
                Talk to an Engineer
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── OPERATIONAL CHALLENGES ───────────────────────────────────────── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// OPERATIONAL REQUIREMENTS</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.8vw, 2.4rem)', fontWeight: 900, color: '#ffffff', marginBottom: '0.75rem', lineHeight: 1.15 }}>
            Common Denominators Across<br />
            <span style={{ color: '#00d9ff' }}>Every Field Operation</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '3rem', maxWidth: 680 }}>
            Whether it's an exploratory well in West Africa, a seismic program in the Caspian, or a pipeline project in the Middle East — every operation shares the same critical requirements.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {CHALLENGES.map(({ label, desc }) => (
              <div key={label} style={{ background: '#0a0f14', border: '1px solid rgba(0,217,255,0.15)', padding: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
                  <span style={{ width: 8, height: 8, background: '#00d9ff', display: 'inline-block', flexShrink: 0 }} />
                  <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</h3>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OIL & GAS APPLICATIONS ───────────────────────────────────────── */}
      <section style={{ background: '#0a0f14', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// OIL &amp; GAS APPLICATIONS</div>
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '1.25rem', lineHeight: 1.15 }}>
                Proven Applications &amp;<br /><span style={{ color: '#00d9ff' }}>Field Infrastructure</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Gone are the days of snail mail and dial-up connectivity. New applications deliver daily reports and provide operational meetings in Field HQ and Field Office environments. Real-time applications are now available to all users linked to the Wide Area Network.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                Improved communication has enabled faster decision-making, increased collaboration between geographically dispersed experts, and remote monitoring of operations — providing real-time data to ensure safety and efficiency in the remote office environment.
              </p>

              <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>IPX OFFERS PROVEN APPLICATIONS INCLUDING:</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {SERVICES.map((svc, i) => (
                  <div key={svc} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.6rem', color: '#00d9ff', fontWeight: 700, minWidth: 24, paddingTop: '0.15rem' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span style={{ color: '#e2e8f0', fontSize: '0.82rem', lineHeight: 1.55 }}>{svc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <img
                src={IMG_OILGAS}
                alt="IPXCOM Oil & Gas Field Operations"
                style={{ width: '100%', height: 360, objectFit: 'cover', display: 'block', border: '1px solid rgba(0,217,255,0.15)', marginBottom: '1rem' }}
              />
              {/* Key stat strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: '1px solid rgba(0,217,255,0.15)', background: '#0f1419' }}>
                {[
                  { n: '25+', sub: 'Years in Oil & Gas' },
                  { n: '125+', sub: 'Tower Sites Deployed' },
                  { n: '90+', sub: 'Countries Served' },
                ].map(({ n, sub }, i) => (
                  <div key={sub} style={{ textAlign: 'center', padding: '1rem', borderRight: i < 2 ? '1px solid rgba(0,217,255,0.12)' : 'none' }}>
                    <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.4rem', fontWeight: 700, color: '#00d9ff' }}>{n}</div>
                    <div style={{ color: '#64748b', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.2rem' }}>{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DECISION SUPPORT SOLUTIONS ───────────────────────────────────── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// DECISION SUPPORT</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '0.5rem', lineHeight: 1.15 }}>
            Oil &amp; Gas Decision Support<br /><span style={{ color: '#00d9ff' }}>Solutions</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '3rem', maxWidth: 680 }}>
            Rather than being forced to travel to remote locations to make high-level decisions, management is increasingly conducted via specialised applications provided by IPX. Experts oversee many different operations and use their experience to improve productivity across the board.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '2rem' }}>
                {DECISION_SUPPORT.map(({ title, desc }) => (
                  <div key={title} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', background: '#0a0f14', border: '1px solid rgba(0,217,255,0.12)', padding: '1.5rem' }}>
                    <span style={{ width: 10, height: 10, background: '#00d9ff', display: 'inline-block', flexShrink: 0, marginTop: '0.3rem' }} />
                    <div>
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</div>
                      <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.7 }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: 'rgba(0,217,255,0.06)', border: '1px solid rgba(0,217,255,0.25)', padding: '1.25rem 1.75rem', color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.75 }}>
                <strong style={{ color: '#ffffff' }}>Applications delivered include</strong> field reporting, operational dashboards, remote SCADA monitoring, video conferencing, and real-time safety telemetry — all accessible from any device, anywhere in the world.
              </div>
            </div>

            <div>
              <img
                src={IMG_SCADA}
                alt="SCADA Control Room — Oil & Gas Operations"
                style={{ width: '100%', height: 380, objectFit: 'cover', display: 'block', border: '1px solid rgba(0,217,255,0.15)' }}
              />
              <div style={{ marginTop: '0.75rem', fontFamily: "'Fira Code', monospace", color: '#475569', fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                SCADA CONTROL ROOM · REAL-TIME MONITORING
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ── CRITICAL PATH SOFTWARE ──────────────────────────────────────── */}
      <section style={{ background: '#06090d', padding: '5rem 0', borderTop: '1px solid rgba(0,217,255,0.1)' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// CRITICAL PATH SOFTWARE</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3vw, 2.6rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.15, marginBottom: '0.75rem' }}>
            IPXCOM Manages This<br /><span style={{ color: '#00d9ff' }}>Critical Path Software</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.75, maxWidth: 680, marginBottom: '2.5rem' }}>
            From well data lifecycle to lease management, IPXCOM deploys, integrates, and supports the full stack of upstream oil and gas software — keeping field and office teams aligned on a single, cloud-accessible platform.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', border: '1px solid rgba(0,217,255,0.12)', marginBottom: '2.5rem' }}>
            <div style={{ borderRight: '1px solid rgba(0,217,255,0.12)' }}>
              {[
                'Well Data Lifecycle',
                'Well Data Management',
                'Rig Scheduling',
                'Well Reliability',
                'Downtime Analysis',
                'Well Integrity',
                'Risk Monitoring',
                'Frac Stage Tracking',
                'Flow Optimization Model',
                'Real-time, Directional Data Exchange',
                'Equipment Tracking',
              ].map((item, i) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.85rem 1.5rem', borderBottom: i < 10 ? '1px solid rgba(0,217,255,0.07)' : 'none', background: i % 2 === 0 ? 'rgba(0,217,255,0.02)' : 'transparent' }}>
                  <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', minWidth: 28, opacity: 0.6 }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ color: '#e2e8f0', fontSize: '0.88rem', fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
            <div>
              {[
                'Water Use Tracking',
                'Mobile Water Management',
                'Dashboards — Clear Actionable Views',
                'Production Data Lifecycle',
                'Production Reporting',
                'Mobile Production Data',
                'Field Activity Reporting',
                'Land Data Management',
                'Lease Management',
                'Geospatial Visualization',
                'Land Broker',
                'Leasing Workflow Tracking',
              ].map((item, i) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.85rem 1.5rem', borderBottom: i < 11 ? '1px solid rgba(0,217,255,0.07)' : 'none', background: i % 2 === 0 ? 'rgba(0,217,255,0.02)' : 'transparent' }}>
                  <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', minWidth: 28, opacity: 0.6 }}>{String(i + 12).padStart(2, '0')}</span>
                  <span style={{ color: '#e2e8f0', fontSize: '0.88rem', fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              { title: 'Regulatory Readiness', body: 'Maintain version-controlled records aligned with API, ISO, and jurisdictional standards.' },
              { title: 'Cloud-Based Accessibility', body: 'Access your data anywhere, with zero infrastructure overhead and automatic updates.' },
              { title: 'Aligned Teams', body: 'Align field and office teams with shared, structured data, reducing redundancy and improving operational efficiency.' },
            ].map(({ title, body }) => (
              <div key={title} style={{ background: 'rgba(0,217,255,0.04)', border: '1px solid rgba(0,217,255,0.12)', padding: '1.75rem' }}>
                <div style={{ color: '#00d9ff', fontFamily: "'Orbitron', sans-serif", fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.6rem', letterSpacing: '0.05em' }}>{title}</div>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.7, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRACK RECORD ─────────────────────────────────────────────────── */}
      <section style={{ background: '#0a0f14', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// TRACK RECORD</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '3rem', lineHeight: 1.15 }}>
            Proven in the World's Most<br /><span style={{ color: '#00d9ff' }}>Demanding Environments</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              {
                client: 'Shell / Vivo Energy',
                region: 'Africa — 17 Countries',
                scope: 'Full-Service VSAT connectivity, enterprise network security, project management, installation, and ongoing maintenance across Shell Vivo\'s HQ, depots, and service stations.',
                tags: ['VSAT', 'Network Security', 'Maintenance'],
              },
              {
                client: 'Addax Petroleum',
                region: 'West Africa — 125 Towers',
                scope: '125 tower sites deployed across Nigeria, Gabon, and Congo. End-to-end communications infrastructure for remote oil field operations in challenging terrain.',
                tags: ['Tower Deployment', 'Remote Comms', 'SCADA'],
              },
              {
                client: 'Lambda Energy / Wood Group',
                region: 'Middle East & Caspian',
                scope: 'SCADA sensor networks, RTUs, and field communications equipment for oil & gas production facilities. Explosion-proof and hazardous-area rated hardware sourcing.',
                tags: ['SCADA', 'RTU', 'Hazardous Area'],
              },
            ].map(({ client, region, scope, tags }) => (
              <div key={client} style={{ background: '#0f1419', border: '1px solid rgba(0,217,255,0.12)', padding: '2rem' }}>
                <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{region}</div>
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', marginBottom: '1rem' }}>{client}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{scope}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {tags.map(t => (
                    <span key={t} style={{ background: 'rgba(0,217,255,0.08)', border: '1px solid rgba(0,217,255,0.2)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.08em', padding: '0.2rem 0.6rem' }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ── OIL & GAS CLIENT PORTFOLIO ─────────────────────────────── */}
      <section style={{ background: '#060a0f', padding: '5rem 0', borderTop: '1px solid rgba(0,217,255,0.1)' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// CLIENT PORTFOLIO</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '0.75rem', lineHeight: 1.15 }}>
            Oil &amp; Gas Past Performance
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '3.5rem', maxWidth: 680 }}>
            IPXCOM has delivered communications, SCADA, and infrastructure services to the following operators, majors, and service companies across West Africa and beyond.
          </p>

          {[
            {
              region: 'Gabon',
              clients: [
                { name: 'Shell', note: 'Major international oil major' },
                { name: 'TotalEnergies', note: 'Total / TotalEnergies' },
                { name: 'Eni', note: 'Italian major' },
                { name: 'Gabon Oil Company (GOC)', note: 'National oil company' },
                { name: 'Perenco', note: '' },
                { name: 'Maurel & Prom', note: '' },
                { name: 'VAALCO Energy', note: '' },
                { name: 'Halliburton', note: 'Oilfield services' },
                { name: 'Baker Hughes', note: 'Oilfield services' },
                { name: 'Transocean', note: 'Offshore drilling' },
                { name: 'Olam', note: 'Energy / oil trading' },
                { name: 'Sinopec', note: 'Chinese oil major' },
                { name: 'Addax Petroleum', note: '' },
                { name: 'CGGVeritas', note: '' },
                { name: 'SGS', note: '' },
                { name: 'Noble Energy', note: 'Now part of Chevron' },
              ],
            },
            {
              region: 'Equatorial Guinea',
              clients: [
                { name: 'Marathon Oil', note: '' },
                { name: 'TotalEnergies', note: '' },
                { name: 'GEPetrol', note: 'National oil company of EG' },
                { name: 'Sonagas', note: 'National gas company' },
                { name: 'ExxonMobil / Mobil', note: '' },
                { name: 'Chevron', note: 'Active in Aseng block' },
                { name: 'DHL', note: 'Service / logistics' },
                { name: 'Welltec', note: 'Service / logistics' },
                { name: 'Ophir', note: 'Exploration company' },
                { name: 'BG Group', note: 'Now Shell' },
                { name: 'TechnipFMC', note: 'Subsea / oilfield' },
                { name: 'PetroSA', note: '' },
              ],
            },
            {
              region: 'Nigeria',
              clients: [
                { name: 'Conoil', note: 'Nigerian oil & gas E&P company' },
                { name: 'Trafigura', note: 'Major commodity trader, oil trading in Africa' },
              ],
            },
          ].map(({ region, clients }) => (
            <div key={region} style={{ marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ width: 4, height: 28, background: '#00d9ff', flexShrink: 0 }} />
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: '#00d9ff', textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>{region}</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '0.6rem' }}>
                {clients.map(({ name, note }) => (
                  <div key={name} style={{ background: '#0d1520', border: '1px solid rgba(0,217,255,0.1)', padding: '0.8rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    <span style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.875rem', fontFamily: "'Inter', sans-serif" }}>{name}</span>
                    {note ? <span style={{ color: '#475569', fontSize: '0.72rem', fontFamily: "'Fira Code', monospace" }}>{note}</span> : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}      <section style={{ background: '#0f1419', padding: '5rem 0', textAlign: 'center' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// NEXT STEP</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '1rem' }}>
            Deploy Communications Infrastructure<br />for Your Next Field Operation
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.75, maxWidth: 560, margin: '0 auto 2.5rem' }}>
            Contact IPXCOM for a consultation on your oil &amp; gas communications requirements. Our team responds within 24 hours.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <Link href="/contact">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#0a0f14', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.9rem 2rem', textDecoration: 'none', cursor: 'pointer' }}>
                Request Consultation →
              </span>
            </Link>
            <Link href="/contact">
              <Button variant="outline" style={{ border: '1px solid rgba(0,217,255,0.5)', color: '#00d9ff', background: 'transparent', fontWeight: 600, padding: '0.9rem 2rem' }}>
                Talk to an Engineer
              </Button>
            </Link>
          </div>
          <p style={{ color: '#475569', fontSize: '0.8rem' }}>
            EMAIL: Sales@ipxcom.com &nbsp;·&nbsp; PHONE: +1 (713) 299-9928 &nbsp;·&nbsp; WEB: www.ipxcom.com
          </p>
        </div>
      </section>

    </div>
  );
}
