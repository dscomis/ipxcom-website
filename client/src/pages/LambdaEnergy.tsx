import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const IMG_SCADA   = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/aZLFFBK0P0vD_b907e6ab.jpg';
const IMG_OILRIG  = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/sQSoUT4NleXQ_c360d15d.jpg';
const IMG_OILGAS  = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/oilgas-hero-9T8NdjQ3tx7Cm7TexkHk7Y.webp';

export default function LambdaEnergy() {
  return (
    <div style={{ background: '#06090d', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", minHeight: '100vh' }}>
      <Navigation />

      {/* ── HERO ── */}
      <section style={{ position: 'relative', minHeight: 520, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <img src={IMG_OILGAS} alt="Lambda Energy Field Operations"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(6,9,13,0.97) 45%, rgba(6,9,13,0.5) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, padding: 'clamp(6rem, 10vw, 9rem) clamp(2rem, 8vw, 8rem) clamp(3rem, 5vw, 5rem)', maxWidth: 1280, margin: '0 auto', width: '100%' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', border: '1px solid rgba(255,182,39,0.4)', background: 'rgba(255,182,39,0.07)', padding: '0.35rem 0.9rem', marginBottom: '1.5rem' }}>
            <div style={{ width: 5, height: 5, background: '#ffb627', borderRadius: '50%' }} />
            <span style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>LAMBDA ENERGY · MICHIGAN · HOUSTON · TRAVERSE CITY</span>
          </div>
          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2rem, 4.5vw, 3.8rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1.25rem', maxWidth: 700 }}>
            IPXCOM Completes<br />
            <span style={{ color: '#ffb627' }}>Merit Energy → Lambda.</span><br />
            Software. Data. Infrastructure.
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 600, marginBottom: '1.25rem' }}>
            IPXCOM was hired to complete the transaction sale of Merit Assets to Lambda — including all software, data, field systems, and network infrastructure across Michigan, Houston, and Traverse City.
          </p>

          {/* Two-column action items from deck */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem', maxWidth: 760 }}>
            <div>
              <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>LAMBDA ACTION ITEMS</div>
              {[
                'New Lambda VMware Server — Houston data loaded, Lambda PDC ready to execute',
                'Unitrends Enterprise Backup Appliance — replacing Commvault, all critical servers protected',
                'Repurchase all Microsoft software — servers, desktops, and laptops',
                'Remote Management Software loaded on all Merit PCs transferring to Lambda domain',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: '#ffb627', fontSize: '0.7rem', flexShrink: 0, marginTop: '0.15rem' }}>›</span>
                  <span style={{ color: '#cbd5e1', fontSize: '0.82rem', lineHeight: 1.55 }}>{item}</span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>SOFTWARE &amp; FIELD SYSTEMS</div>
              {[
                'Legal transfer of all Merit software and field systems to Lambda',
                'Wells &amp; Plants, Custom Reports, Monitored Wells',
                'Flow Measurement Systems (FMS), Well Data, Petrophysics',
                'SCADA Reporting built from scratch — legacy meters to online reports',
                'File Systems created online — all field and technical documents',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: '#ffb627', fontSize: '0.7rem', flexShrink: 0, marginTop: '0.15rem' }}>›</span>
                  <span style={{ color: '#cbd5e1', fontSize: '0.82rem', lineHeight: 1.55 }} dangerouslySetInnerHTML={{ __html: item }} />
                </div>
              ))}
            </div>
          </div>

          {/* VPN / Network conversion */}
          <div style={{ background: 'rgba(255,182,39,0.06)', border: '1px solid rgba(255,182,39,0.2)', padding: '0.9rem 1.25rem', marginBottom: '2rem', maxWidth: 760 }}>
            <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>NETWORK CONVERSION &amp; VPN</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 2rem' }}>
              {[
                'VPN: MI Field → Houston Software',
                'VPN: MI Field → Houston Lambda Offices',
                'VPN: MI Field → Traverse City Lambda Offices',
                'Fiber Install — Kalkaska, Michigan',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ width: 4, height: 4, background: '#ffb627', display: 'inline-block', flexShrink: 0 }} />
                  <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#scada" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#ffb627', color: '#06090d', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.85rem 1.75rem', textDecoration: 'none' }}>
              OG-SCADA™ System →
            </a>
            <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(255,182,39,0.35)', color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.85rem 1.75rem', textDecoration: 'none' }}>
              Talk to an Engineer
            </Link>
          </div>
        </div>
      </section>

      {/* ── STAT STRIP ── */}
      <div style={{ background: '#000000', borderTop: '1px solid rgba(255,182,39,0.2)', borderBottom: '1px solid rgba(255,182,39,0.2)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
          {[
            { v: 'Merit → Lambda', l: 'Full Conversion', s: 'Michigan Operations' },
            { v: 'Houston', l: 'New Office Build-Out', s: 'IT & Comms Infrastructure' },
            { v: 'Amoco Era', l: 'Legacy Plant Upgrades', s: 'Converted to Modern OT' },
            { v: 'OG-SCADA™', l: 'Proprietary Platform', s: 'AWS Cloud Integration' },
            { v: '99.9%', l: 'Uptime SLA', s: 'Multi-Region Redundancy' },
          ].map(({ v, l, s }, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '1.5rem 1rem', borderRight: i < 4 ? '1px solid rgba(255,182,39,0.1)' : 'none' }}>
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(0.85rem, 1.5vw, 1.1rem)', fontWeight: 700, color: '#ffb627', marginBottom: '0.3rem' }}>{v}</div>
              <div style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.2rem' }}>{l}</div>
              <div style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.1em' }}>{s}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MERIT TO LAMBDA CONVERSION ── */}
      <section style={{ padding: 'clamp(4rem, 7vw, 6rem) clamp(2rem, 8vw, 8rem)', background: '#06090d' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>

          {/* Overview */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start', marginBottom: '4rem' }}>
            <div>
              <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// OVERVIEW · END-TO-END TRANSITION</div>
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.8vw, 2.4rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.2, marginBottom: '1.25rem' }}>
                Converting Merit Energy<br /><span style={{ color: '#ffb627' }}>to Lambda Energy</span>
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.85, marginBottom: '1rem' }}>
                Following the acquisition of Merit Energy assets, IPXCOM was engaged to execute the end-to-end transfer of data, systems, personnel infrastructure, and communications platforms into a new operational environment under Lambda Energy.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                This effort extended beyond a standard IT migration. It required maintaining uninterrupted oil and gas operations, while simultaneously establishing a secure, scalable, and fully independent technology architecture — including the rapid deployment of a new Houston-based headquarters.
              </p>
              <div style={{ background: '#0a0f14', border: '1px solid rgba(255,182,39,0.25)', borderLeft: '3px solid #ffb627', padding: '1.25rem 1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>MISSION-CRITICAL OBJECTIVE</div>
                <p style={{ color: '#e2e8f0', fontSize: '0.92rem', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>
                  "Ensure zero operational disruption while transferring full control of all technology systems from legacy ownership to Lambda Energy — on schedule."
                </p>
              </div>
              <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.75 }}>
                This included field production systems, SCADA networks, corporate IT platforms, and communications infrastructure.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <img src={IMG_OILRIG} alt="Michigan Gas Field Operations"
                style={{ width: '100%', height: 300, objectFit: 'cover', border: '1px solid rgba(255,182,39,0.15)' }} />
              {/* Outcome strip */}
              <div style={{ background: '#0a0f14', border: '1px solid rgba(255,182,39,0.2)', padding: '1.5rem' }}>
                <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>OUTCOME ACHIEVED</div>
                {[
                  'Zero disruption to field operations',
                  'Full transfer of data and system ownership',
                  'Secure, modernized network infrastructure',
                  'Rapid deployment of Houston operations center',
                  'Long-term scalability and resilience',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.5rem' }}>
                    <span style={{ color: '#ffb627', fontSize: '0.8rem', flexShrink: 0, marginTop: '0.05rem' }}>✓</span>
                    <span style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.55 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 11 Workstreams */}
          <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>// 11 WORKSTREAMS · FULL PROGRAMME SCOPE</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, border: '1px solid rgba(255,182,39,0.15)', marginBottom: '3rem' }}>
            {[
              {
                num: '01', title: 'Operational Continuity',
                sub: 'Day-One Readiness',
                items: ['SCADA systems maintained real-time monitoring', 'Field telemetry and well data uninterrupted', 'Network connectivity across all sites stable', 'User access to critical applications preserved', 'New website created'],
              },
              {
                num: '02', title: 'Data Migration',
                sub: 'Ownership Transfer',
                items: ['SCADA historian and time-series production data', 'Reservoir, geological, and engineering datasets', 'Financial and reporting system data', 'Data integrity and completeness validated', 'Redundant backup and disaster recovery implemented'],
              },
              {
                num: '03', title: 'SCADA & Field Systems',
                sub: 'Reconfiguration',
                items: ['RTUs and PLCs repointed to new control environments', 'IP addressing, routing, and protocols updated', 'Legacy credentials and access certificates replaced', 'Real-time polling, alarms, and control verified'],
              },
              {
                num: '04', title: 'Network Architecture',
                sub: 'Transformation',
                items: ['Segmented networks: SCADA, corporate, guest', 'Secure firewall policies and threat protection', 'Redundant connectivity: fiber, LTE, satellite', 'Centralized routing under Lambda infrastructure'],
              },
              {
                num: '05', title: 'Houston Operations Center',
                sub: 'Deployment',
                items: ['Dual ISP provisioning with failover', 'Enterprise switching and PoE systems', 'VoIP and unified communications platform', 'Secure WiFi and segmented access networks', 'Identity and access management systems'],
              },
              {
                num: '06', title: 'Cybersecurity Hardening',
                sub: 'Zero Trust Implementation',
                items: ['Full credential reset across all systems', 'Endpoint detection and monitoring deployed', 'Network vulnerability assessments and firewall audits', 'Zero Trust principles implemented'],
              },
              {
                num: '07', title: 'Application & Platform',
                sub: 'Integration',
                items: ['Production and reporting platforms integrated with SCADA', 'Financial and operational systems under Lambda control', 'Legacy Merit systems decommissioned', 'Unified, efficient technology stack created'],
              },
              {
                num: '08', title: 'Communications',
                sub: 'Call Center Systems',
                items: ['VoIP-based unified communications', 'Intelligent call routing and support systems', 'Integration with operational workflows', 'Engineered for high availability and scalability'],
              },
              {
                num: '09', title: 'Documentation',
                sub: 'Knowledge Transfer',
                items: ['Detailed network and system architecture diagrams', 'Field connectivity and infrastructure documentation', 'Operational training for Lambda personnel', 'Full internal control — no legacy dependency'],
              },
              {
                num: '10', title: 'Vendor & Carrier',
                sub: 'Transition',
                items: ['ISP and telecom providers transitioned', 'Cellular and IoT connectivity contracts', 'Software licensing and support agreements', 'Full operational independence established'],
              },
              {
                num: '11', title: 'Post-Cutover Monitoring',
                sub: 'Optimization',
                items: ['24×7 monitoring of networks and SCADA systems', 'Performance analytics and reporting', 'Ongoing bandwidth and redundancy optimization', 'Continuous system performance improvement'],
              },
            ].map(({ num, title, sub, items }, i) => (
              <div key={num} style={{
                padding: '1.5rem',
                borderRight: (i % 3 !== 2) ? '1px solid rgba(255,182,39,0.1)' : 'none',
                borderBottom: i < 9 ? '1px solid rgba(255,182,39,0.1)' : 'none',
                background: i % 2 === 0 ? '#0a0f14' : '#06090d',
              }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem', marginBottom: '0.4rem' }}>
                  <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.65rem', color: '#ffb627', fontWeight: 700 }}>{num}</span>
                  <span style={{ color: '#ffffff', fontSize: '0.85rem', fontWeight: 700 }}>{title}</span>
                </div>
                <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.58rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{sub}</div>
                {items.map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', marginBottom: '0.35rem' }}>
                    <span style={{ width: 3, height: 3, background: '#ffb627', display: 'inline-block', flexShrink: 0, marginTop: '0.45rem' }} />
                    <span style={{ color: '#64748b', fontSize: '0.75rem', lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            ))}
            {/* 12th cell — IPXCOM Value */}
            <div style={{ padding: '1.5rem', background: '#000000', border: 'none', borderTop: '1px solid rgba(255,182,39,0.1)' }}>
              <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>IPXCOM VALUE</div>
              <p style={{ color: '#e2e8f0', fontSize: '0.82rem', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '0.75rem' }}>
                "In acquisition environments where operational continuity is non-negotiable, IPXCOM delivers the expertise, discipline, and execution required to transition entire technology ecosystems — securely, efficiently, and without compromise."
              </p>
              {[
                'Execute complex, high-risk technology transitions',
                'Maintain continuous operations in critical industries',
                'Deliver secure, scalable infrastructure under tight timelines',
                'Act as trusted engineering partner at the intersection of IT and OT',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: '#ffb627', fontSize: '0.75rem', flexShrink: 0 }}>›</span>
                  <span style={{ color: '#94a3b8', fontSize: '0.78rem', lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── OG-SCADA SYSTEM ── */}
      <section id="scada" style={{ padding: 'clamp(4rem, 7vw, 6rem) clamp(2rem, 8vw, 8rem)', background: '#080c10', scrollMarginTop: '100px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          {/* Header */}
          <div style={{ background: '#000000', display: 'flex', alignItems: 'center', padding: '0.85rem 2rem', marginBottom: '3rem', marginLeft: '-2rem', marginRight: '-2rem', width: 'calc(100% + 4rem)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.8vw, 2.2rem)', fontWeight: 900, color: '#ffffff', letterSpacing: '0.1em', textTransform: 'uppercase' }}>OG-SCADA™</span>
              <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.8vw, 2.2rem)', fontWeight: 900, color: '#00d9ff', letterSpacing: '0.1em', textTransform: 'uppercase' }}>MONITORING SYSTEM</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start', marginBottom: '3rem' }}>
            <div>
              <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// PHASE 02 · SCADA DEVELOPMENT</div>
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.8vw, 2.4rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.2, marginBottom: '1.25rem' }}>
                IPXCOM Develops<br /><span style={{ color: '#00d9ff' }}>OG-SCADA™</span><br />for Lambda Energy
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.85, marginBottom: '1rem' }}>
                IPXCOM developed OG-SCADA™ from direct field experience in geology, drilling, and production operations. The system manages Michigan's largest oil and gas fields — engineered around how reservoirs, wells, and facilities actually behave, not generic industrial automation.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                <strong style={{ color: '#e2e8f0' }}>Most SCADA deployments monitor equipment. OG-SCADA™ monitors the asset.</strong> The result is operational visibility that engineers trust — not just data technicians collect.
              </p>

              {/* Traditional vs OG-SCADA comparison */}
              <div style={{ border: '1px solid rgba(0,217,255,0.2)', marginBottom: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#0a0f14' }}>
                  <div style={{ padding: '0.75rem 1rem', borderRight: '1px solid rgba(0,217,255,0.15)', color: '#64748b', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Traditional SCADA</div>
                  <div style={{ padding: '0.75rem 1rem', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>OG-SCADA™</div>
                </div>
                {[
                  ['Polling sensors', 'Interpreting production behavior'],
                  ['Device alarms', 'Operational context alerts'],
                  ['Data collection', 'Engineering decision support'],
                  ['Generic dashboards', 'Reservoir-aware visualization'],
                  ['After-the-fact reporting', 'Real-time operational insight'],
                ].map(([old, neo], i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: '1px solid rgba(0,217,255,0.08)' }}>
                    <div style={{ padding: '0.65rem 1rem', color: '#475569', fontSize: '0.82rem', borderRight: '1px solid rgba(0,217,255,0.08)' }}>{old}</div>
                    <div style={{ padding: '0.65rem 1rem', color: '#e2e8f0', fontSize: '0.82rem' }}>{neo}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <img src={IMG_SCADA} alt="OG-SCADA Control Room — Lambda Energy Michigan"
                style={{ width: '100%', height: 280, objectFit: 'cover', border: '1px solid rgba(0,217,255,0.2)' }} />
              {/* 6 key capabilities */}
              <div style={{ background: '#0a0f14', border: '1px solid rgba(0,217,255,0.15)', padding: '1.5rem' }}>
                <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>KEY CAPABILITIES</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {[
                    { label: 'Reservoir-Aware Monitoring', desc: 'Systems designed around formation behavior, not just equipment telemetry' },
                    { label: 'Engineering Decision Support', desc: 'Real-time operational insight, not after-the-fact reporting' },
                    { label: 'Cyber-Secure Architecture', desc: 'Segmented OT networks with ransomware-resistant data flow' },
                    { label: 'Remote Operations Ready', desc: 'Designed for intermittent connectivity and unmanned facilities' },
                    { label: 'Field-to-Cloud Integration', desc: 'Secure transport from field sensors to AWS-hosted analytics' },
                    { label: 'Regulatory Compliance', desc: 'Automated environmental and production reporting' },
                  ].map(({ label, desc }) => (
                    <div key={label} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <span style={{ width: 5, height: 5, background: '#00d9ff', display: 'inline-block', flexShrink: 0, marginTop: '0.4rem' }} />
                      <div>
                        <div style={{ color: '#ffffff', fontSize: '0.82rem', fontWeight: 600 }}>{label}</div>
                        <div style={{ color: '#64748b', fontSize: '0.75rem', lineHeight: 1.5 }}>{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Field Lifecycle */}
          <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>// BUILT AROUND THE FULL FIELD LIFECYCLE</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid rgba(0,217,255,0.15)', marginBottom: '3rem' }}>
            {[
              { phase: 'Exploration & Drilling', items: ['Temporary site connectivity', 'Mud logging & drilling data transport', 'Rig monitoring and reporting'] },
              { phase: 'Completion & Production', items: ['Well performance monitoring', 'Tank and flow tracking', 'Allocation data validation', 'Artificial lift monitoring'] },
              { phase: 'Facilities & Transport', items: ['Compression & equipment monitoring', 'Pipeline telemetry', 'Remote facility automation'] },
              { phase: 'Environmental & Compliance', items: ['Emissions and environmental sensors', 'Inspection documentation', 'Regulatory reporting automation'] },
            ].map(({ phase, items }, i) => (
              <div key={phase} style={{ padding: '1.75rem 1.5rem', borderRight: i < 3 ? '1px solid rgba(0,217,255,0.1)' : 'none', background: i % 2 === 0 ? '#0a0f14' : '#080c10' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.72rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem', lineHeight: 1.3 }}>{phase}</div>
                {items.map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ width: 4, height: 4, background: '#00d9ff', display: 'inline-block', flexShrink: 0, marginTop: '0.4rem' }} />
                    <span style={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.55 }}>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AWS DATABASE & ONLINE REPORTING ── */}
      <section style={{ padding: 'clamp(4rem, 7vw, 6rem) clamp(2rem, 8vw, 8rem)', background: '#06090d' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// PHASE 03 · CLOUD INTEGRATION</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.8vw, 2.4rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.2, marginBottom: '1.5rem' }}>
            Every Field Sensor.<br /><span style={{ color: '#ffb627' }}>AWS Database.</span><br />Online Reporting.
          </h2>

          {/* Data flow diagram */}
          <div style={{ background: '#0a0f14', border: '1px solid rgba(255,182,39,0.2)', padding: '2rem', marginBottom: '3rem' }}>
            <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>INTEGRATED DATA ARCHITECTURE</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              {[
                { label: 'Field Sensors', sub: 'PLCs · RTUs · Meters' },
                { label: 'Secure Transport', sub: 'Encrypted VPN · VSAT' },
                { label: 'Structured Storage', sub: 'AWS Multi-Region DB' },
                { label: 'Engineering Visualization', sub: 'Real-Time Dashboards' },
                { label: 'Online Reporting', sub: 'Daily Production & Test Data' },
              ].map(({ label, sub }, i) => (
                <>
                  <div key={label} style={{ flex: 1, minWidth: 120, textAlign: 'center', padding: '1rem', background: '#06090d', border: '1px solid rgba(255,182,39,0.15)' as const }}>
                    <div style={{ color: '#ffffff', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>{label}</div>
                    <div style={{ color: '#64748b', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.08em' }}>{sub}</div>
                  </div>
                  {i < 4 && <span style={{ color: '#ffb627', fontSize: '1.2rem', flexShrink: 0 }}>→</span>}
                </>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '3rem' }}>
            {/* Daily Production Data */}
            <div>
              <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>DAILY PRODUCTION & TEST DATA</div>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                OG-SCADA™ captures every well test, production allocation, and field measurement into a structured AWS database — providing Lambda Energy engineers with accurate, traceable data for every lease and facility in Michigan.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  'Daily well production volumes (oil, gas, water)',
                  'Well test data and allocation validation',
                  'Tank gauging and run ticket reconciliation',
                  'Artificial lift performance monitoring',
                  'Compression and pipeline telemetry',
                  'Environmental sensor readings',
                  'Equipment runtime and downtime logging',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <span style={{ width: 4, height: 4, background: '#ffb627', display: 'inline-block', flexShrink: 0, marginTop: '0.45rem' }} />
                    <span style={{ color: '#94a3b8', fontSize: '0.83rem', lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Online Reporting */}
            <div>
              <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>ONLINE REPORTING SYSTEMS</div>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Lambda Energy management and field engineers access live operational data through IPXCOM's web-based reporting portal — no specialized software required, accessible from any device, anywhere.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0', border: '1px solid rgba(0,217,255,0.15)' }}>
                {[
                  { title: 'Production Dashboard', desc: 'Real-time field-wide production summary' },
                  { title: 'Well Performance', desc: 'Individual well test and allocation reports' },
                  { title: 'Alarm & Event Log', desc: 'Full audit trail of all system events' },
                  { title: 'Regulatory Reports', desc: 'Automated compliance and environmental filings' },
                  { title: 'Downtime Analysis', desc: 'Equipment runtime and failure trending' },
                  { title: 'Engineering Analytics', desc: 'Reservoir behavior and decline curve analysis' },
                ].map(({ title, desc }, i) => (
                  <div key={title} style={{ padding: '1rem', borderRight: i % 2 === 0 ? '1px solid rgba(0,217,255,0.1)' : 'none', borderBottom: i < 4 ? '1px solid rgba(0,217,255,0.1)' : 'none', background: i % 2 === 0 ? '#0a0f14' : '#080c10' }}>
                    <div style={{ color: '#ffffff', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>{title}</div>
                    <div style={{ color: '#64748b', fontSize: '0.72rem', lineHeight: 1.5 }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AWS Technical Specs */}
          <div style={{ background: '#0a0f14', border: '1px solid rgba(255,182,39,0.15)', padding: '2rem', marginBottom: '2rem' }}>
            <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>AWS CLOUD INFRASTRUCTURE · TECHNICAL SPECIFICATIONS</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              {[
                { cat: 'Cloud Infrastructure', items: ['AWS-hosted SCADA platform', 'Multi-region redundancy', '99.9% uptime SLA', 'Automated backup & disaster recovery'] },
                { cat: 'Field Connectivity', items: ['VSAT, cellular, fiber, microwave', 'Offline data buffering and sync', 'Encrypted VPN tunnels', 'Multi-orbit satellite support'] },
                { cat: 'Supported Protocols', items: ['Modbus TCP/RTU', 'DNP3', 'OPC UA', 'Proprietary oilfield protocols'] },
                { cat: 'Data Integration', items: ['OSIsoft PI, Honeywell PHD', 'ERP systems (SAP, Oracle)', 'Reservoir simulation tools', 'GIS and mapping platforms'] },
                { cat: 'Security & Compliance', items: ['Zero-trust network architecture', 'NERC CIP alignment', 'ISO 27001 certified operations', 'SOC 2 Type II compliance'] },
                { cat: 'IoT Gateway', items: ['Connect PLCs, RTUs, measurement systems', 'Local HMI to local screen', 'Manage local process controls', 'Cloud-based data interfaces'] },
              ].map(({ cat, items }) => (
                <div key={cat}>
                  <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>{cat}</div>
                  {items.map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.35rem' }}>
                      <span style={{ color: '#00d9ff', fontSize: '0.65rem', flexShrink: 0, marginTop: '0.1rem' }}>›</span>
                      <span style={{ color: '#94a3b8', fontSize: '0.78rem', lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CYBER SECURITY ── */}
      <section style={{ padding: 'clamp(4rem, 7vw, 6rem) clamp(2rem, 8vw, 8rem)', background: '#080c10' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
            <div>
              <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// PHASE 04 · CYBER SECURITY</div>
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.8vw, 2.4rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.2, marginBottom: '1.25rem' }}>
                New Firewalls.<br />New Networks.<br /><span style={{ color: '#00d9ff' }}>Cyber-Secure by Design.</span>
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.85, marginBottom: '1.5rem' }}>
                The Amoco-era gas plants ran on flat, unsegmented networks with no OT/IT separation — a critical vulnerability. IPXCOM deployed new firewall systems and fully segmented network architecture across every Lambda Energy facility.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { icon: '⬡', title: 'Segmented OT Networks', desc: 'Isolated control zones prevent lateral movement of threats between IT and production systems' },
                  { icon: '⬡', title: 'Zero-Trust Remote Access', desc: 'Controlled VPN access for field technicians and vendors — no open access to production networks' },
                  { icon: '⬡', title: 'Monitored Operator Actions', desc: 'Complete audit trail of all system changes — who did what, when, from where' },
                  { icon: '⬡', title: 'Ransomware-Resistant Data Flow', desc: 'Operational data cannot be altered or silently removed — cryptographic validation on all compliance data' },
                ].map(({ title, desc }) => (
                  <div key={title} style={{ padding: '1rem 1.25rem', background: '#0a0f14', border: '1px solid rgba(0,217,255,0.1)', borderLeft: '3px solid #00d9ff' }}>
                    <div style={{ color: '#ffffff', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.3rem' }}>{title}</div>
                    <div style={{ color: '#64748b', fontSize: '0.82rem', lineHeight: 1.6 }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// WIRELESS & SOFTWARE CONVERSIONS</div>
              <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.1rem, 2vw, 1.6rem)', fontWeight: 700, color: '#ffffff', lineHeight: 1.3, marginBottom: '1rem' }}>
                Complete Wireless Infrastructure<br /><span style={{ color: '#00d9ff' }}>& Software Migration</span>
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Legacy Amoco software platforms were migrated to modern, cloud-connected systems. Wireless infrastructure was deployed across field sites for real-time connectivity where fiber was not available.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0', border: '1px solid rgba(0,217,255,0.15)', marginBottom: '1.5rem' }}>
                {[
                  { cat: 'Wireless', items: ['802.11 Wi-Fi at all facilities', 'LoRa WAN for remote sensors', 'Motorola UHF/VHF radio networks', 'Starlink at unmanned sites'] },
                  { cat: 'Software', items: ['Legacy Amoco platform migration', 'Production reporting software', 'SCADA HMI modernization', 'ERP integration (SAP/Oracle)'] },
                ].map(({ cat, items }, i) => (
                  <div key={cat} style={{ padding: '1.25rem', borderRight: i === 0 ? '1px solid rgba(0,217,255,0.1)' : 'none' }}>
                    <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{cat}</div>
                    {items.map(item => (
                      <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        <span style={{ width: 4, height: 4, background: '#00d9ff', display: 'inline-block', flexShrink: 0, marginTop: '0.4rem' }} />
                        <span style={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Business outcomes */}
              <div style={{ background: '#0a0f14', border: '1px solid rgba(255,182,39,0.2)', padding: '1.5rem' }}>
                <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>BUSINESS OUTCOMES</div>
                {[
                  { metric: '60%', label: 'Reduction in audit preparation time via automated regulatory reporting' },
                  { metric: '99.9%', label: 'System uptime SLA across all Michigan field sites' },
                  { metric: 'Zero', label: 'Production downtime during the full Merit → Lambda conversion' },
                  { metric: 'Real-Time', label: 'Engineering decision support — no more waiting for data analysis' },
                ].map(({ metric, label }) => (
                  <div key={metric} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255,182,39,0.07)' }}>
                    <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.9rem', fontWeight: 700, color: '#ffb627', minWidth: 70, flexShrink: 0 }}>{metric}</span>
                    <span style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.55 }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IPXCOM SOFTWARE SOLUTIONS (PELOTON) ── */}
      <section style={{ background: '#06090d', borderTop: '2px solid #00d9ff', padding: 'clamp(3rem, 6vw, 5rem) clamp(2rem, 8vw, 8rem)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          {/* Header bar */}
          <div style={{ background: '#000000', borderLeft: '4px solid #00d9ff', padding: '1.25rem 2rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', color: '#00d9ff', letterSpacing: '0.3em', textTransform: 'uppercase' }}>IPXCOM SOFTWARE SOLUTIONS</span>
            <span style={{ color: 'rgba(0,217,255,0.3)', fontSize: '0.6rem' }}>·</span>
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', color: '#475569', letterSpacing: '0.2em', textTransform: 'uppercase' }}>OIL & GAS MANAGEMENT PLATFORM</span>
          </div>

          {/* Headline */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// INTEGRATED SOFTWARE · POSITIVE OUTCOMES</div>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.2, marginBottom: '1rem' }}>
              IPXCOM Delivers<br /><span style={{ color: '#00d9ff' }}>Integrated Software</span>
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: 680, margin: 0 }}>
              IPXCOM Supplied Software Solutions deliver comprehensive Oil and Gas Management — from well data lifecycle to geospatial visualization, all integrated into a single cloud-accessible platform.
            </p>
          </div>

          {/* 3 outcome pillars */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
            {[
              { icon: '01', title: 'Regulatory Readiness', desc: 'Maintain version-controlled records aligned with API, ISO, and jurisdictional standards.' },
              { icon: '02', title: 'Cloud-Based Accessibility', desc: 'Access your data anywhere, with zero infrastructure overhead and automatic updates.' },
              { icon: '03', title: 'Aligned Teams', desc: 'Align field and office teams with shared, structured data, reducing redundancy and improving operational efficiency.' },
            ].map(({ icon, title, desc }) => (
              <div key={icon} style={{ background: 'rgba(0,217,255,0.04)', border: '1px solid rgba(0,217,255,0.12)', padding: '1.5rem' }}>
                <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', marginBottom: '0.6rem' }}>{icon}</div>
                <div style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</div>
                <div style={{ color: '#64748b', fontSize: '0.82rem', lineHeight: 1.6 }}>{desc}</div>
              </div>
            ))}
          </div>

          {/* Software capabilities — two columns */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>IPXCOM MANAGES THESE CRITICAL PATH SOFTWARE CAPABILITIES</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 3rem' }}>
              {[
                'Well Data Lifecycle', 'Water Use Tracking',
                'Well Data Management', 'Mobile Water Management',
                'Rig Scheduling', 'Dashboards — Clear Actionable Views',
                'Well Reliability', 'Production Data Lifecycle',
                'Downtime Analysis', 'Production Reporting',
                'Well Integrity', 'Mobile Production Data',
                'Risk Monitoring', 'Field Activity Reporting',
                'Frac Stage Tracking', 'Land Data Management',
                'Flow Optimization Model', 'Lease Management',
                'Real-time, Directional Data Exchange', 'Geospatial Visualization',
                'Equipment Tracking', 'Land Broker',
                '', 'Leasing Workflow Tracking',
              ].map((item, i) => (
                item ? (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.45rem 0', borderBottom: '1px solid rgba(0,217,255,0.06)' }}>
                    <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', minWidth: 22, opacity: 0.6 }}>{String(i + 1).padStart(2, '0')}</span>
                    <span style={{ color: '#cbd5e1', fontSize: '0.85rem' }}>{item}</span>
                  </div>
                ) : <div key={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: 'clamp(3rem, 6vw, 5rem) clamp(2rem, 8vw, 8rem)', background: '#000000', borderTop: '1px solid rgba(255,182,39,0.2)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: '3rem' }}>
          <div>
            <div style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>OG-SCADA™ · AVAILABLE NOW</div>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.3rem, 2.5vw, 2rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.2, marginBottom: '0.75rem' }}>
              Ready to Deploy OG-SCADA™<br /><span style={{ color: '#ffb627' }}>on Your Field Operations?</span>
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
              Discuss your SCADA requirements with our oil & gas engineering specialists. Houston-based team, field-proven systems, AWS cloud integration.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 220 }}>
            <Link href="/contact" style={{ display: 'block', textAlign: 'center', background: '#ffb627', color: '#06090d', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '1rem 2rem', textDecoration: 'none' }}>
              Schedule Consultation →
            </Link>
            <Link href="/oil-gas" style={{ display: 'block', textAlign: 'center', border: '1px solid rgba(255,182,39,0.35)', color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '1rem 2rem', textDecoration: 'none' }}>
              Full Oil & Gas Capabilities
            </Link>
            <div style={{ textAlign: 'center', color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.1em' }}>
              dcomis@ipxcom.com · +1 (713) 545-1998
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
