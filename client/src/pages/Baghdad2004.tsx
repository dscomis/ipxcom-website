import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const IMG_BAGHDAD = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_AtlchT_image_fb9326b2.png";

export default function Baghdad2004() {
  return (
    <div style={{ background: '#0f1419', minHeight: '100vh', color: '#ffffff' }}>
      <Navigation />

      {/* ── HERO ── */}
      <div style={{ position: 'relative', width: '100%', height: '70vh', minHeight: '480px', overflow: 'hidden' }}>
        <img
          src={IMG_BAGHDAD}
          alt="IPXCOM field engineer, Baghdad Iraq, January 2004"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'right center', display: 'block', filter: 'brightness(1.0)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(15,20,25,0.95) 0%, rgba(15,20,25,0.80) 35%, rgba(15,20,25,0.20) 60%, rgba(15,20,25,0.05) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,20,25,0.85) 0%, transparent 25%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 'clamp(2rem, 6vw, 6rem) clamp(2rem, 8vw, 8rem)', paddingBottom: '4rem' }}>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            BAGHDAD · IRAQ · JANUARY 2004
          </p>
          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 700, lineHeight: 1.1, color: '#ffffff', marginBottom: '1rem', maxWidth: '700px' }}>
            IPXCOM Supports<br />
            <span style={{ color: '#00d9ff' }}>Our Troops.</span>
          </h1>
          <p style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.8rem', letterSpacing: '0.1em' }}>
            Comis wins prestigious IPX Salesman of the Month Award — Baghdad, January 2004
          </p>
        </div>
      </div>

      {/* ── STORY BODY ── */}
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: 'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 4vw, 2.5rem)' }}>

        {/* Back link */}
        <Link href="/" style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '3rem' }}>
            ← Back to Home
        </Link>

        {/* Mission overview */}
        <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.4rem', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem', marginTop: '0' }}>
          The Mission
        </h2>
        <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.85, marginBottom: '1.5rem' }}>
          In January 2004, with coalition forces actively engaged across Iraq, IPXCOM deployed 6 field engineers to Baghdad to deliver mission-critical IT and Communications infrastructure. This was not a remote deployment from a safe base — it was boots on the ground, in-country, under armed escort for the full duration.
        </p>
        <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.85, marginBottom: '1.5rem' }}>
          The assignment: install, configure, and commission communications systems supporting coalition force operations. Four and a half weeks later. Network live. Mission complete.
        </p>
        <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.85, marginBottom: '1.5rem' }}>
          The project was a 5-year duration engagement with the Sandi Group, Louis Berger, Parsons, Lucent, DynCorp, US Army, and various Baghdad-based companies.
        </p>
        <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.85, marginBottom: '3rem' }}>
          The deployment also included travel to and from the Green Zone — Saddam's Palace — to meet L. Paul Bremer, Head of the Coalition Provisional Authority (CPA) and the top civilian authority governing Iraq after the fall of Saddam Hussein, to discuss various infrastructure projects.
        </p>

        {/* Stats strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', background: '#0a0f14', border: '1px solid rgba(0,217,255,0.15)', borderRadius: '4px', padding: '2rem', marginBottom: '3rem' }}>
          {[
            { n: '4.5 wks', sub: 'In-Country' },
            { n: '2004', sub: 'Baghdad, Iraq' },
            { n: '1st', sub: 'Defense Deployment' },
          ].map(({ n, sub }) => (
            <div key={sub} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.6rem', fontWeight: 700, color: '#00d9ff', marginBottom: '0.35rem' }}>{n}</div>
              <div style={{ color: '#64748b', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* What it took */}
        <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.4rem', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem' }}>
          What It Took
        </h2>
        <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.85, marginBottom: '1.5rem' }}>
          Most technology companies deploy to safe environments — data centers, corporate campuses, controlled facilities. IPXCOM deploys where the mission demands. Baghdad in January 2004 meant navigating active conflict zones, operating under armed escort, and maintaining the composure to deliver precision technical work under extraordinary pressure.
        </p>
        <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.85, marginBottom: '3rem' }}>
          The IPXCOM engineer on the ground won the company's Salesman of the Month Award for the Baghdad deployment — not because of a sales quota, but because of what it represented: the willingness to go where others won't, and the capability to deliver when it matters most.
        </p>

        {/* The principle */}
        <div style={{ background: 'linear-gradient(135deg, rgba(0,217,255,0.06) 0%, rgba(0,217,255,0.02) 100%)', border: '1px solid rgba(0,217,255,0.2)', borderRadius: '4px', padding: '2.5rem', marginBottom: '3rem' }}>
          <p style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', fontWeight: 700, color: '#ffffff', lineHeight: 1.4, margin: 0 }}>
            When it has to work,<br />
            <span style={{ color: '#00d9ff' }}>IPXCOM goes where others don't.</span>
          </p>
        </div>

        {/* Context — defense track record */}
        <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.4rem', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem' }}>
          A Pattern, Not a One-Off
        </h2>
        <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.85, marginBottom: '1.5rem' }}>
          The Baghdad deployment was part of a broader defense track record that includes the Northrop Grumman Blue Force Tracking program — 17 Earth Stations deployed globally for battlefield command-and-control, earning IPXCOM the Northrop Grumman Supplier Excellence Award from a field of 3,000 competitors.
        </p>
        <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.85, marginBottom: '3rem' }}>
          From Pacific islands accessible only by NZ Navy frigate and Zodiac, to the streets of Baghdad under armed escort, to 248 CTBTO monitoring stations across 100 countries — IPXCOM's history is a record of showing up where the mission is hardest.
        </p>

        {/* CTA */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/past-performance" style={{ display: 'inline-block', background: '#00d9ff', color: '#0f1419', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.85rem 2rem', textDecoration: 'none' }}>
              Full 25-Year Timeline →
          </Link>
          <Link href="/contact" style={{ display: 'inline-block', border: '1px solid rgba(0,217,255,0.4)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.85rem 2rem', textDecoration: 'none' }}>
              Talk to an Engineer
          </Link>
        </div>

      </div>

      {/* ── STORY NAVIGATION ─────────────────────────────────────────── */}
      <div style={{ background: '#06090d', borderTop: '1px solid rgba(0,217,255,0.12)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem clamp(2rem, 8vw, 8rem)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ color: '#2d3748', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            ← Previous
          </div>
          <Link href="/" style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none' }}>
            ↑ All Stories
          </Link>
          <Link href="/stories/spacex-falcon9" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', textDecoration: 'none', gap: '0.25rem' }}>
            <span style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Next Story →</span>
            <span style={{ color: '#00d9ff', fontFamily: "'Orbitron', sans-serif", fontSize: '0.85rem', fontWeight: 700 }}>SpaceX Falcon 9 Telemetry</span>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
