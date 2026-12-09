import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Download, ChevronRight } from "lucide-react";

const BROCHURE_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_ZbGpQ4_IPXCOM-Supply-Chain-Services-Brochure_76a3829e.docx";

export default function SupplyChain() {
  return (
    <div className="min-h-screen bg-[#0a0f14]" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[680px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/eGfXwdujNiXxcVXC.png')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f14]/97 via-[#0a0f14]/80 to-[#0a0f14]/30" />
        </div>

        <div className="container relative z-10 pt-24 pb-16">
          {/* eyebrow */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.35)', background: 'rgba(0,217,255,0.07)', padding: '0.3rem 0.9rem', marginBottom: '1.5rem' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#00d9ff', display: 'inline-block' }} />
            <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>IPXCOM · ENTERPRISE INFRASTRUCTURE</span>
          </div>

          {/* headline */}
          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1.5rem', maxWidth: 720 }}>
            Supply Chain<br />
            <span style={{ color: '#00d9ff' }}>Services.</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: 620, marginBottom: '2rem' }}>
            End-to-end supply chain management for mission-critical telecommunications infrastructure — from strategic procurement through multi-decade lifecycle management.
          </p>
          <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.75, maxWidth: 620, marginBottom: '2.5rem' }}>
            <strong style={{ color: '#ffffff' }}>Connecting Your Future, Seamlessly.</strong>
          </p>

          {/* stat bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, auto)', gap: '0', borderTop: '1px solid rgba(0,217,255,0.18)', borderBottom: '1px solid rgba(0,217,255,0.18)', padding: '1.25rem 0', marginBottom: '2.5rem', maxWidth: 680 }}>
            {[
              { n: '1,300', sub: 'Miles of Fiber Deployed' },
              { n: '1,000+', sub: 'Anchor Institutions' },
              { n: '500+', sub: 'Vetted Suppliers' },
              { n: '90+', sub: 'Countries Served' },
            ].map(({ n, sub }, i) => (
              <div key={sub} style={{ textAlign: 'center', padding: '0 1.5rem', borderRight: i < 3 ? '1px solid rgba(0,217,255,0.15)' : 'none' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#00d9ff' }}>{n}</div>
                <div style={{ color: '#64748b', fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.2rem' }}>{sub}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={BROCHURE_URL} download="IPXCOM-Supply-Chain-Services-Brochure.docx"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#0a0f14', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.85rem 1.75rem', textDecoration: 'none' }}>
              <Download size={15} /> Download Brochure
            </a>
            <Link href="/contact">
              <Button variant="outline" style={{ border: '1px solid rgba(0,217,255,0.5)', color: '#00d9ff', background: 'transparent', fontWeight: 600, letterSpacing: '0.05em', padding: '0.85rem 1.75rem' }}>
                Request Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ──────────────────────────────────────────────────── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// THE PROBLEM</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, color: '#ffffff', marginBottom: '0.75rem', lineHeight: 1.15 }}>
            Infrastructure Projects Fail at the Supply Chain —<br />
            <span style={{ color: '#00d9ff' }}>Not the Engineering</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '3rem', maxWidth: 680 }}>
            Three failure modes that derail mission-critical deployments — and how IPXCOM eliminates each one.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              {
                title: 'Equipment Delays Stall Construction',
                problem: 'When fiber, conduit, or hardware arrives late, entire construction crews sit idle — burning budget with zero progress. Single-source procurement leaves projects vulnerable to vendor backlog.',
                bullets: ['6–12 week lead times on specialty fiber', 'Crew idle time costs $50K–$200K/week', 'Schedule slippage triggers penalty clauses'],
                solution: 'Dedicated fiber warehouse with immediate inventory. Pre-staged equipment aligned to construction schedule.',
              },
              {
                title: 'Single-Source Vendors Create Catastrophic Risk',
                problem: 'Relying on one vendor for critical components creates a single point of failure. Bankruptcy, supply disruptions, or price gouging can halt a project with no alternative path forward.',
                bullets: ['No backup when primary vendor fails', 'Price leverage disappears without competition', 'Proprietary lock-in limits future options'],
                solution: '500+ vetted suppliers across all categories. Anixter/WESCO partnership ensures best-rate competitive pricing.',
              },
              {
                title: 'Poor Staging Causes Massive Cost Overruns',
                problem: 'Uncoordinated equipment delivery creates on-site chaos — wrong materials at wrong sites, weather damage, theft, and storage costs that consume project contingency before work begins.',
                bullets: ['Wrong equipment delivered to wrong sites', 'Weather/theft losses on unprotected inventory', 'Re-mobilization costs when materials are missing'],
                solution: 'Phased staging aligns delivery with construction schedule. Multi-site coordination eliminates on-site storage risk.',
              },
            ].map(({ title, problem, bullets, solution }) => (
              <div key={title} style={{ background: '#0a0f14', border: '1px solid rgba(0,217,255,0.15)', padding: '2rem' }}>
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', marginBottom: '1rem', lineHeight: 1.4 }}>{title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1rem' }}>{problem}</p>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1.5rem' }}>
                  {bullets.map(b => (
                    <li key={b} style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.6, paddingLeft: '1rem', position: 'relative', marginBottom: '0.35rem' }}>
                      <span style={{ position: 'absolute', left: 0, color: '#ef4444' }}>✕</span>{b}
                    </li>
                  ))}
                </ul>
                <div style={{ borderTop: '1px solid rgba(0,217,255,0.2)', paddingTop: '1rem' }}>
                  <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>IPXCOM SOLUTION</div>
                  <p style={{ color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.65 }}>{solution}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', background: 'rgba(0,217,255,0.06)', border: '1px solid rgba(0,217,255,0.25)', padding: '1.25rem 1.75rem', color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.7 }}>
            IPXCOM's integrated approach eliminates all three failure modes under one contract — <strong style={{ color: '#ffffff' }}>procurement, warehousing, staging, and lifecycle management</strong> with a single accountable partner.
          </div>
        </div>
      </section>

      {/* ── FOUR CORE SERVICES ───────────────────────────────────────────── */}
      <section style={{ background: '#0a0f14', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// CORE SERVICES</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, color: '#ffffff', marginBottom: '0.5rem', lineHeight: 1.15 }}>
            Four Integrated Services Eliminate Every Supply Chain Risk
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '0.75rem' }}>One Contract</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
            {['Procurement', 'Warehouse', 'Staging', 'Lifecycle'].map((s, i) => (
              <span key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.85rem', fontWeight: 700 }}>{s}</span>
                {i < 3 && <ChevronRight size={14} color="#475569" />}
              </span>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            {[
              {
                num: '01',
                title: 'Strategic Procurement',
                body: 'Partnership with Anixter/WESCO delivers best economical rates on fiber, conduit, switches, routers, and advanced telecommunications equipment. Volume purchasing and long-term vendor relationships ensure competitive pricing without compromising quality.',
                tags: ['Anixter / WESCO', 'Fiber & Conduit', 'Switches & Routers', 'Volume Pricing'],
              },
              {
                num: '02',
                title: 'Fiber Warehouse Operations',
                body: 'Dedicated fiber optic warehouse maintains extensive inventory of single-mode, multi-mode, and specialty fiber cables ready for immediate deployment. Pre-deployment testing verifies all materials meet specifications before reaching installation sites.',
                tags: ['Single-Mode', 'Multi-Mode', 'Specialty Fiber', 'Pre-Tested'],
              },
              {
                num: '03',
                title: 'Staging & Logistics',
                body: 'Coordinated equipment delivery across multiple sites eliminates construction delays. Phased staging aligns equipment arrival with construction schedules, reducing on-site storage requirements and minimizing exposure to weather and theft.',
                tags: ['Multi-Site Coordination', 'Phased Delivery', 'Schedule Aligned'],
              },
              {
                num: '04',
                title: 'Lifecycle Management',
                body: 'Proactive maintenance, capacity planning, and technology refresh services ensure infrastructure continues delivering value across decades of operation. Spare parts management and performance monitoring minimize downtime.',
                tags: ['Maintenance', 'Capacity Planning', 'Tech Refresh', 'Spare Parts'],
              },
            ].map(({ num, title, body, tags }) => (
              <div key={num} style={{ background: '#0f1419', border: '1px solid rgba(0,217,255,0.12)', padding: '2rem' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '2rem', fontWeight: 900, color: 'rgba(0,217,255,0.18)', marginBottom: '0.75rem' }}>{num}</div>
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#00d9ff', marginBottom: '1rem' }}>{title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>{body}</p>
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

      {/* ── HOWARD COUNTY CASE STUDY ─────────────────────────────────────── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>CASE STUDY · HOWARD COUNTY, MARYLAND</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '0.5rem', lineHeight: 1.2 }}>
                Howard County:<br /><span style={{ color: '#00d9ff' }}>1,300 Miles, 1,000+ Institutions,</span><br />Zero Delays
              </h2>
              <div style={{ display: 'flex', gap: '1.5rem', margin: '1.5rem 0' }}>
                <div style={{ background: 'rgba(0,217,255,0.08)', border: '1px solid rgba(0,217,255,0.25)', padding: '0.6rem 1rem', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Orbitron', sans-serif", color: '#00d9ff', fontWeight: 700, fontSize: '1.1rem' }}>$20M</div>
                  <div style={{ color: '#64748b', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>BTOP Federal Award</div>
                </div>
                <div style={{ background: 'rgba(0,217,255,0.08)', border: '1px solid rgba(0,217,255,0.25)', padding: '0.6rem 1rem', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Orbitron', sans-serif", color: '#00d9ff', fontWeight: 700, fontSize: '1.1rem' }}>#1</div>
                  <div style={{ color: '#64748b', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Largest County-Scale Broadband in US</div>
                </div>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                The Howard County fiber project represents one of the largest county-scale broadband infrastructure deployments in the United States. IPXCOM's supply chain services delivered 1,300 miles of fiber optic cable connecting over 1,000 anchor institutions — schools, hospitals, government facilities, public safety agencies, and libraries — across Howard County, Maryland.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {[
                  { label: 'On-time delivery across 1,000+ sites — zero construction delays from equipment availability' },
                  { label: 'Phased staging aligned equipment arrival with construction crews at each site' },
                  { label: 'Anixter/WESCO partnership secured best-rate pricing on all fiber and conduit materials' },
                  { label: '100% of fiber tested before leaving warehouse — zero field failures from material defects' },
                  { label: 'Complete as-built documentation, GIS mapping, splice records, and test results delivered' },
                  { label: 'Cost efficiency through strategic procurement maximized fiber miles within budget' },
                ].map(({ label }) => (
                  <div key={label} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <span style={{ color: '#00d9ff', marginTop: '0.1rem', flexShrink: 0 }}>✓</span>
                    <span style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.6 }}>{label}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0', borderTop: '1px solid rgba(0,217,255,0.12)', borderBottom: '1px solid rgba(0,217,255,0.12)', padding: '1rem 0' }}>
                {[
                  { n: '1,300', sub: 'Miles of Fiber' },
                  { n: '1,000+', sub: 'Institutions' },
                  { n: 'ZERO', sub: 'Field Failures' },
                ].map(({ n, sub }, i) => (
                  <div key={sub} style={{ textAlign: 'center', padding: '0 1rem', borderRight: i < 2 ? '1px solid rgba(0,217,255,0.12)' : 'none' }}>
                    <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.2rem', fontWeight: 700, color: '#00d9ff' }}>{n}</div>
                    <div style={{ color: '#64748b', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.2rem' }}>{sub}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/OfaSUEDYZeeLTVfY.png"
                alt="Howard County Fiber Network Map"
                style={{ width: '100%', height: 'auto', border: '1px solid rgba(0,217,255,0.2)' }}
              />
              <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {['Schools', 'Hospitals', 'Government Facilities', 'Public Safety', 'Libraries', 'Community Centers'].map(t => (
                  <span key={t} style={{ background: 'rgba(0,217,255,0.06)', border: '1px solid rgba(0,217,255,0.18)', color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', padding: '0.2rem 0.6rem' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPETITIVE ADVANTAGE ────────────────────────────────────────── */}
      <section style={{ background: '#0a0f14', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// COMPETITIVE ADVANTAGE</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '0.5rem', lineHeight: 1.15 }}>
            Three Differentiators No Competitor Can Match
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '3rem' }}>
            Built over 25 years of mission-critical deployments in the world's most demanding environments.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              {
                num: '01',
                title: '25 Years Field-Proven in Conflict Zones & Extreme Environments',
                body: 'No competitor has deployed and maintained mission-critical supply chains in active conflict zones — Baghdad under fire, West Africa oil fields, Arctic conditions, and desert heat extremes. IPXCOM has never abandoned a contract, never lost a client to a security breach, and never missed a critical delivery in 25 years of continuous operations.',
                proof: 'Iraq 2004–2012 · Saudi Arabia 2001 · West Africa · 100 Countries · Zero Breaches',
              },
              {
                num: '02',
                title: 'Integrated Under One Roof — Zero Handoff Risk',
                body: 'Most competitors handle one piece: a vendor sells equipment, a logistics firm ships it, a warehouse stores it, a maintenance company services it. IPXCOM owns the entire chain — strategic procurement, fiber warehouse, phased staging, and lifecycle management under a single contract with a single accountable partner. No handoffs means no gaps.',
                proof: 'Procurement + Warehouse + Staging + Lifecycle · One Contract · One Call',
              },
              {
                num: '03',
                title: 'Multi-Decade Lifecycle — We Stay With the Infrastructure',
                body: 'Most vendors disappear after installation. IPXCOM provides proactive maintenance, capacity planning, and technology refresh across the full infrastructure lifespan. The Howard County fiber network — 1,300 miles, 1,000+ institutions — is maintained and monitored by IPXCOM years after deployment, ensuring the original investment continues delivering value decade after decade.',
                proof: 'Howard County · 1,300 Miles · Multi-Decade Lifespan · Ongoing Lifecycle Management',
              },
            ].map(({ num, title, body, proof }) => (
              <div key={num} style={{ background: '#0f1419', border: '1px solid rgba(0,217,255,0.12)', padding: '2rem' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '2rem', fontWeight: 900, color: 'rgba(0,217,255,0.18)', marginBottom: '0.75rem' }}>{num}</div>
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.9rem', fontWeight: 700, color: '#ffffff', marginBottom: '1rem', lineHeight: 1.45 }}>{title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>{body}</p>
                <div style={{ borderTop: '1px solid rgba(0,217,255,0.15)', paddingTop: '0.85rem' }}>
                  <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>PROOF POINT</div>
                  <p style={{ color: '#64748b', fontSize: '0.75rem', lineHeight: 1.5 }}>{proof}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', background: 'rgba(0,217,255,0.05)', border: '1px solid rgba(0,217,255,0.2)', padding: '1.5rem 2rem', color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, textAlign: 'center' }}>
            The result: infrastructure that arrives on time, performs to specification, and keeps delivering value for decades — with <strong style={{ color: '#ffffff' }}>IPXCOM as the single accountable partner throughout.</strong>
          </div>
        </div>
      </section>

      {/* ── VENDOR ECOSYSTEM ──────────────────────────────────────────────── */}
      <section style={{ background: '#0a0f14', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// VENDOR ECOSYSTEM</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '0.5rem', lineHeight: 1.15 }}>
            500+ Vetted Suppliers —<br /><span style={{ color: '#00d9ff' }}>Depth That Eliminates Single Points of Failure</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '3rem' }}>Best-rate fiber, conduit, switches, routers, and advanced telecom equipment. Volume purchasing and long-term relationships ensure competitive pricing at scale.</p>

          {/* Header row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr 1fr', gap: '0', background: 'rgba(0,217,255,0.08)', border: '1px solid rgba(0,217,255,0.2)', borderBottom: 'none', padding: '0.65rem 1.25rem' }}>
            <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>CATEGORY</span>
            <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>KEY VENDORS</span>
            <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>CAPABILITY</span>
          </div>

          {[
            {
              category: 'INFRASTRUCTURE / FIBER',
              vendors: ['Anixter', 'WESCO'],
              badge: '500+ VETTED SUPPLIERS WORLDWIDE',
              capability: 'Best-rate fiber, conduit, switches, routers, and advanced telecom equipment. Volume purchasing and long-term relationships ensure competitive pricing at scale.',
            },
            {
              category: 'SATELLITE / VSAT',
              vendors: ['Hughes', 'Comtech', 'Viasat', 'Starlink'],
              badge: null,
              capability: 'Full LEO/MEO/GEO satellite coverage. Remote oilfield, military, and disaster recovery connectivity where no terrestrial option exists.',
            },
            {
              category: 'VOIP / UC',
              vendors: ['AltiGen', 'Cisco UC', 'Teams DR'],
              badge: '25yr ALTIGEN MASTER DEALER RELATIONSHIP',
              capability: 'AltiGen Certified Master Dealer for 25 years — longest-tenured relationship in North America. Full unified communications, call center, and Microsoft Teams Direct Routing.',
            },
            {
              category: 'NETWORKING / SECURITY',
              vendors: ['Cisco', 'Juniper', 'Fortinet', 'Palo Alto'],
              badge: '48-Hour Emergency Procurement',
              capability: 'Enterprise switching, routing, and cybersecurity. AWS Advanced Consulting Partner for cloud-native security architectures.',
            },
            {
              category: 'SCADA / OT',
              vendors: ['Siemens', 'Schneider', 'u-blox'],
              badge: null,
              capability: 'Industrial control systems, RTUs, PLCs, and IoT edge devices for oil & gas, utilities, and energy SCADA deployments.',
            },
          ].map(({ category, vendors, badge, capability }, i) => (
            <div key={category} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr 1fr', gap: '0', border: '1px solid rgba(0,217,255,0.12)', borderBottom: i < 4 ? 'none' : '1px solid rgba(0,217,255,0.12)', padding: '1.25rem', background: i % 2 === 0 ? '#0f1419' : '#0a0f14', alignItems: 'start' }}>
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.72rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: badge ? '0.5rem' : 0 }}>{category}</div>
                {badge && <div style={{ background: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.58rem', letterSpacing: '0.08em', padding: '0.2rem 0.5rem', display: 'inline-block', lineHeight: 1.4 }}>{badge}</div>}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingRight: '1rem' }}>
                {vendors.map(v => (
                  <span key={v} style={{ background: 'rgba(0,217,255,0.07)', border: '1px solid rgba(0,217,255,0.2)', color: '#e2e8f0', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', padding: '0.2rem 0.6rem' }}>{v}</span>
                ))}
              </div>
              <div style={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.65 }}>{capability}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── INDUSTRIES SERVED ────────────────────────────────────────────── */}
      <section style={{ background: '#0f1419', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// INDUSTRIES SERVED</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '0.5rem' }}>
            Mission-Critical Supply Chain Across Six Verticals
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '3rem' }}>Active Deployments in All Six</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              {
                name: 'Government',
                points: ['BTOP/broadband grant-funded fiber deployments to anchor institutions', 'Public safety broadband — schools, hospitals, libraries, agencies', 'TAA-compliant equipment sourcing and documentation'],
                ref: 'Howard County $20M BTOP · 1,300 mi fiber',
              },
              {
                name: 'Oil & Gas',
                points: ['SCADA sensor networks, RTUs, and field communications equipment', 'Explosion-proof and hazardous-area rated hardware sourcing', 'Rapid emergency procurement for unplanned outages'],
                ref: 'Lambda Energy SCADA · Shell · Addax 230 towers',
              },
              {
                name: 'Military & Defense',
                points: ['Conflict-zone procurement with zero supply chain failure tolerance', 'ITAR-aware sourcing and secure logistics for sensitive equipment', 'BFT, VSAT, and tactical communications hardware'],
                ref: 'Northrop Grumman NG10 · Baghdad 8 years',
              },
              {
                name: 'Mining',
                points: ['Remote site VSAT and Starlink field network hardware', 'Ruggedized IoT sensors and edge computing equipment', 'Underground and surface communications infrastructure'],
                ref: 'West Africa · Nigeria · Gabon · Congo deployments',
              },
              {
                name: 'Broadcast & Media',
                points: ['Broadcast-grade fiber and transmission equipment', 'Studio-to-transmitter link (STL) infrastructure hardware', 'Low-latency network equipment for live production'],
                ref: 'Middle East Broadcasting Company · Saudi Arabia 2001',
              },
              {
                name: 'Enterprise Campuses',
                points: ['Converged OT/IT/building systems on shared fiber backbone', 'Multi-tenant network design with independent security domains', 'Cisco/Juniper/Ciena enterprise networking hardware'],
                ref: 'Cisco/Juniper/Ciena enterprise networking hardware',
              },
            ].map(({ name, points, ref }) => (
              <div key={name} style={{ background: '#0a0f14', border: '1px solid rgba(0,217,255,0.12)', padding: '1.75rem' }}>
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.9rem', fontWeight: 700, color: '#00d9ff', marginBottom: '1rem' }}>{name}</h3>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1rem' }}>
                  {points.map(p => (
                    <li key={p} style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.65, paddingLeft: '1rem', position: 'relative', marginBottom: '0.35rem' }}>
                      <span style={{ position: 'absolute', left: 0, color: '#00d9ff' }}>›</span>{p}
                    </li>
                  ))}
                </ul>
                <div style={{ borderTop: '1px solid rgba(0,217,255,0.1)', paddingTop: '0.75rem', color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', lineHeight: 1.5 }}>{ref}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section style={{ background: '#0a0f14', padding: '5rem 0', textAlign: 'center' }}>
        <div className="container">
          <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>// NEXT STEP</div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, color: '#ffffff', marginBottom: '1rem' }}>
            Start With a Supply Chain Consultation
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.75, maxWidth: 560, margin: '0 auto 2.5rem' }}>
            Contact IPXCOM for a supply chain consultation, project inquiry, or technical question. Our team responds within 24 hours.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <a href={BROCHURE_URL} download="IPXCOM-Supply-Chain-Services-Brochure.docx"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#0a0f14', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.9rem 2rem', textDecoration: 'none' }}>
              <Download size={15} /> Download Full Brochure
            </a>
            <Link href="/contact">
              <Button variant="outline" style={{ border: '1px solid rgba(0,217,255,0.5)', color: '#00d9ff', background: 'transparent', fontWeight: 600, padding: '0.9rem 2rem' }}>
                Request Consultation
              </Button>
            </Link>
          </div>
          <p style={{ color: '#475569', fontSize: '0.8rem' }}>
            EMAIL: info@ipxcom.com &nbsp;·&nbsp; PHONE: +1 (713) 299-9928 &nbsp;·&nbsp; WEB: www.ipxcom.com
          </p>
        </div>
      </section>

    </div>
  );
}
