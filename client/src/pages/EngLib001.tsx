import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Globe, Users, Zap, Shield, ChevronRight } from "lucide-react";

// ── 10 GDN IMAGES ────────────────────────────────────────────────────────────
// IMG-01: CTBTO desert radome station with field engineer
const IMG_CTBTO_STATION = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-01-ctbto-station-Cg2zdG2cRASiWp48th8wMS.png";
// IMG-02: Global telecom network world map with 337 nodes
const IMG_WORLD_MAP = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-02-world-map-network-C2anXWNwpmqPjhKMnM9vhg.png";
// IMG-03: VSAT installation on tropical island
const IMG_VSAT_INSTALL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-03-vsat-install-Pc5sj5AY8gW49BnePc7CXE.png";
// IMG-04: Field team in front of helicopter on island airstrip
const IMG_FIELD_TEAM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-04-field-team-Q3texHVmAKSjUsjzfwAK8Z.png";
// IMG-05: Helicopter airlifting radome over Pacific island
const IMG_HELICOPTER_AIRLIFT = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-05-extreme-site-helicopter-jGkizQGCNqfCXrLuqqz8VK.png";
// IMG-06: Arctic station with northern lights
const IMG_ARCTIC_STATION = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-06-arctic-station-SEqBNdA53EmCt6YFiFnBrt.png";
// IMG-07: Solo field engineer on cliff with satellite dish
const IMG_FIELD_ENGINEER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-07-field-engineer-solo-NkjPvcusACxwjBGpSscMpA.png";
// IMG-08: Equipment rack inside remote shelter
const IMG_EQUIPMENT_RACK = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-08-equipment-rack-74CThaF7cE48KZwimEKn6Q.png";
// IMG-09: Aerial view of remote island with monitoring station
const IMG_ISLAND_AERIAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-09-ocean-island-aerial-67rXj4V39aqMVrq2tuYJvA.png";
// IMG-10: Global NOC operations center with world map wall
const IMG_OPERATIONS_CENTER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/gdn-10-operations-center-mqpGLMtkzUTBz6aQYTtweT.png";

const S = {
  page: { minHeight: '100vh', background: '#0a0f14', fontFamily: "'Inter', sans-serif", color: '#e2e8f0' } as React.CSSProperties,
  container: { maxWidth: 1200, margin: '0 auto', padding: '0 2rem' } as React.CSSProperties,
  eyebrow: { fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase' as const, marginBottom: '1rem' },
  h1: { fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1.25rem' } as React.CSSProperties,
  h2: { fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 800, color: '#ffffff', lineHeight: 1.2, marginBottom: '0.75rem' } as React.CSSProperties,
  h3: { fontFamily: "'Orbitron', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: '#00d9ff', marginBottom: '0.75rem', lineHeight: 1.4 } as React.CSSProperties,
  body: { color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.8 } as React.CSSProperties,
  card: { background: '#0f1419', border: '1px solid rgba(0,217,255,0.12)', padding: '1.75rem' } as React.CSSProperties,
  tag: { background: 'rgba(0,217,255,0.08)', border: '1px solid rgba(0,217,255,0.2)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.08em', padding: '0.2rem 0.6rem', display: 'inline-block' } as React.CSSProperties,
  imgFrame: { width: '100%', height: 280, objectFit: 'cover' as const, border: '4px solid #ffffff', display: 'block' } as React.CSSProperties,
  imgCaption: { fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase' as const, marginTop: '0.5rem' },
};

export default function EngLib001() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={S.page}>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', minHeight: 560, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url('${IMG_CTBTO_STATION}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(10,15,20,0.97) 55%, rgba(10,15,20,0.5))' }} />
        </div>
        <div style={{ ...S.container, position: 'relative', zIndex: 10, paddingTop: '7rem', paddingBottom: '4rem' }}>
          <Link href="/engineering-library" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#475569', fontSize: '0.8rem', textDecoration: 'none', marginBottom: '1.5rem' }}>
            <ArrowLeft size={14} /> Engineering Library
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.35)', background: 'rgba(0,217,255,0.07)', padding: '0.3rem 0.9rem', marginBottom: '1.25rem' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#00d9ff', display: 'inline-block' }} />
            <span style={S.eyebrow}>ENG-LIB-001 · GLOBAL DELIVERY NETWORK</span>
          </div>
          <h1 style={S.h1}>
            IPXCOM Global<br />
            <span style={{ color: '#00d9ff' }}>Delivery Network</span><br />
            <span style={{ fontSize: '0.55em', color: '#94a3b8', fontWeight: 400 }}>GDN</span>
          </h1>
          <p style={{ ...S.body, maxWidth: 580, marginBottom: '1rem' }}>
            Boots-on-the-Ground Global Coverage for CTBTO, Hughes Networks, and Mission-Critical Infrastructure Deployments.
          </p>
          <p style={{ ...S.body, maxWidth: 580, marginBottom: '2.5rem', color: '#64748b' }}>
            After 8 years of delivering GDN-accepted results across 240+ monitoring stations worldwide, IPXCOM has established a validated global field engineering network active in 100 countries.
          </p>
          {/* Stat bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, auto)', gap: 0, borderTop: '1px solid rgba(0,217,255,0.18)', borderBottom: '1px solid rgba(0,217,255,0.18)', padding: '1.25rem 0', maxWidth: 640 }}>
            {[
              { n: '240+', sub: 'Stations Installed' },
              { n: '100', sub: 'Countries Active' },
              { n: '100+', sub: 'GDN Engineers' },
              { n: '8 Yrs', sub: 'UN Validated' },
            ].map(({ n, sub }, i) => (
              <div key={sub} style={{ textAlign: 'center', padding: '0 1.5rem', borderRight: i < 3 ? '1px solid rgba(0,217,255,0.15)' : 'none' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.4rem', fontWeight: 700, color: '#00d9ff' }}>{n}</div>
                <div style={{ color: '#64748b', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.2rem' }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT THE CTBTO PROJECT ──────────────────────────────────────── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div style={S.container}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <div style={S.eyebrow}>// THE PROJECT</div>
              <h2 style={S.h2}>Monitoring the World<br /><span style={{ color: '#00d9ff' }}>for Nuclear Tests</span></h2>
              <p style={{ ...S.body, marginBottom: '1.25rem' }}>
                The <strong style={{ color: '#ffffff' }}>Comprehensive Nuclear-Test-Ban Treaty Organization (CTBTO)</strong> oversees a global verification system to detect nuclear explosions and enforce the CTBT. Its International Monitoring System (IMS) uses seismic, hydroacoustic, infrasound, and radionuclide technologies to monitor compliance worldwide — transmitting data from 300+ stations in real time to the International Data Centre in Vienna for analysis and distribution to member states.
              </p>
              <p style={{ ...S.body, marginBottom: '2rem' }}>
                IPXCOM was selected as the primary field integrator — responsible for deploying and commissioning <strong style={{ color: '#ffffff' }}>248 of those 337 stations</strong> across 100 countries, including 90% of all extreme and inaccessible sites that no other contractor would take on.
              </p>
              {/* IPXCOM scope stats */}
              <div style={{ background: 'rgba(0,217,255,0.05)', border: '1px solid rgba(0,217,255,0.2)', padding: '1.25rem 1.5rem', marginBottom: '2rem' }}>
                <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>IPXCOM SCOPE</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  {[
                    { n: '248', sub: 'Stations Deployed' },
                    { n: '100', sub: 'Countries' },
                    { n: '90%', sub: 'Extreme Sites' },
                    { n: '8 Yrs', sub: 'Active Contract' },
                  ].map(({ n, sub }) => (
                    <div key={sub}>
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.3rem', fontWeight: 700, color: '#00d9ff' }}>{n}</div>
                      <div style={{ color: '#64748b', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.15rem' }}>{sub}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {['Seismic', 'Hydroacoustic', 'Infrasound', 'Radionuclide', 'VSAT Backhaul', 'Hughes / GDN'].map(t => (
                  <span key={t} style={S.tag}>{t}</span>
                ))}
              </div>
            </div>
            <div>
              {/* IMAGE 2 – World monitoring map */}
              <img src={IMG_WORLD_MAP} alt="Global Seismograph Network Map" style={S.imgFrame} />
              <p style={S.imgCaption}>Global Seismographic Network — 337 Monitoring Stations Worldwide</p>
              <div style={{ marginTop: '1.5rem', background: 'rgba(0,217,255,0.06)', border: '1px solid rgba(0,217,255,0.2)', padding: '1.25rem 1.5rem' }}>
                <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>IPXCOM ROLE</div>
                <p style={{ ...S.body, fontSize: '0.88rem' }}>
                  IPX is proud to have been the winner of the install contract for the majority of this project. The GDN is the customer; Hughes Networks is the Prime and IPX is a sub-contractor for Hughes. <strong style={{ color: '#ffffff' }}>IPX has successfully installed over 240 of these stations</strong>, including 90% of all extreme sites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXTREME SITES ────────────────────────────────────────────────── */}
      <section style={{ background: '#0a0f14', padding: '5rem 0' }}>
        <div style={S.container}>
          <div style={S.eyebrow}>// EXTREME SITE DEPLOYMENTS</div>
          <h2 style={S.h2}>90% of All Extreme Sites —<br /><span style={{ color: '#00d9ff' }}>No Road. No Port. No Problem.</span></h2>
          <p style={{ ...S.body, maxWidth: 680, marginBottom: '3rem' }}>
            IPXCOM deployed to the most remote and logistically challenging locations on earth — locations that require helicopter access, naval transport, or multi-day overland expeditions. These are the sites no other integrator would take on.
          </p>

          {/* Extreme sites photo gallery – 3 images */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.25rem', marginBottom: '3rem' }}>
            <div>
              <img src={IMG_VSAT_INSTALL} alt="VSAT Installation at Remote Island Site" style={{ ...S.imgFrame, height: 240 }} />
              <p style={S.imgCaption}>VSAT Install — Tropical Island · Pacific Region</p>
            </div>
            <div>
              <img src={IMG_HELICOPTER_AIRLIFT} alt="Helicopter airlifting radome to remote island" style={{ ...S.imgFrame, height: 240 }} />
              <p style={S.imgCaption}>Radome Airlift — No Road. No Port. No Problem.</p>
            </div>
            <div>
              <img src={IMG_ISLAND_AERIAL} alt="Aerial view of remote Pacific island monitoring station" style={{ ...S.imgFrame, height: 240 }} />
              <p style={S.imgCaption}>Remote Island Station — Pacific Monitoring Node</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
            {[
              'Alice Springs', 'Ascension Island', 'Easter Island', 'Kiritimati',
              'Lajitas TX', 'Midway Island', 'Raoul Island', 'Rarotonga',
              'Cook Islands', 'Shemya Island', 'St. Helena', 'Tristan da Cunha',
              'Wake Island',
            ].map(site => (
              <div key={site} style={{ background: '#0f1419', border: '1px solid rgba(0,217,255,0.12)', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#00d9ff', fontSize: '0.7rem' }}>◆</span>
                <span style={{ color: '#e2e8f0', fontSize: '0.82rem', fontFamily: "'Fira Code', monospace" }}>{site}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GDN ENGINEER NETWORK ─────────────────────────────────────────── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div style={S.container}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              {/* IMAGE 4 – Field engineer team */}
              <img src={IMG_FIELD_TEAM} alt="IPXCOM Field Operations Team" style={S.imgFrame} />
              <p style={S.imgCaption}>IPXCOM Field Operations — UN-Validated Engineers On-Site</p>
              <div style={{ marginTop: '1.25rem' }}>
                <img src={IMG_FIELD_ENGINEER} alt="IPXCOM Field Engineer at satellite dish" style={{ ...S.imgFrame, height: 220 }} />
                <p style={S.imgCaption}>Field Engineer — Satellite Commissioning & Acceptance Testing</p>
              </div>
            </div>
            <div>
              <div style={S.eyebrow}>// GDN ENGINEER NETWORK</div>
              <h2 style={S.h2}>100+ Engineers.<br /><span style={{ color: '#00d9ff' }}>100 Countries.</span><br />UN Validated.</h2>
              <p style={{ ...S.body, marginBottom: '1.5rem' }}>
                IPX operates a UN-validated global field engineering network with active coverage in 100 countries, with over 100 Engineers, Salespeople, and Government Relations experts — enabling rapid deployment, local compliance, and on-site execution for mission-critical telecom, IT, cloud, and industrial systems. IPXCOM is in an 8/10 year contract with the United Nations for the Nuclear Test Ban Treaty.
              </p>
              <p style={{ ...S.body, marginBottom: '1.5rem' }}>
                IPX setup Country-level business centers that pass UN-level vetting. Each engineer is both a government relations expert for VSAT licensing and a logistics expert capable of acquiring VSAT and network parts when needed.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {[
                  'UN-Validated / UN-Supported',
                  'IPXCOM Pre-Vetted Engineers',
                  'Local Presence, Global Standards',
                  'Rapid Mobilization',
                  'Sovereign-Aware / Compliance-Ready',
                  'VSAT Licensing Experts',
                  'Logistics & Parts Acquisition',
                  'Deploy in 24–48 Hours',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <span style={{ color: '#00d9ff', marginTop: '0.1rem', flexShrink: 0 }}>✓</span>
                    <span style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3-LAYER OPERATING MODEL ──────────────────────────────────────── */}
      <section style={{ background: '#0a0f14', padding: '5rem 0' }}>
        <div style={S.container}>
          <div style={S.eyebrow}>// OPERATING MODEL</div>
          <h2 style={S.h2}>The 3-Layer<br /><span style={{ color: '#00d9ff' }}>Operating Model</span></h2>
          <p style={{ ...S.body, maxWidth: 640, marginBottom: '3rem' }}>
            A distributed, UN-validated global operating platform structured across three tiers — from Houston HQ governance down to individual country delivery nodes.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              {
                layer: 'Layer 1',
                title: 'Global Governance',
                sub: 'Houston / HQ',
                icon: <Globe size={22} color="#00d9ff" />,
                items: ['Architecture standards', 'Security frameworks', 'Vendor relationships', 'Pricing & SLAs', 'Contracting & billing'],
              },
              {
                layer: 'Layer 2',
                title: 'Regional Business Centers',
                sub: 'RBCs — 6–8 Regions',
                icon: <Users size={22} color="#00d9ff" />,
                items: ['LATAM', 'West Africa', 'East Africa', 'MENA', 'Central Asia', 'Southeast Asia', 'Pacific', 'Eastern Europe'],
              },
              {
                layer: 'Layer 3',
                title: 'Country Delivery Nodes',
                sub: 'Per-Country Execution',
                icon: <Zap size={22} color="#00d9ff" />,
                items: ['1–3 lead engineers per country', 'Optional local subcontractors', 'No full office required initially', 'Authorized to sell 3–5 standardized SKUs', 'Local compliance & licensing'],
              },
            ].map(({ layer, title, sub, icon, items }) => (
              <div key={layer} style={S.card}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  {icon}
                  <div>
                    <div style={{ fontFamily: "'Fira Code', monospace", color: '#475569', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{layer}</div>
                    <h3 style={{ ...S.h3, marginBottom: 0 }}>{title}</h3>
                  </div>
                </div>
                <div style={{ fontFamily: "'Fira Code', monospace", color: '#64748b', fontSize: '0.7rem', marginBottom: '1rem', borderBottom: '1px solid rgba(0,217,255,0.1)', paddingBottom: '0.75rem' }}>{sub}</div>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {items.map(item => (
                    <li key={item} style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.65, paddingLeft: '1rem', position: 'relative', marginBottom: '0.3rem' }}>
                      <span style={{ position: 'absolute', left: 0, color: '#00d9ff' }}>›</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE TIERS ────────────────────────────────────────────────── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div style={S.container}>
          <div style={S.eyebrow}>// SERVICE MENU</div>
          <h2 style={S.h2}>Three Service Tiers —<br /><span style={{ color: '#00d9ff' }}>Standardized SKUs Per Country Node</span></h2>
          <p style={{ ...S.body, maxWidth: 640, marginBottom: '3rem' }}>
            Each country node sells 3–5 standardized service SKUs only. This ensures consistent delivery quality, pricing transparency, and scalability across all 100 countries.
          </p>

          {/* Service tiers photo gallery – 2 images */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '3rem' }}>
            <div>
              <img src={IMG_ARCTIC_STATION} alt="Arctic monitoring station with northern lights" style={{ ...S.imgFrame, height: 300 }} />
              <p style={S.imgCaption}>Arctic Station — Sub-Zero Deployment · Shemya Island Region</p>
            </div>
            <div>
              <img src={IMG_EQUIPMENT_RACK} alt="Cisco equipment rack inside remote shelter" style={{ ...S.imgFrame, height: 300 }} />
              <p style={S.imgCaption}>Equipment Rack — Cisco / APC UPS / Fiber · Remote Shelter Build</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              {
                tier: 'Tier 1',
                label: 'Always On',
                color: '#22c55e',
                items: [
                  'Site surveys & audits',
                  'Network health checks — Preventative Maintenance',
                  'Commissioning & acceptance testing',
                  'Emergency break-fix (24–72 hr SLA)',
                ],
              },
              {
                tier: 'Tier 2',
                label: 'Infrastructure Services',
                color: '#00d9ff',
                items: [
                  'VSAT & terrestrial telecom installs',
                  'SD-WAN / Secure edge deployments',
                  'Data center edge builds',
                  'Power, solar, UPS, grounding',
                ],
              },
              {
                tier: 'Tier 3',
                label: 'High-Margin Add-Ons',
                color: '#a78bfa',
                items: [
                  'Managed remote monitoring (NOC)',
                  'Cyber hardening / Zero Trust edge',
                  'Cloud gateway deployments (AWS/Azure edge)',
                  'SCADA / telemetry enablement',
                ],
              },
            ].map(({ tier, label, color, items }) => (
              <div key={tier} style={{ ...S.card, borderColor: `${color}30` }}>
                <div style={{ fontFamily: "'Fira Code', monospace", color, fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>{tier}</div>
                <h3 style={{ ...S.h3, color, marginBottom: '1rem' }}>{label}</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {items.map(item => (
                    <li key={item} style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.7, paddingLeft: '1rem', position: 'relative', marginBottom: '0.35rem' }}>
                      <span style={{ position: 'absolute', left: 0, color }}>›</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', background: 'rgba(0,217,255,0.05)', border: '1px solid rgba(0,217,255,0.2)', padding: '1.25rem 1.75rem' }}>
            <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>AUTHORIZED CLIENTS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Government', 'Energy Majors', 'NGOs', 'Defense Contractors', 'World Bodies'].map(c => (
                <span key={c} style={S.tag}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── GDN PRODUCTS & SERVICES ──────────────────────────────────────── */}
      <section style={{ background: '#0a0f14', padding: '5rem 0' }}>
        <div style={S.container}>
          <div style={S.eyebrow}>// GDN PRODUCTS & SERVICES</div>
          <h2 style={S.h2}>Hardware & Technology<br /><span style={{ color: '#00d9ff' }}>Deployed Globally</span></h2>
          {/* Full-width NOC operations center image */}
          <div style={{ marginBottom: '2.5rem' }}>
            <img src={IMG_OPERATIONS_CENTER} alt="Global NOC Operations Center" style={{ ...S.imgFrame, height: 380 }} />
            <p style={S.imgCaption}>Global NOC — Mission-Critical Monitoring · 337 Stations Active Worldwide</p>
          </div>
          <p style={{ ...S.body, maxWidth: 640, marginBottom: '3rem' }}>
            GDN Products and Services include the full range of satellite, networking, power, and wireless infrastructure required for mission-critical deployments in any environment.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            {[
              {
                cat: 'Satellite Systems',
                icon: <Shield size={18} color="#00d9ff" />,
                items: [
                  'Satellite Dish Systems — 1.2m and 2.4m with various mount and support structures',
                  'Starlink — Low Earth Orbit broadband for remote sites',
                  'BGAN — Broadband Global Area Network (Inmarsat portable satellite Internet)',
                  'VSAT — Very Small Aperture Terminal systems for fixed and mobile deployments',
                ],
              },
              {
                cat: 'Networking & Security',
                icon: <Shield size={18} color="#00d9ff" />,
                items: [
                  'VPN Technology — encrypted tunnel solutions for secure communications',
                  'Cisco Routers — enterprise-grade routing for all deployment types',
                  'HA Equipment Racks — automatic failover from Prime to Secondary Network Equipment',
                  'SD-WAN / Secure Edge — software-defined wide area network deployments',
                ],
              },
              {
                cat: 'Wireless & Cellular',
                icon: <Zap size={18} color="#00d9ff" />,
                items: [
                  '4G / 5G LTE Wireless Network Equipment and Antennas',
                  'Terrestrial Network commissioning and repair',
                  'Microwave backhaul links for remote site connectivity',
                  'Mesh network deployments for campus and compound coverage',
                ],
              },
              {
                cat: 'Power & Infrastructure',
                icon: <Zap size={18} color="#00d9ff" />,
                items: [
                  'UPS Systems — 1 to 12 hours of power backup',
                  'Solar power systems for off-grid remote sites',
                  'Grounding and lightning protection systems',
                  'Equipment racks, cable management, and structured cabling',
                ],
              },
            ].map(({ cat, icon, items }) => (
              <div key={cat} style={S.card}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                  {icon}
                  <h3 style={{ ...S.h3, marginBottom: 0 }}>{cat}</h3>
                </div>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {items.map(item => (
                    <li key={item} style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.7, paddingLeft: '1rem', position: 'relative', marginBottom: '0.4rem' }}>
                      <span style={{ position: 'absolute', left: 0, color: '#00d9ff' }}>›</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONVERSATION OPENER ──────────────────────────────────────────── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div style={S.container}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <div style={S.eyebrow}>// ALREADY IN YOUR COUNTRY</div>
              <h2 style={S.h2}>We're Already<br /><span style={{ color: '#00d9ff' }}>Operating Locally.</span></h2>
              <p style={{ ...S.body, marginBottom: '1.5rem' }}>
                We already operate locally in your country through our Global Delivery Network. Our engineers are vetted, certified, and operate under GDN-level compliance standards. We can deploy immediately.
              </p>
              <p style={{ ...S.body, marginBottom: '2rem' }}>
                A distributed, GDN-validated global operating platform — <strong style={{ color: '#ffffff' }}>local presence, global accountability.</strong>
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#0a0f14', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.85rem 1.75rem', textDecoration: 'none' }}>
                  Request GDN Deployment <ChevronRight size={15} />
                </Link>
                <Link href="/engineering-library" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.5)', color: '#00d9ff', background: 'transparent', fontWeight: 600, padding: '0.85rem 1.75rem', textDecoration: 'none', fontSize: '0.85rem' }}>
                  Engineering Library
                </Link>
              </div>
            </div>
            <div>
              <div style={{ background: '#0a0f14', border: '1px solid rgba(0,217,255,0.2)', padding: '2rem' }}>
                <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>GDN COVERAGE SUMMARY</div>
                {[
                  { region: 'LATAM', countries: 'Mexico · Brazil · Colombia · Chile · Peru · Argentina' },
                  { region: 'West Africa', countries: 'Nigeria · Ghana · Senegal · Ivory Coast · Cameroon' },
                  { region: 'East Africa', countries: 'Kenya · Tanzania · Ethiopia · Uganda · Rwanda' },
                  { region: 'MENA', countries: 'Saudi Arabia · UAE · Iraq · Jordan · Bahrain · Kuwait' },
                  { region: 'Central Asia', countries: 'Kazakhstan · Azerbaijan · Georgia · Uzbekistan' },
                  { region: 'Southeast Asia', countries: 'Philippines · Indonesia · Vietnam · Thailand · Malaysia' },
                  { region: 'Pacific', countries: 'Australia · NZ · Fiji · Cook Islands · Raoul Island' },
                  { region: 'Eastern Europe', countries: 'Ukraine · Poland · Romania · Bulgaria · Czech Republic' },
                ].map(({ region, countries }) => (
                  <div key={region} style={{ borderBottom: '1px solid rgba(0,217,255,0.08)', paddingBottom: '0.6rem', marginBottom: '0.6rem' }}>
                    <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>{region}</div>
                    <div style={{ color: '#64748b', fontSize: '0.75rem', lineHeight: 1.5 }}>{countries}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
