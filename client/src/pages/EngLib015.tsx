import { useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, ArrowRight, Phone, Shield, Zap, Clock, Users, BarChart3, CheckCircle, AlertTriangle, Building2, Radio } from 'lucide-react';

const IMG_CALL_CENTER = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image3_3b9c4bd0.png';
const IMG_767_CAMPAIGN = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image2_627d08dd.png';

export default function EngLib015() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div style={{ background: '#060e1a', minHeight: '100vh', color: '#ffffff', fontFamily: 'Inter, sans-serif' }}>

      {/* ── HERO ── */}
      <div style={{ position: 'relative', width: '100%', minHeight: '520px', overflow: 'hidden', display: 'flex', alignItems: 'flex-end' }}>
        <img
          src={IMG_CALL_CENTER}
          alt="Lagos State 767 Emergency Call Center — IPXCOM deployed"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(6,14,26,0.97) 0%, rgba(6,14,26,0.80) 55%, rgba(6,14,26,0.35) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,14,26,1) 0%, transparent 35%)' }} />

        <div style={{ position: 'relative', zIndex: 10, width: '100%', padding: 'clamp(6rem, 10vw, 9rem) clamp(2rem, 8vw, 8rem) clamp(3rem, 5vw, 5rem)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '700px' }}>
            {/* Back nav */}
            <Link href="/engineering-library" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.25em', textTransform: 'uppercase', textDecoration: 'none', marginBottom: '1.5rem' }}>
              <ArrowLeft size={12} /> Engineering Library
            </Link>

            {/* Reference badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', border: '1px solid rgba(255,182,39,0.4)', background: 'rgba(255,182,39,0.08)', padding: '0.35rem 1rem', marginBottom: '1.25rem' }}>
              <div style={{ width: '6px', height: '6px', background: '#ffb627', borderRadius: '50%' }} />
              <span style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
                ENG-LIB-2026-015 · CASE STUDY · MARCH 2026
              </span>
            </div>

            <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1rem' }}>
              Lagos State 767<br />
              <span style={{ color: '#ffb627' }}>Emergency Communications</span><br />
              Network
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.75, maxWidth: '580px', margin: 0 }}>
              IPXCOM Case Study — Design, deployment, and 15+ years of operational continuity for one of Africa's largest emergency communications platforms.
            </p>
          </div>

          {/* 767/112 campaign graphic */}
          <div style={{ flexShrink: 0, width: 'clamp(120px, 12vw, 170px)' }}>
            <img
              src={IMG_767_CAMPAIGN}
              alt="Lagos State 767 / 112 Emergency Campaign"
              style={{ width: '100%', borderRadius: '4px', border: '1px solid rgba(255,182,39,0.3)' }}
            />
          </div>
        </div>
      </div>

      {/* ── METRICS STRIP ── */}
      <div style={{ background: '#0a1018', borderTop: '1px solid rgba(255,182,39,0.15)', borderBottom: '1px solid rgba(255,182,39,0.15)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
          {[
            { value: '15M+',     label: 'Calls (11 Months 2025)',  sub: 'Verified operational data' },
            { value: '20M+',     label: 'Annual Call Traffic',     sub: 'Total system capacity' },
            { value: '11,000+',  label: 'Emergency Incidents',     sub: 'Managed per year' },
            { value: '24×7×365', label: 'Uptime Requirement',      sub: 'Zero downtime tolerance' },
            { value: '15+ Yrs',  label: 'Continuous Service',      sub: 'Since IPXCOM deployment' },
            { value: '20M+',     label: 'Population Served',       sub: 'Lagos megacity' },
          ].map(({ value, label, sub }, i, arr) => (
            <div key={i} style={{ padding: '1.5rem 1rem', textAlign: 'center', borderRight: i < arr.length - 1 ? '1px solid rgba(255,182,39,0.08)' : 'none' }}>
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)', fontWeight: 700, color: '#ffb627', marginBottom: '0.25rem' }}>{value}</div>
              <div style={{ color: '#e2e8f0', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.15rem' }}>{label}</div>
              <div style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 4vw, 3rem)' }}>

        {/* Client & Challenge */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '5rem' }}>

          {/* Client block */}
          <div>
            <p style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>CLIENT</p>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.3rem', fontWeight: 700, color: '#ffffff', marginBottom: '1rem' }}>Lagos State Government</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '1rem' }}>
              Emergency Management &amp; Public Safety Agencies — Nigeria State Police Force, Lagos State Fire Service, LASAMBUS (ambulance), and LASTMA (traffic management).
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Public Safety', 'Emergency Response', 'Government', 'West Africa', '20M+ Population'].map(tag => (
                <span key={tag} style={{ background: 'rgba(255,182,39,0.1)', border: '1px solid rgba(255,182,39,0.25)', color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.25rem 0.6rem' }}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Challenge block */}
          <div>
            <p style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>THE CHALLENGE</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                'Rapid population growth in a dense megacity — 20M+ residents',
                'Fragmented emergency response across police, fire, medical, and traffic agencies',
                'No centralized dispatch or coordination platform',
                'High incident volume with severely limited infrastructure',
                '24×7 reliability with zero downtime tolerance required',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <AlertTriangle size={14} color="#ffb627" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.65, margin: 0 }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Origin Story */}
        <div style={{ marginBottom: '5rem' }}>
          <p style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>ORIGIN</p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.8vw, 2rem)', fontWeight: 700, color: '#ffffff', marginBottom: '1.5rem' }}>
            The First Call Center in Nigeria.<br />
            <span style={{ color: '#ffb627' }}>IPXCOM Got the Call in 2007.</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.85, margin: 0 }}>
              In 2007, shortly after assuming office, Governor Babatunde Fashola launched the Lagos State emergency response initiative centered on the 767 call center — marking a turning point in public safety management for Lagos State. Prior to this, emergency response across Lagos was fragmented, with limited coordination between police, fire, and medical services.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.85, margin: 0 }}>
              The introduction of a single, memorable emergency number — 767 (alongside 112) — created a unified entry point for citizens to report incidents and request immediate assistance. IPXCOM was called in to install the first call center services in Nigeria. With its local partner, IPXCOM installed the call center and trained all agents to operate the modern VOIP Call Center with databases and analytics covering all aspects of customer interactions.
            </p>
          </div>
        </div>

        {/* IPXCOM Solution */}
        <div style={{ marginBottom: '5rem' }}>
          <p style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>IPXCOM SOLUTION</p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.8vw, 2rem)', fontWeight: 700, color: '#ffffff', marginBottom: '2rem' }}>
            Carrier-Grade. High-Availability.<br />
            <span style={{ color: '#ffb627' }}>Engineered for Zero Downtime.</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {[
              {
                icon: Phone,
                color: '#ffb627',
                title: 'Core Architecture',
                items: [
                  'Centralized call intake via 767 / 112',
                  'Multi-agency dispatch integration',
                  'Redundant switching and routing infrastructure',
                  'Failover and uptime assurance systems',
                ],
              },
              {
                icon: Shield,
                color: '#00d9ff',
                title: 'Command & Control Integration',
                items: [
                  'Unified Command Center environment',
                  'Real-time incident logging and tracking',
                  'Cross-agency communication orchestration',
                  'VMware server infrastructure with cyber-secure technologies',
                ],
              },
              {
                icon: Radio,
                color: '#00ff87',
                title: 'Network Design',
                items: [
                  'Resilient telecom backbone',
                  'Scalable call-handling architecture',
                  'Designed for extreme inbound call loads',
                  'VOIP PBX with databases and analytics',
                ],
              },
              {
                icon: Clock,
                color: '#a78bfa',
                title: 'Operational Reliability',
                items: [
                  'Engineered for 24×7×365 operation',
                  'Built with no single point of failure',
                  'Designed to maintain performance under surge conditions',
                  'Agent training and operational enablement',
                ],
              },
            ].map(({ icon: Icon, color, title, items }, i) => (
              <div key={i} style={{ background: '#0a1018', border: `1px solid ${color}20`, padding: '1.75rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: color }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <div style={{ width: '36px', height: '36px', background: `${color}15`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={16} color={color} />
                  </div>
                  <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>{title}</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {items.map((item, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <CheckCircle size={12} color={color} style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                      <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance & Scale */}
        <div style={{ background: '#0a1018', border: '1px solid rgba(255,182,39,0.15)', padding: 'clamp(2rem, 4vw, 3rem)', marginBottom: '5rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(to right, #ffb627, #ff8c00)' }} />
          <p style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>PERFORMANCE & SCALE</p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', fontWeight: 700, color: '#ffffff', marginBottom: '2rem' }}>Validated at Massive Scale — 15+ Years Post-Deployment</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div>
              <p style={{ color: '#e2e8f0', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem', borderBottom: '1px solid rgba(255,182,39,0.15)', paddingBottom: '0.5rem' }}>Historical Capacity (Deployment Era)</p>
              {[
                'Engineered to support up to ~50 million calls annually',
                'High-volume public access system in a free-call environment',
                'Continuous uptime during full operational period',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.6rem' }}>
                  <BarChart3 size={12} color="#ffb627" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>{item}</p>
                </div>
              ))}
            </div>
            <div>
              <p style={{ color: '#e2e8f0', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem', borderBottom: '1px solid rgba(255,182,39,0.15)', paddingBottom: '0.5rem' }}>Current Validated Metrics (2025–2026)</p>
              {[
                '15+ million emergency calls handled in 11 months (2025)',
                '12+ million additional nuisance / non-emergency calls',
                'Over 11,000 verified emergency incidents managed',
                'Dispatch coordination: Ambulance · Police · Fire · Traffic (LASTMA)',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.6rem' }}>
                  <CheckCircle size={12} color="#00ff87" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Operational Impact */}
        <div style={{ marginBottom: '5rem' }}>
          <p style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>OPERATIONAL IMPACT</p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.8vw, 2rem)', fontWeight: 700, color: '#ffffff', marginBottom: '2rem' }}>
            Real-World Outcomes at City Scale.
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {[
              { icon: Zap, color: '#ffb627', title: 'Rapid Response', desc: 'Coordinated emergency dispatch often within minutes of call intake — police, fire, medical, and traffic in a single unified system.' },
              { icon: Building2, color: '#00d9ff', title: 'Centralized Visibility', desc: 'All emergency services operate from a single command view — real-time incident tracking across the entire 20M+ population megacity.' },
              { icon: Users, color: '#00ff87', title: 'Public Confidence', desc: 'Citizens became more willing to report incidents knowing a coordinated response was in place — measurable decline in opportunistic crime.' },
              { icon: BarChart3, color: '#a78bfa', title: 'Data-Driven Policing', desc: 'The 767 system laid the foundation for data-driven public safety management and subsequent investments in surveillance and security infrastructure.' },
            ].map(({ icon: Icon, color, title, desc }, i) => (
              <div key={i} style={{ background: '#0a1018', border: `1px solid ${color}18`, padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <Icon size={18} color={color} />
                  <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>{title}</h3>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Longevity & Evolution */}
        <div style={{ marginBottom: '5rem' }}>
          <p style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>LONGEVITY & SYSTEM EVOLUTION</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div>
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem' }}>
                Unlike Most Infrastructure Deployments — This One Lasted.
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.85 }}>
                The Lagos 767 system has remained continuously operational for over a decade — expanded and upgraded by the government, and evolved into a modern Command &amp; Control Centre. The Lagos State Government continues to upgrade the center's infrastructure, incorporating modern ICT tools, data analytics, and automation to improve response time and efficiency.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { year: '2007', event: 'IPXCOM installs Nigeria\'s first call center. 767 / 112 unified emergency number launched under Governor Fashola.' },
                { year: '2010+', event: 'System scales to handle millions of calls annually. Multi-agency dispatch integration expanded.' },
                { year: '2015+', event: 'VMware server upgrades and cyber-secure technology refresh delivered by IPXCOM.' },
                { year: '2025', event: '15M+ emergency calls in 11 months. 11,000+ verified incidents managed. System still fully operational.' },
              ].map(({ year, event }, i) => (
                <div key={i} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '52px', flexShrink: 0, fontFamily: "'Orbitron', sans-serif", fontSize: '0.72rem', fontWeight: 700, color: '#ffb627', textAlign: 'right' }}>{year}</div>
                  <div style={{ width: '8px', height: '8px', background: '#ffb627', borderRadius: '50%', flexShrink: 0, marginTop: '0.3rem' }} />
                  <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.65, margin: 0, flex: 1 }}>{event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why This Matters — IPXCOM Positioning */}
        <div style={{ background: '#0a1018', border: '1px solid rgba(0,217,255,0.15)', padding: 'clamp(2rem, 4vw, 3rem)', marginBottom: '5rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(to right, #00d9ff, #00ff87)' }} />
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>WHY THIS MATTERS — IPXCOM POSITIONING</p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', fontWeight: 700, color: '#ffffff', marginBottom: '1.5rem' }}>Core Strengths Demonstrated</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {[
              'Mission-critical infrastructure design',
              'High-volume telecom systems engineering',
              'Multi-agency command integration',
              'Proven long-term system reliability',
              'Deployment success in complex, high-risk environments',
              'VOIP, databases, analytics, and agent training',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <CheckCircle size={14} color="#00d9ff" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                <p style={{ color: '#e2e8f0', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Takeaway Quote */}
        <div style={{ borderLeft: '4px solid #ffb627', paddingLeft: '2rem', marginBottom: '5rem' }}>
          <p style={{ color: '#ffffff', fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1rem, 2vw, 1.4rem)', fontWeight: 700, lineHeight: 1.5, marginBottom: '0.75rem' }}>
            "IPXCOM helped establish one of Africa's largest emergency communication platforms — still operating today, handling tens of millions of calls annually and coordinating real-time response across a 20+ million population megacity."
          </p>
          <p style={{ color: '#64748b', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', margin: 0 }}>
            IPXCOM Engineering Library · ENG-LIB-2026-015 · Lagos State 767 Case Study
          </p>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', borderTop: '1px solid rgba(255,182,39,0.12)', paddingTop: '4rem' }}>
          <p style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>READY TO DISCUSS YOUR REQUIREMENTS?</p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 700, color: '#ffffff', marginBottom: '1rem' }}>
            Mission-Critical Infrastructure<br />
            <span style={{ color: '#ffb627' }}>Engineered to Last.</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.75, maxWidth: '500px', margin: '0 auto 2.5rem' }}>
            Talk to IPXCOM engineers about emergency communications, public safety platforms, or any mission-critical infrastructure requirement.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#ffb627', color: '#06090d', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '1rem 2.5rem', textDecoration: 'none' }}>
              Talk to an Engineer <ArrowRight size={14} />
            </Link>
            <Link href="/engineering-library" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(255,182,39,0.4)', color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '1rem 2.5rem', textDecoration: 'none' }}>
              ← Engineering Library
            </Link>
          </div>
        </div>

      </div>

      {/* ── STORY NAVIGATION ─────────────────────────────────────────── */}
      <div style={{ background: '#06090d', borderTop: '1px solid rgba(255,182,39,0.12)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem clamp(2rem, 8vw, 8rem)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <Link href="/stories/spacex-falcon9" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textDecoration: 'none', gap: '0.25rem' }}>
            <span style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>← Previous Story</span>
            <span style={{ color: '#00d9ff', fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', fontWeight: 700 }}>SpaceX Falcon 9 Telemetry</span>
          </Link>
          <Link href="/" style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none' }}>
            ↑ All Stories
          </Link>
          <Link href="/africa/somaliland-data-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', textDecoration: 'none', gap: '0.25rem' }}>
            <span style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Next Story →</span>
            <span style={{ color: '#ffb627', fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', fontWeight: 700 }}>Somaliland Data Center</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
