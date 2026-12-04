import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ArrowRight, Radio, Satellite, Globe, Zap } from "lucide-react";

// ── CDN assets ────────────────────────────────────────────────────────────────
const VIDEO_SPACEX   = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_7sISZM_IPXSPACEX_1ddb8d5d.mp4';
const IMG_DISH         = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image2_7a9b63e0.png';
const IMG_TRACKING     = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image7_54b31fa7.png';
const IMG_AFRICA_MAP   = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image4_c2b2c507.png';
const IMG_DRAGON_AFRICA = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image4_eb01da62.png';
const IMG_FALCON9_LAUNCH = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image6_8ee2b4e0.png';

export default function SpaceX() {
  return (
    <div className="min-h-screen bg-[#06090d] text-white">
      <Navigation />

      {/* ══════════════════════════════════════════════════════════════════════
          HERO — full-bleed video autoplay
      ══════════════════════════════════════════════════════════════════════ */}
      <section style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        {/* Video backdrop */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        >
          <source src={VIDEO_SPACEX} type="video/mp4" />
        </video>

        {/* Gradient overlays */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(6,9,13,0.95) 0%, rgba(6,9,13,0.75) 55%, rgba(6,9,13,0.3) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,9,13,1) 0%, transparent 40%)' }} />

        {/* Hero content */}
        <div style={{ position: 'relative', zIndex: 10, width: '100%', padding: 'clamp(6rem, 12vw, 10rem) clamp(2rem, 8vw, 8rem) clamp(4rem, 8vw, 6rem)' }}>
          <div style={{ maxWidth: '760px' }}>

            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', border: '1px solid rgba(0,217,255,0.4)', background: 'rgba(0,217,255,0.07)', padding: '0.4rem 1rem', marginBottom: '2rem' }}>
              <div style={{ width: '6px', height: '6px', background: '#00d9ff', borderRadius: '50%' }} />
              <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
                SPACEX FALCON 9 · CREW DRAGON · PORT GENTIL, GABON · 2012–2019
              </span>
            </div>

            {/* Headline */}
            <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.05, color: '#ffffff', marginBottom: '1.5rem' }}>
              Chosen by SpaceX.<br />
              Tracking Falcon 9<br />
              <span style={{ color: '#00d9ff' }}>Across the Atlantic.</span>
            </h1>

            {/* Subheadline */}
            <p style={{ color: '#cbd5e1', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '1rem', maxWidth: '640px' }}>
              IPXCOM deployed a hybrid satellite + fiber network on the roof of our HQ offices in Port Gentil, Gabon — with proven services for oil and gas companies across West Africa. SpaceX chose IPX's rooftop to install their telemetry infrastructure, supporting early commercial launch tracking and communications for Falcon 9 and Crew Dragon missions.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '600px' }}>
              An architecture now standard in modern LEO networks including SpaceX. From liftoff at NASA Kennedy Space Center to handoff across the Indian Ocean — IPXCOM held the middle leg of one of the most demanding telemetry chains in commercial spaceflight history.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/past-performance" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#06090d', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.9rem 2rem', textDecoration: 'none' }}>
                Full Past Performance <ArrowRight size={14} />
              </Link>
              <Link href="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.35)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.9rem 2rem', textDecoration: 'none' }}>
                Talk to an Engineer
              </Link>
            </div>

          </div>
        </div>

        {/* Bottom caption */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.7)', padding: '10px 16px', zIndex: 2 }}>
          <p style={{ color: '#ffffff', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', margin: 0 }}>
            IPXCOM · SpaceX Africa Ground Partner · Falcon 9 Telemetry · <span style={{ color: '#00d9ff' }}>Port Gentil, Gabon · 2012–2019</span>
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          METRICS BAR
      ══════════════════════════════════════════════════════════════════════ */}
      <div style={{ background: '#0a0f14', borderTop: '1px solid rgba(0,217,255,0.12)', borderBottom: '1px solid rgba(0,217,255,0.12)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(2rem, 6vw, 6rem)', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {[
            { value: '20',      label: 'Falcon 9 Missions',      sub: 'NASA CRS contract total' },
            { value: '3-Leg',   label: 'Tracking Architecture',  sub: 'KSC · Gabon · New Zealand' },
            { value: '7×24×365', label: 'Support Model',          sub: 'Zero-downtime telemetry' },
            { value: '37',      label: 'African Countries',       sub: 'IPX ground presence' },
          ].map(({ value, label, sub }, i) => (
            <div key={i} style={{ padding: '1.75rem 1rem', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(0,217,255,0.08)' : 'none' }}>
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.2rem, 2.5vw, 1.75rem)', fontWeight: 700, color: '#00d9ff', marginBottom: '0.3rem' }}>{value}</div>
              <div style={{ color: '#e2e8f0', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.2rem' }}>{label}</div>
              <div style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          THE MISSION — split layout: text left, dish photo right
      ══════════════════════════════════════════════════════════════════════ */}
      <section style={{ background: '#06090d', padding: 'clamp(4rem, 8vw, 7rem) clamp(2rem, 8vw, 8rem)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>

          {/* Text */}
          <div>
            <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              THE MISSION
            </p>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', fontWeight: 800, lineHeight: 1.15, color: '#ffffff', marginBottom: '1.5rem' }}>
              Africa's Critical Link<br />
              in the Falcon 9<br />
              <span style={{ color: '#00d9ff' }}>Tracking Chain.</span>
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.85, marginBottom: '1.25rem' }}>
              The SpaceX Falcon 9 Program required a three-station global tracking architecture to maintain continuous telemetry coverage from liftoff through orbital insertion. Primary tracking originated at US facilities in Florida and Texas. Downrange tracking was handled by IPXCOM's HQ Gabon node — providing Atlantic coverage and equatorial tracking, with fiber relay into the global backbone connecting to New Zealand stations.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.85, marginBottom: '1.5rem' }}>
              IPXCOM deployed a redundant hybrid satellite + fiber broadband infrastructure on the roof of its Gabon headquarters, connected directly to the IPX Data Center and staffed with local support personnel around the clock. The facility downloaded and linked SpaceX telemetry data from both the Falcon 9 rocket and the Crew Dragon spacecraft during the critical phases of each mission.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.85 }}>
              Key milestones: December 8, 2010 — first Dragon spacecraft test flight. May 22, 2012 — first ISS cargo mission under NASA contract. December 21, 2015 — first successful Falcon 9 booster landing. NASA extended the CRS contract to 20 total launches through 2019 — with IPXCOM providing uninterrupted ground support for the full programme.
            </p>
          </div>

          {/* Dish photo */}
          <div style={{ position: 'relative' }}>
            <img
              src={IMG_DISH}
              alt="IPX International VSAT dish installation — Port Gentil, Gabon, SpaceX ground station"
              style={{ width: '100%', height: '520px', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
            />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.75)', padding: '10px 14px' }}>
              <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', margin: 0 }}>
                IPX International · VSAT Ground Station · Port Gentil, Gabon
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          TRACKING ARCHITECTURE — full-width diagram + explanation
      ══════════════════════════════════════════════════════════════════════ */}
      <section style={{ background: '#0a0f14', padding: 'clamp(4rem, 8vw, 7rem) clamp(2rem, 8vw, 8rem)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

          <div style={{ marginBottom: '3rem' }}>
            <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              TRACKING ARCHITECTURE
            </p>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', fontWeight: 800, lineHeight: 1.15, color: '#ffffff' }}>
              Three Stations. One Mission.<br />
              <span style={{ color: '#00d9ff' }}>IPXCOM Held the Middle.</span>
            </h2>
          </div>

          {/* Diagram + legend side by side */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'start' }}>

            {/* Diagram */}
            <div>
              <img
                src={IMG_TRACKING}
                alt="SpaceX Dragon / ISS / NASA TDRS tracking architecture diagram"
                style={{ width: '100%', objectFit: 'contain', display: 'block', background: '#ffffff', padding: '1.5rem' }}
              />
              <p style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.75rem' }}>
                Source: NASA — Dragon / ISS / TDRS tracking relay architecture
              </p>
            </div>

            {/* Three-leg breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                {
                  leg: 'LEG 1',
                  location: 'Kennedy Space Center, Florida',
                  role: 'Launch through mid-Atlantic telemetry. NASA monitors Falcon 9 from liftoff to the halfway point across the Atlantic Ocean.',
                  color: '#00d9ff',
                  icon: <Zap size={18} />,
                },
                {
                  leg: 'LEG 2 — IPXCOM',
                  location: 'Port Gentil, Gabon, Africa',
                  role: 'IPXCOM HQ Gabon rooftop node — Atlantic coverage and equatorial tracking. Hybrid satellite + fiber relay into global backbone. 7×24×365 staffed. SpaceX Partner Teleport.',
                  color: '#00ff87',
                  icon: <Radio size={18} />,
                },
                {
                  leg: 'LEG 3',
                  location: 'New Zealand',
                  role: 'Final tracking station receives handoff from IPXCOM Gabon across the Indian Ocean, completing global telemetry coverage for orbital insertion.',
                  color: '#ffb627',
                  icon: <Globe size={18} />,
                },
              ].map(({ leg, location, role, color, icon }) => (
                <div key={leg} style={{ borderLeft: `3px solid ${color}`, paddingLeft: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                    <span style={{ color }}>{icon}</span>
                    <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', color, fontWeight: 700 }}>{leg}</span>
                  </div>
                  <p style={{ color: '#e2e8f0', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.3rem' }}>{location}</p>
                  <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.7, margin: 0 }}>{role}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          AFRICA FOOTPRINT — map + text
      ══════════════════════════════════════════════════════════════════════ */}
      <section style={{ background: '#06090d', padding: 'clamp(4rem, 8vw, 7rem) clamp(2rem, 8vw, 8rem)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '5rem', alignItems: 'center' }}>

          {/* Text */}
          <div>
            <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              AFRICA GROUND PRESENCE
            </p>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, lineHeight: 1.15, color: '#ffffff', marginBottom: '1.5rem' }}>
              IPX AFRICA 37 Countries.<br />
              <span style={{ color: '#00d9ff' }}>One Continent-Wide Network.</span>
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.85, marginBottom: '1.25rem' }}>
              The SpaceX partnership was built on a foundation that took years to construct. IPXCOM's Port Gentil, Gabon headquarters anchors a continent-wide infrastructure network spanning over 37 African countries — with fiber and VSAT service centers, on-ground engineers, and local support personnel deployed across the continent.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.85, marginBottom: '2rem' }}>
              This ground presence — built for clients including Shell, Trafigura, Addax/Pan-Ocean Energy, and the BOAD 8-Nation VSAT Network — gave SpaceX the reliable, redundant broadband infrastructure it needed for a mission-critical telemetry application. No other Africa-based partner could offer the same combination of fiber, VSAT, data center, and 24/7 local staffing.
            </p>

            {/* Key projects */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                'SpaceX Falcon 9 Telemetry — Port Gentil, Gabon',
                'Lagos 767 Emergency Call Center — 20M+ calls/yr',
                'Trafigura — Congo & Nigeria',
                'BOAD 8-Nation VSAT Network',
                'Addax / Pan-Ocean Energy — Gabon Jungle',
                'DynCorp — Uyo Nigeria Airport',
              ].map((project) => (
                <div key={project} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '6px', height: '6px', background: '#00d9ff', borderRadius: '50%', flexShrink: 0 }} />
                  <span style={{ color: '#94a3b8', fontSize: '0.88rem', fontFamily: "'Fira Code', monospace" }}>{project}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Africa map */}
          <div>
            <img
              src={IMG_AFRICA_MAP}
              alt="IPX Africa coverage map — 32+ countries, service centers and VSAT support engineers"
              style={{ width: '100%', objectFit: 'contain', display: 'block', background: '#ffffff', padding: '1.5rem' }}
            />
            <p style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.75rem' }}>
              IPX Africa — Service centers and on-ground VSAT & IT support engineers across 37 countries
            </p>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          FALCON 9 LAUNCH — full-width cinematic photo
      ══════════════════════════════════════════════════════════════════════ */}
      <section style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
        <img
          src={IMG_FALCON9_LAUNCH}
          alt="Falcon 9 launch from Kennedy Space Center — IPXCOM provided Africa ground tracking"
          style={{ width: '100%', height: 'clamp(320px, 50vw, 600px)', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,9,13,0.85) 0%, transparent 50%)' }} />
        <div style={{ position: 'absolute', bottom: '2rem', left: 'clamp(2rem, 8vw, 8rem)', right: 'clamp(2rem, 8vw, 8rem)' }}>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>FALCON 9 LAUNCH · KENNEDY SPACE CENTER</p>
          <p style={{ color: '#e2e8f0', fontSize: '1rem', fontFamily: "'Orbitron', sans-serif", fontWeight: 700, margin: 0 }}>IPXCOM Gabon — Africa’s critical downrange tracking node for every mission.</p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          DRAGON SPACECRAFT CALLOUT — dark, cinematic
      ══════════════════════════════════════════════════════════════════════ */}
      <section style={{ background: '#0a0f14', padding: 'clamp(4rem, 8vw, 6rem) clamp(2rem, 8vw, 8rem)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

          {/* Dragon over Africa image */}
          <div>
            <img
              src={IMG_DRAGON_AFRICA}
              alt="SpaceX Dragon spacecraft over Africa — Sahara and Horn of Africa visible below"
              style={{ width: '100%', height: '420px', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
            />
            <p style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.75rem' }}>
              SpaceX Dragon Spacecraft over Africa · IPXCOM Gabon node provided mid-Atlantic telemetry coverage
            </p>
          </div>

          {/* Text */}
          <div>
            <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              CREW DRAGON · CRS PROGRAMME
            </p>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 800, lineHeight: 1.2, color: '#ffffff', marginBottom: '1.25rem' }}>
              Supporting Dragon's First<br />
              Operational CRS Flight.
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.85, marginBottom: '1rem' }}>
              Dragon launched on its first operational Cargo Resupply Services (CRS) flight on 8 October 2012 — a milestone in commercial spaceflight. IPXCOM's Gabon facility provided telemetry and tracking support broadband through the critical phases of the Dragon Mission, maintaining the mid-Atlantic link that kept SpaceX and NASA in continuous contact with the spacecraft.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.85 }}>
              NASA initially contracted SpaceX for 12 operational missions under CRS-1, later extending the contract with 8 additional flights — bringing the total to 20 launches through 2019. IPXCOM was proud to provide vital SpaceX partner support for Africa operations across the full duration of the programme.
            </p>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          CLOSING CTA
      ══════════════════════════════════════════════════════════════════════ */}
      <section style={{ background: '#06090d', padding: 'clamp(5rem, 10vw, 8rem) clamp(2rem, 8vw, 8rem)', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
            WHEN IT HAS TO WORK
          </p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1.25rem' }}>
            From Rocket Telemetry<br />
            to Emergency Networks —<br />
            <span style={{ color: '#00d9ff' }}>IPXCOM Delivers.</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.8, marginBottom: '3rem' }}>
            A quarter-century of trusted connectivity. From SpaceX Falcon 9 launches to Lagos State emergency systems, from UN nuclear monitoring to US Army battlefield tracking — infrastructure engineered to perform when failure is not an option.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/past-performance" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#06090d', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '1rem 2.5rem', textDecoration: 'none' }}>
              View Past Performance <ArrowRight size={14} />
            </Link>
            <Link href="/africa" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.35)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '1rem 2.5rem', textDecoration: 'none' }}>
              IPXAFRICA Operations
            </Link>
          </div>
        </div>
      </section>

      {/* ── STORY NAVIGATION ─────────────────────────────────────────── */}
      <div style={{ background: '#06090d', borderTop: '1px solid rgba(0,217,255,0.12)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem clamp(2rem, 8vw, 8rem)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <Link href="/stories/baghdad-2004" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textDecoration: 'none', gap: '0.25rem' }}>
            <span style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>← Previous Story</span>
            <span style={{ color: '#00d9ff', fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', fontWeight: 700 }}>Baghdad 2004</span>
          </Link>
          <Link href="/" style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none' }}>
            ↑ All Stories
          </Link>
          <Link href="/engineering-library/015" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', textDecoration: 'none', gap: '0.25rem' }}>
            <span style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Next Story →</span>
            <span style={{ color: '#ffb627', fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', fontWeight: 700 }}>Lagos State 767 Emergency Network</span>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
