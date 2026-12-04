/**
 * IPXCOM Homepage — Phase 3 Redesign
 * Sections numbered #IPX-01 through #IPX-10 for prospecting reference.
 * Each section has id="ipx-0N" anchor for direct linking.
 */

import { useState } from 'react';
import { Link } from 'wouter';
import LoRaWANSection from '@/components/LoRaWANSection';
import { DataCenterProgram, VenezuelaProgram } from './HomePrograms';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

// ── CDN image URLs ────────────────────────────────────────────────────────────
const IMG_LAGOS_OPS   = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image3_3b9c4bd0.png';
const IMG_LAGOS_767   = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image2_627d08dd.png';
const IMG_HERO        = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/nznavy-hero-beach-landing_a3f7da19.jpg';
const IMG_FIELD       = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/nznavy-rocky-island-approach_d4c09418.jpg';
const IMG_HELICOPTER  = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/nznavy-helicopter-satellite_e3ceb673.jpg';
const IMG_NZ_BEACH    = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/nznavy-beach-landing-hires_32b76b41.jpg';
const IMG_NZ_FRIGATE  = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/nznavy-frigate-hires_81483d14.jpg';
const IMG_HOSPITAL    = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/v2-hospital-tech-V7y7pPhpMbyrgEZZKkoYbi.webp';
const IMG_AWARD       = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/v2-award-moment-3NriJgTTiHKh3SnRHrYaGV.webp';
const IMG_UN          = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/v2-un-monitoring-CRbPfWiWG6C4rwQyFSkZjx.webp';

// ── Reusable section code badge ───────────────────────────────────────────────
function SectionCode({ code, label }: { code: string; label: string }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
      <span style={{
        background: 'rgba(0,217,255,0.12)',
        border: '1px solid rgba(0,217,255,0.4)',
        color: '#00d9ff',
        fontFamily: "'Fira Code', monospace",
        fontSize: '0.65rem',
        fontWeight: 700,
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        padding: '0.3rem 0.75rem',
      }}>
        {code}
      </span>
      <span style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
        {label}
      </span>
    </div>
  );
}

// ── #IPX-01 NZ Navy More Detail (helicopter photos) ─────────────────────────
const IMG_HELI_SATELLITE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_BGNxT2_image_811c0753.png';
const IMG_HELI_LANDING   = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_brRpCS_image_fbece576.png';

function NZNavyMoreDetail() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <button
          onClick={() => setOpen(!open)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,217,255,0.1)', border: '1px solid #00d9ff', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.75rem 1.5rem', cursor: 'pointer' }}
        >
          {open ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          {open ? 'Less Detail' : 'More Detail'}
        </button>
      </div>
      {open && (
        <div style={{ marginTop: '2rem', borderTop: '1px solid rgba(0,217,255,0.15)', paddingTop: '2.5rem' }}>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>NZ Navy Helicopter Operations · Raoul Island</p>
          <div className="ipx-grid-2-tight" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '0' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '360px', overflow: 'hidden', background: '#080c10', flexShrink: 0 }}>
                <img src={IMG_HELI_SATELLITE} alt="NZ Navy helicopter airlifting satellite dish equipment to Raoul Island"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
              </div>
              <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.82rem', lineHeight: 1.65, marginTop: '0.85rem', marginBottom: 0 }}>
                NZ Navy helicopter airlifts VSAT satellite dish equipment to the Raoul Island hilltop installation site — the only viable method of delivery to the remote summit.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '360px', overflow: 'hidden', background: '#080c10', flexShrink: 0 }}>
                <img src={IMG_HELI_LANDING} alt="NZ Navy helicopter landing at Raoul Island station building"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
              </div>
              <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.82rem', lineHeight: 1.65, marginTop: '0.85rem', marginBottom: 0 }}>
                NZ Navy helicopter delivers the IPX crew and equipment to the island station. No roads, no port — every piece of gear arrived by sea or air.
              </p>
            </div>
          </div>
          <p style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.82rem', lineHeight: 1.65, marginTop: '1.5rem', marginBottom: 0 }}>
            NZ Navy determines safest passage — sometimes by Zodiac and when the seas are too rough, deliver by helicopter.
          </p>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '0.75rem', marginBottom: 0 }}>
            Site Repaired · Feb 21, 2026
          </p>
        </div>
      )}
    </div>
  );
}

export default function NewHome() {
  return (
    <div className="bg-[#0a0f14] text-white">

      {/* ══════════════════════════════════════════════════════════════════════
          HERO — full viewport
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[680px] flex items-end overflow-hidden">
        <img
          src={IMG_HERO}
          alt="IPXCOM global operations team"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f14] via-[#0a0f14]/60 to-[#0a0f14]/30" />
        <div className="relative z-10 w-full pb-24 md:pb-32">
          <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
            <p className="text-[#00d9ff] font-mono text-sm tracking-[0.3em] uppercase mb-5" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.8)' }}>
              IPXCOM · Est. 2001 · 100 Countries
            </p>
            <h1
              className="font-bold leading-[1.0] mb-7"
              style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
            >
              <span style={{ textShadow: '0 2px 12px rgba(0,0,0,0.9)' }}>When It Has<br />
              to <span className="text-[#00d9ff]">Work.</span></span>
            </h1>
            <Link href="/past-performance" className="inline-flex items-center gap-2 mb-5 text-[#00d9ff] font-['Fira_Code'] tracking-widest uppercase border-b border-[#00d9ff]/40 pb-0.5 hover:border-[#00d9ff] transition-colors" style={{ fontSize: '0.85rem', fontWeight: 700 }}>
              <span style={{fontSize:'0.75rem'}}>◆</span> IPXCOM Global Delivery Network — Operational Proof
            </Link>
            <p className="text-gray-100 text-xl md:text-2xl max-w-lg mb-6 leading-relaxed font-light" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.8)' }}>
              IPXCOM provides the Field Engineers and Supervision to deliver 248 installs, for the infrastructure to monitor the world for Nuclear Tests.
            </p>
            <p className="text-gray-400 max-w-xl mb-10 leading-relaxed" style={{ fontSize: '1rem', borderLeft: '3px solid rgba(0,217,255,0.4)', paddingLeft: '1rem' }}>
              Since 2018 IPXCOM has been working hard to deliver and maintain this United Nations network. Inquire how IPX can deploy our 100 field engineers on your next global project.
            </p>
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 px-7 py-3 bg-[#00d9ff] text-[#0a0f14] font-bold text-xs tracking-widest uppercase hover:bg-white transition-colors duration-300">
                Talk to an Engineer <ArrowRight size={13} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROOF STRIP ── */}
      <section className="bg-[#0d1520] border-y border-white/5" style={{ marginTop: '0' }}>
        <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-white/10">
          {[
            { value: '248+', label: 'Sites Worldwide' },
            { value: '100+', label: 'Countries' },
            { value: '25',   label: 'Years Operating' },
            { value: '0',    label: 'Security Breaches' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center md:px-8">
              <div className="font-bold text-4xl md:text-5xl text-[#00d9ff] mb-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>{value}</div>
              <div className="text-gray-300 text-xs tracking-widest uppercase">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          #IPX-01 — NZ NAVY · RAOUL ISLAND · UN CTBTO · 248 GLOBAL STATIONS
      ══════════════════════════════════════════════════════════════════════ */}
      {/* Full-width header bar — IPX Pacific */}
      <div id="ipx-01" style={{ width: '100%', background: '#000000', padding: '0.75rem clamp(2rem, 8vw, 8rem)' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#ffffff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>IPX</span>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#00d9ff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>PACIFIC</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.4rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid rgba(0,217,255,0.5)', background: 'rgba(0,217,255,0.08)', padding: '0.2rem 0.6rem' }}>
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', fontWeight: 700, color: '#00d9ff', letterSpacing: '0.15em' }}>IPX-01</span>
          </div>
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', color: '#94a3b8', letterSpacing: '0.15em', textTransform: 'uppercase' }}>International Project · 100 Engineers · 248 Sites</span>
        </div>
      </div>
      <section style={{ background: '#0a0f14', paddingTop: '5rem', paddingBottom: '5rem' }}>

        {/* Section code + header */}
        <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '2rem', paddingRight: '2rem', marginBottom: '1.5rem' }}>
          <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            NEW ZEALAND NAVY · RAOUL ISLAND · UN NUCLEAR TEST BAN TREATY · CTBTO · 248 GLOBAL STATIONS
          </p>
          <p style={{ color: '#e2e8f0', fontSize: '1.15rem', lineHeight: 1.6 }}>
            When the United Nations needed to get there — IPX team arranges a NZ Navy Frigate and Zodiac Crew to get to shore and install.
          </p>
        </div>

        {/* Exact composite NZ Navy image — two photos + captions as provided */}
        <div style={{ margin: '0 0 3rem 0', padding: 0 }}>
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_PJFWar_image_1c68cfae.png"
            alt="New Zealand Navy Frigate delivers IPX to Raoul Island — two photos with captions"
            style={{ width: '100%', display: 'block', margin: 0, padding: 0 }}
          />
        </div>

        {/* Copy + UN CTBTO fully merged + tech stack */}
        <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '2rem', paddingRight: '2rem', gap: '3rem', alignItems: 'start' }}>
          <div>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 700, lineHeight: 1.2, color: '#ffffff', marginBottom: '1.25rem' }}>
              No road. No port.<br /><span style={{ color: '#00d9ff' }}>No problem.</span><br />IPXCOM gets the job done.
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
              IPXCOM provides the Field Engineers and 24×7 Supervision to deliver 248 installs, and continued maintenance for the site infrastructure to monitor the world for Nuclear Tests.
            </p>
            {/* UN CTBTO data strip */}
            <div style={{ borderTop: '1px solid rgba(0,217,255,0.15)', borderBottom: '1px solid rgba(0,217,255,0.15)', padding: '1.25rem 0', marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0' }}>
              {[
                { n: '248', sub: 'Global Stations' },
                { n: '100+', sub: 'IPXCOM Engineers' },
                { n: '8-Yr', sub: 'Contract' },
                { n: '100', sub: 'Countries' },
              ].map(({ n, sub }, i) => (
                <div key={sub} style={{ textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(0,217,255,0.1)' : 'none', padding: '0.5rem' }}>
                  <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.3rem', fontWeight: 700, color: '#00d9ff' }}>{n}</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.2rem' }}>{sub}</div>
                </div>
              ))}
            </div>
            <p style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
              UN AGENCY · CTBTO · Comprehensive Nuclear-Test-Ban Treaty · IMS Network
            </p>
            {/* Technology Stack */}
            <div style={{ background: 'rgba(0,217,255,0.04)', border: '1px solid rgba(0,217,255,0.15)', padding: '1.25rem 1.5rem' }}>
              <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.9rem', fontWeight: 700 }}>
                TECHNOLOGY DEPLOYED · ALL 248 SITES
              </p>
              <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 1rem' }}>
                {[
                  { icon: '📡', tech: 'VSAT', desc: 'Primary satellite backhaul' },
                  { icon: '🛰', tech: 'BGAN', desc: 'Iridium / Inmarsat backup' },
                  { icon: '📶', tech: '5G / LTE', desc: 'Where terrestrial available' },
                  { icon: '🌐', tech: 'Starlink', desc: 'LEO augmentation' },
                  { icon: '📻', tech: '802.11 Wireless', desc: 'Site-local mesh' },
                  { icon: '🔌', tech: 'Fiber Terrestrial', desc: 'Urban & coastal sites' },
                  { icon: '🖥', tech: 'Cisco', desc: 'Core routing & switching' },
                  { icon: '⚡', tech: 'APC Power', desc: 'UPS & power conditioning' },
                ].map(({ icon, tech, desc }) => (
                  <div key={tech} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', lineHeight: 1.4 }}>{icon}</span>
                    <div>
                      <span style={{ color: '#e2e8f0', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', fontWeight: 700 }}>{tech}</span>
                      <span style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem' }}> · {desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <p style={{ color: '#cbd5e1', fontSize: '1.1rem', lineHeight: 1.75, marginBottom: '1.25rem', marginTop: '2rem' }}>
              When the United Nations CTBTO needed communications infrastructure
              on a remote Pacific island with no road access, IPXCOM deployed by sea —
              NZ Navy Zodiac boats through the surf, equipment unloaded on the beach.
              A1 care by NZ Navy and the Network went live.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
              Part of IPXCOM's 8-year contract to support the Comprehensive Nuclear-Test-Ban Treaty
              Organisation's International Monitoring System — 248 stations across 100 countries
              detecting seismic, hydroacoustic, infrasound, and radionuclide signatures worldwide.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              Each of the 248 stations required a custom multi-technology communications stack —
              VSAT as primary backhaul, BGAN and Starlink as redundant paths, 802.11 wireless
              for site-local mesh, Cisco routing and switching, and APC power conditioning to
              ensure 24×7 uptime in some of the world's most remote and hostile environments.
            </p>
            <NZNavyMoreDetail />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          #IPX-02 — OIL & GAS SERVICES
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="ipx-02" style={{ background: '#06090d', padding: 0 }}>
        {/* Header bar */}
        <div style={{ width: '100%', background: '#000000', padding: '0.75rem clamp(2rem, 8vw, 8rem)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
            <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#ffffff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>IPX OIL &amp;</span>
            <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#00d9ff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>GAS SERVICES</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid rgba(0,217,255,0.5)', background: 'rgba(0,217,255,0.08)', padding: '0.2rem 0.6rem' }}>
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', fontWeight: 700, color: '#00d9ff', letterSpacing: '0.15em' }}>IPX-02</span>
          </div>
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', color: '#94a3b8', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Oil &amp; Gas · SCADA · VSAT · Field Comms · 25 Years</span>
          </div>
        </div>

        {/* LoRaWAN SCADA — Lead Subject */}
        <LoRaWANSection />

        <div style={{ padding: 'clamp(3rem, 6vw, 5rem) clamp(2rem, 8vw, 8rem)', background: '#06090d' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            {/* Hero row */}
            <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start', marginBottom: '3rem' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', border: '1px solid rgba(0,217,255,0.3)', background: 'rgba(0,217,255,0.06)', padding: '0.35rem 0.9rem', marginBottom: '1.5rem' }}>
                  <div style={{ width: '5px', height: '5px', background: '#00d9ff', borderRadius: '50%' }} />
                  <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>IPXCOM · OIL &amp; GAS CAPABILITIES · EST. 2001</span>
                </div>
                <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)', fontWeight: 900, lineHeight: 1.15, color: '#ffffff', marginBottom: '1.25rem' }}>
                  Decision Support<br /><span style={{ color: '#00d9ff' }}>Solutions.</span>
                </h2>
                <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.85, marginBottom: '1rem' }}>
                  IPX Principals are oil and gas executives who understand the workflow cycle of overseas operations. Exploratory wells, seismic programs, pipeline projects, and military projects all share common denominators — and IPX has designed specific solutions for each.
                </p>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                  <strong style={{ color: '#ffffff' }}>IPX provides extensive communications networks that deliver improved productivity and add value to overseas operations.</strong>
                </p>

                {/* 12 services grid */}
                <div style={{ fontFamily: "'Fira Code', monospace", color: '#00d9ff', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.85rem' }}>IPX OFFERS PROVEN APPLICATIONS INCLUDING:</div>
                <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem', marginBottom: '2rem' }}>
                  {[
                    'Cyber Security and Networks',
                    'RIG Site COMS Packages',
                    'VOIP & Business Phone Systems',
                    'IoT — LoRa WAN & 802.11 Wireless',
                    'Motorola UHF / VHF Radio Networks',
                    'Starlink & Mobile Phone Solutions',
                    'Gateways — Long Distance, Cell, PSTN',
                    'Security Camera Solutions',
                    'Video Conferencing',
                    'Low Cost SCADA Services',
                    'Telemedicine',
                    'Solar and Generator Power Solutions',
                  ].map((svc, i) => (
                    <div key={svc} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '0.58rem', color: '#00d9ff', fontWeight: 700, minWidth: 22, paddingTop: '0.15rem' }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ color: '#e2e8f0', fontSize: '0.9rem', lineHeight: 1.6 }}>{svc}</span>
                    </div>
                  ))}
                </div>

                <Link href="/oil-gas" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#0a0f14', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.85rem 1.75rem', textDecoration: 'none' }}>
                  Full Oil &amp; Gas Capabilities →
                </Link>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_yXxTM4_image_4c5bc927.png"
                  alt="Oil & Gas Field Construction Site"
                  style={{ width: '100%', height: 320, objectFit: 'cover', display: 'block', border: '1px solid rgba(0,217,255,0.15)' }}
                />
                {/* Stat strip */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: '1px solid rgba(0,217,255,0.15)', background: '#0a0f14' }}>
                  {[
                    { n: '25+', sub: 'Years in Field Ops' },
                    { n: '125+', sub: 'Tower Sites Deployed' },
                    { n: '500+', sub: 'Sites USA · EU · Africa · AU · Asia' },
                  ].map(({ n, sub }, i) => (
                    <div key={sub} style={{ textAlign: 'center', padding: '1rem', borderRight: i < 2 ? '1px solid rgba(0,217,255,0.12)' : 'none' }}>
                      <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1.4rem', fontWeight: 700, color: '#00d9ff' }}>{n}</div>
                      <div style={{ color: '#94a3b8', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.2rem' }}>{sub}</div>
                    </div>
                  ))}
                </div>
                {/* Track record strip */}
                <div style={{ background: '#0a0f14', border: '1px solid rgba(0,217,255,0.12)', padding: '1.25rem 1.5rem' }}>
                  <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>TRACK RECORD</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {[
                      { client: 'UN CTBTO — Nuclear Test Ban Treaty', detail: 'World\'s Most Extreme Sites · 248 Geophone Installs · Ongoing PM & Site Down Management' },
                      { client: 'World Bank & African Dev. Bank', detail: '37 African Countries · Infrastructure & VSAT Projects' },
                      { client: 'Shell / Vivo Energy', detail: 'Africa — 17 Countries · Full-Service VSAT' },
                      { client: 'Addax Petroleum', detail: 'West Africa — 125 Tower Sites' },
                      { client: 'Lambda Energy / Wood Group', detail: 'Middle East & Caspian · SCADA Networks' },
                    ].map(({ client, detail }) => (
                      <div key={client} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', borderBottom: '1px solid rgba(0,217,255,0.07)', paddingBottom: '0.5rem' }}>
                        <span style={{ width: 6, height: 6, background: '#00d9ff', display: 'inline-block', flexShrink: 0, marginTop: '0.35rem' }} />
                        <div>
                          <div style={{ color: '#ffffff', fontSize: '0.82rem', fontWeight: 600 }}>{client}</div>
                          <div style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.08em' }}>{detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════════════════
          #IPX-03 — IPX VENEZUELA · OIL · GAS · MINERALS
      ══════════════════════════════════════════════════════════════════════ */}
      <VenezuelaProgram />
      {/* ══════════════════════════════════════════════════════════════════════
          #IPX-04 — IPXCOM DATA CENTER SERVICES
      ══════════════════════════════════════════════════════════════════════ */}
      <DataCenterProgram />
      {/* ══════════════════════════════════════════════════════════════════════
          #IPX-05 — NORTHROP GRUMMAN AWARD · BLUE FORCE TRACKING
      ══════════════════════════════════════════════════════════════════════ */}
      {/* Full-width header bar — IPX Defense */}
      <div id="ipx-05" style={{ width: '100%', background: '#000000', padding: '0.75rem clamp(2rem, 8vw, 8rem)' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#ffffff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>IPX</span>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#00d9ff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>DEFENSE</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.4rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid rgba(0,217,255,0.5)', background: 'rgba(0,217,255,0.08)', padding: '0.2rem 0.6rem' }}>
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', fontWeight: 700, color: '#00d9ff', letterSpacing: '0.15em' }}>IPX-05</span>
          </div>
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', color: '#94a3b8', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Defense · Blue Force Tracking · 17 Earth Stations</span>
        </div>
      </div>
      <section style={{ background: '#0a0f14' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem clamp(2rem, 6vw, 6rem)' }}>
          <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <p className="text-[#00d9ff] font-mono text-xs tracking-[0.3em] uppercase mb-5">
                NORTHROP GRUMMAN · SUPPLIER EXCELLENCE AWARD
              </p>
              <p className="text-white font-bold mb-5" style={{ fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.05em', fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}>
                IPXCOM System Integration Experts
              </p>
              <h2 className="font-bold leading-tight mb-6" style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
                Beat 3,000 competitors.<br /><span className="text-[#00d9ff]">Won the award.</span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-5">
                Northrop Grumman, Comtech, and ViaSat selected IPXCOM to deploy
                17 Earth Stations globally for Blue Force Tracking — the battlefield
                command-and-control system that keeps soldiers alive.
              </p>
              <p className="text-gray-400 leading-relaxed mb-10">
                Seven years. 99.999% uptime. Northrop Grumman's highest supplier honor,
                awarded for extraordinary performance in mission-critical defense infrastructure.
              </p>
              <div className="grid grid-cols-3 gap-8 mb-8">
                {[
                  { n: '7 yrs',   sub: 'Contracted' },
                  { n: '99.999%', sub: 'Network Uptime' },
                  { n: '#1',      sub: 'of 3,000+ Suppliers' },
                ].map(({ n, sub }) => (
                  <div key={sub} className="border-l-2 border-[#00d9ff]/30 pl-4">
                    <div className="font-bold text-2xl text-[#00d9ff]" style={{ fontFamily: "'Orbitron', sans-serif" }}>{n}</div>
                    <div className="text-gray-500 text-xs mt-1">{sub}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Medal image — right column */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.25rem' }}>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_TBO5Jn_image_48ddf457.png"
                alt="IPX Wins Northrop Grumman Supplier Excellence Award — full medallion"
                style={{ width: '100%', maxWidth: '480px', height: 'auto', objectFit: 'contain' }}
              />
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 900, fontSize: 'clamp(1rem, 2vw, 1.4rem)', color: '#ffffff', letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1.3, margin: 0 }}>
                  US ARMY<br />
                  <span style={{ color: '#00d9ff' }}>BLUE FORCE TRACKER</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          #IPX-06A — SPACEX FALCON 9 · AFRICA GROUND PARTNER
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="ipx-06a" style={{ background: '#06090d', borderTop: '1px solid rgba(0,217,255,0.08)' }}>

          {/* Full-width header bar — IPX Africa SpaceX */}
          <div style={{ width: '100%', background: '#000000', padding: '0.75rem clamp(2rem, 6vw, 6rem)' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
              <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#ffffff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>IPX AFRICA</span>
              <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#00d9ff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>SPACEX</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.4rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid rgba(0,217,255,0.5)', background: 'rgba(0,217,255,0.08)', padding: '0.2rem 0.6rem' }}>
                <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', fontWeight: 700, color: '#00d9ff', letterSpacing: '0.15em' }}>IPX-06a</span>
              </div>
              <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', color: '#94a3b8', letterSpacing: '0.15em', textTransform: 'uppercase' }}>SpaceX · Falcon 9 · Africa Ground Partner · 2012–2019</span>
            </div>
          </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(3rem, 6vw, 5rem) clamp(2rem, 6vw, 6rem)' }}>
          {/* Top row: text left, building photo right */}
          <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', marginBottom: '3rem' }}>
            <div>
              <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '0.1rem' }}>
                IPXCOM AFRICA · <span style={{ color: '#00d9ff', fontWeight: 700 }}>GABON</span>
              </p>
              <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                SPACEX · FALCON 9 · CREW DRAGON · 2012–2019
              </p>
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1.25rem' }}>
                Chosen by SpaceX<br />as Africa's Ground Partner<br /><span style={{ color: '#00d9ff' }}>for Falcon 9 Telemetry.</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.85, marginBottom: '1.25rem', maxWidth: '520px' }}>
                IPXCOM deployed a hybrid satellite + fiber network on the roof of our HQ Offices in Port Gentil, Gabon — with proven services for oil and gas companies across West Africa. SpaceX chose this rooftop to install their telemetry infrastructure, supporting early commercial launch tracking and communications in an architecture now standard in modern LEO networks.
              </p>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '2rem', maxWidth: '520px', fontFamily: "'Fira Code', monospace", color: '#94a3b8' }}>
                Early Falcon 9: Dec 8, 2010 — First Dragon test flight · May 22, 2012 — First ISS cargo mission · Dec 21, 2015 — First Successful Booster Landing
              </p>
              <div style={{ display: 'flex', gap: '2.5rem', marginBottom: '2.5rem' }}>
                {[
                  { n: '20',       sub: 'Falcon 9 Missions' },
                  { n: '7×24×365', sub: 'Telemetry Support' },
                  { n: '37',       sub: 'African Countries' },
                ].map(({ n, sub }) => (
                  <div key={sub}>
                    <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', fontWeight: 700, color: '#00d9ff' }}>{n}</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.72rem', fontFamily: "'Fira Code', monospace", letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.2rem' }}>{sub}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Link href="/stories/spacex-falcon9" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.35)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.85rem 1.75rem', textDecoration: 'none' }}>
                  Read the Full Story <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            {/* IPXCOM Gabon HQ building — SpaceX used this building for their telemetry station */}
            <div style={{ position: 'relative' }}>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image3_d0cf4f86.png"
                alt="IPXCOM Gabon HQ building — SpaceX telemetry station host, Port Gentil"
                style={{ width: '100%', height: '420px', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
              />
              <div style={{ background: 'rgba(0,0,0,0.80)', padding: '10px 14px' }}>
                <p style={{ color: '#ffffff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 3px 0', fontWeight: 700 }}>IPXCOM OFFICES IN GABON</p>
                <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase', margin: 0 }}>SpaceX utilized our building to build their telemetry station</p>
              </div>
            </div>
          </div>

          {/* Two rooftop installation photos */}
          <div className="ipx-grid-2-tight" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image5_93ce33e1.jpeg"
                alt="IPXCOM team installing SpaceX telemetry tracking antenna on Gabon rooftop"
                style={{ width: '100%', height: '320px', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
              />
              <p style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.6rem' }}>IPXCOM crew installs the SpaceX telemetry tracking mount on the Gabon rooftop</p>
            </div>
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image4_b1c7896a.png"
                alt="Completed SpaceX telemetry dish on IPXCOM Gabon rooftop with city view"
                style={{ width: '100%', height: '320px', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
              />
              <p style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.6rem' }}>Completed SpaceX telemetry dish on IPXCOM Gabon rooftop — Port Gentil city visible below</p>
            </div>
          </div>

          {/* FiberSat section */}
          <div className="ipx-grid-2" style={{ borderTop: '1px solid rgba(0,217,255,0.15)', paddingTop: '3rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>IPXCOM AFRICA · IPXCOM FIBERSAT</p>
              <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(0.95rem, 1.8vw, 1.35rem)', fontWeight: 700, color: '#ffffff', marginBottom: '1.25rem', whiteSpace: 'nowrap' }}>
                The Gabon Rooftop Was Part of the <span style={{ color: '#00d9ff' }}>Falcon 9 Telemetry Network.</span>
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                The IPX Africa Gabon rooftop telemetry site was part of IPXCOM's FiberSat network and served as a critical node in the Falcon 9 / Dragon mission tracking chain — the mid-Atlantic telemetry handoff point in a 3-leg global tracking architecture: Florida (launch / NASA) → Gabon (IPX rooftop telemetry + FiberSat) → New Zealand (downrange tracking).
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                The system supported Falcon 9 launches and Dragon missions (NASA CRS program) from 2012 to ~2017. IPXCOM provided Fiber + VSAT redundancy, 24×7 telemetry support, and real-time data relay during critical flight windows.
              </p>
              <div style={{ borderLeft: '2px solid #00d9ff', paddingLeft: '1rem', marginBottom: '1.5rem' }}>
                <p style={{ color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.75, margin: 0, fontStyle: 'italic' }}>
                  "SpaceX chose FiberSat for their Telemetry Station for the new Dragon Program"
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  'Provides Internet access, Ethernet transport and colocation services',
                  'Serves NetCentric and MultiNational Corporate customer connections worldwide',
                  'Fiber in African Metro Areas · VSAT Teleport Services on Fiber On-Ramps',
                  'Best-in-Class Provisioning for Hybrid Networks — Fiber & VSAT',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', marginTop: '0.2rem', flexShrink: 0 }}>▸</span>
                    <span style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.65 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/image4_eb01da62.png"
                alt="SpaceX Dragon spacecraft over Africa — FiberSat telemetry network"
                style={{ width: '100%', height: '340px', objectFit: 'cover', objectPosition: 'center top', display: 'block', marginBottom: '1rem' }}
              />
              <div style={{ background: 'rgba(0,217,255,0.05)', border: '1px solid rgba(0,217,255,0.2)', padding: '1.25rem' }}>
                <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem', fontWeight: 700 }}>3-LEG GLOBAL TRACKING ARCHITECTURE</p>
                {[
                  { leg: '01', loc: 'Florida', detail: 'Launch / NASA' },
                  { leg: '02', loc: 'Gabon', detail: 'IPX Rooftop Telemetry + FiberSat' },
                  { leg: '03', loc: 'New Zealand', detail: 'Downrange Tracking' },
                ].map(({ leg, loc, detail }) => (
                  <div key={leg} style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', fontWeight: 700, minWidth: '20px' }}>{leg}</span>
                    <span style={{ color: '#ffffff', fontSize: '0.85rem', fontWeight: 600, minWidth: '100px' }}>{loc}</span>
                    <span style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem' }}>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          #IPX-06B — LAGOS STATE 767 EMERGENCY CALL CENTER · VOIP TECH
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="ipx-06b" style={{ background: '#06090d', padding: 0 }}>

          {/* Full-width header bar — IPX Africa Lagos State */}
          <div style={{ width: '100%', background: '#000000', padding: '0.75rem clamp(2rem, 8vw, 8rem)' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
              <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#ffffff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>IPX AFRICA</span>
              <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#00d9ff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>LAGOS STATE</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.4rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid rgba(0,217,255,0.5)', background: 'rgba(0,217,255,0.08)', padding: '0.2rem 0.6rem' }}>
                <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', fontWeight: 700, color: '#00d9ff', letterSpacing: '0.15em' }}>IPX-06b</span>
              </div>
              <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', color: '#94a3b8', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Lagos State · 767 Emergency Network · 15+ Years Operational</span>
            </div>
          </div>

        <div style={{ position: 'relative', width: '100%', minHeight: '680px', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <img src={IMG_LAGOS_OPS} alt="Lagos 767 Emergency Operations Center"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', display: 'block' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(6,9,13,0.97) 0%, rgba(6,9,13,0.88) 50%, rgba(6,9,13,0.45) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,9,13,1) 0%, transparent 30%)' }} />
          <div style={{ position: 'relative', zIndex: 10, width: '100%', padding: 'clamp(2.5rem, 5vw, 4rem) clamp(2rem, 8vw, 8rem)', paddingTop: 'clamp(2.5rem, 5vw, 4rem)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '3rem' }}>
            <div style={{ maxWidth: '680px', flex: '1 1 auto' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', border: '1px solid rgba(255,182,39,0.4)', background: 'rgba(255,182,39,0.08)', padding: '0.4rem 1rem', marginBottom: '1.75rem' }}>
                <div style={{ width: '6px', height: '6px', background: '#ffb627', borderRadius: '50%' }} />
                <span style={{ color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
                  IPXCOM AFRICA · <span style={{ color: '#ffb627', fontWeight: 700 }}>NIGERIA</span> · LAGOS STATE · 767 EMERGENCY NETWORK · 15+ YEARS OPERATIONAL
                </span>
              </div>
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1.5rem' }}>
                Powering One of Africa's Largest<br />Emergency Call Systems —<br /><span style={{ color: '#ffb627' }}>Still Operational 15+ Years Later.</span>
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1rem', maxWidth: '620px' }}>
                IPXCOM designed and deployed the Lagos State 767 Emergency Network — supporting tens of millions of calls annually and coordinating real-time response across police, fire, medical, and traffic agencies in a 20+ million population megacity.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '580px' }}>
                Built for reliability, scalability, and real-time coordination, the 767 system continues to serve as a cornerstone of public safety — demonstrating the power of VOIP infrastructure engineered correctly from day one.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                <Link href="/past-performance" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#ffb627', color: '#06090d', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.9rem 2rem', textDecoration: 'none' }}>
                  View Operational Proof <ArrowRight size={14} />
                </Link>
                <Link href="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(255,182,39,0.4)', color: '#ffb627', fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.9rem 2rem', textDecoration: 'none' }}>
                  Mission-Critical Solutions
                </Link>
              </div>
            </div>
            <div style={{ flexShrink: 0, width: 'clamp(140px, 14vw, 200px)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
              <img src={IMG_LAGOS_767} alt="Lagos State 767 / 112 Emergency Number Campaign"
                style={{ width: '100%', borderRadius: '4px', border: '1px solid rgba(255,182,39,0.25)', boxShadow: '0 0 40px rgba(255,182,39,0.12)' }} />
              <p style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', textAlign: 'center', margin: 0 }}>Lagos State Official Campaign</p>
            </div>
          </div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.72)', padding: '10px 16px', zIndex: 2 }}>
            <p style={{ color: '#ffffff', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', margin: 0 }}>
              Lagos State 767 Emergency Network · IPXCOM Deployed & Operated · <span style={{ color: '#ffb627' }}>20M+ Annual Calls · 15+ Years Continuous Service</span>
            </p>
          </div>
        </div>
        {/* Metrics bar */}
        <div style={{ background: '#0a0f14', borderTop: '1px solid rgba(255,182,39,0.12)', borderBottom: '1px solid rgba(255,182,39,0.12)' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(2rem, 6vw, 6rem)', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
            {[
              { value: '15M+',     label: 'Calls (11 Months, 2025)',   sub: 'Verified operational data' },
              { value: '20M+',     label: 'Total Annual Call Traffic',  sub: 'Lagos State 767 system' },
              { value: '11,000+',  label: 'Emergency Incidents',        sub: 'Managed per year' },
              { value: '24×7×365', label: 'Mission-Critical Ops',       sub: 'Zero planned downtime' },
              { value: '15+ Yrs',  label: 'Continuous Service',         sub: 'Since IPXCOM deployment' },
            ].map(({ value, label, sub }, i) => (
              <div key={i} style={{ padding: '1.75rem 1rem', textAlign: 'center', borderRight: i < 4 ? '1px solid rgba(255,182,39,0.08)' : 'none' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.2rem, 2.5vw, 1.75rem)', fontWeight: 700, color: '#ffb627', marginBottom: '0.3rem' }}>{value}</div>
                <div style={{ color: '#e2e8f0', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.2rem' }}>{label}</div>
                <div style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          #IPX-10 — IPX INDIA · CUSTOM SOFTWARE · AI · CLOUD · OPENCLAW
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="ipx-10" style={{ background: '#080d12', borderTop: '1px solid rgba(0,217,255,0.08)' }}>
        <div style={{ width: '100%', background: '#000000', padding: '0.75rem clamp(2rem, 8vw, 8rem)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#ffffff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>IPX INDIA</span>
            <span style={{ color: '#475569', fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, letterSpacing: '0.08em' }}>·</span>
            <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', fontWeight: 900, color: '#00d9ff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>SOFTWARE & AI</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.4rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid rgba(0,217,255,0.5)', background: 'rgba(0,217,255,0.08)', padding: '0.2rem 0.6rem' }}>
              <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', fontWeight: 700, color: '#00d9ff', letterSpacing: '0.15em' }}>IPX-10</span>
            </div>
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', color: '#94a3b8', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Global engineering · secure AI delivery · cloud & automation</span>
          </div>
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(3rem, 6vw, 5rem) clamp(2rem, 8vw, 8rem)' }}>
          <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <SectionCode code="AI DELIVERY" label="IPXCOM India · Global engineering hub" />
              <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 3.8vw, 3rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', marginBottom: '1.25rem' }}>
                AI Built for<br /><span style={{ color: '#00d9ff' }}>Real Work.</span>
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.85, marginBottom: '2rem', maxWidth: '650px' }}>
                IPXCOM India pairs global delivery scale with practical AI engineering. We turn approved use cases into durable capabilities — focused on measurable value, secure integration, clear human ownership, and the workflows your team already relies on.
              </p>

              <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                {[
                  { num: '01', title: 'AI Strategy & Readiness', desc: 'Prioritize the workflows, data boundaries, owners, and outcomes that matter first.' },
                  { num: '02', title: 'Secure Model Integration', desc: 'Design model access, privacy controls, guardrails, and observability into the architecture.' },
                  { num: '03', title: 'Workflow & Agent Delivery', desc: 'Connect AI to real operations, from insight and analysis to controlled multi-step automation.' },
                  { num: '04', title: 'Governance & Enablement', desc: 'Equip teams with deployment controls, adoption training, and a path for continuous improvement.' },
                ].map(({ num, title, desc }) => (
                  <div key={num} style={{ background: 'rgba(0,217,255,0.035)', border: '1px solid rgba(0,217,255,0.13)', padding: '1.2rem' }}>
                    <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', marginBottom: '0.45rem' }}>{num}</div>
                    <div style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.45rem' }}>{title}</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.55 }}>{desc}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href="/india#artificial-intelligence" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#00d9ff', color: '#06090d', fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', padding: '0.9rem 1.3rem', textDecoration: 'none' }}>
                  Explore AI Delivery <ArrowRight size={14} />
                </a>
                <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(0,217,255,0.35)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.13em', textTransform: 'uppercase', padding: '0.9rem 1.3rem', textDecoration: 'none' }}>
                  Discuss an AI Use Case <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <aside style={{ background: '#0a0f14', border: '1px solid rgba(0,217,255,0.16)', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
              <p style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.24em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Operational AI model</p>
              <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.2rem, 2.4vw, 1.8rem)', fontWeight: 800, lineHeight: 1.25, color: '#ffffff', marginBottom: '1.5rem' }}>From opportunity<br />to accountable operation.</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '1.75rem' }}>
                {[
                  { step: '01', title: 'Map', detail: 'Identify high-value, repeatable work and the data it needs.' },
                  { step: '02', title: 'Design', detail: 'Select the right models, integrations, controls, and success measures.' },
                  { step: '03', title: 'Deploy', detail: 'Release with human checkpoints, access boundaries, and operational visibility.' },
                  { step: '04', title: 'Improve', detail: 'Measure adoption, performance, cost, and value over time.' },
                ].map(({ step, title, detail }) => (
                  <div key={step} style={{ display: 'grid', gridTemplateColumns: '2.4rem 1fr', gap: '0.75rem', alignItems: 'start' }}>
                    <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', fontWeight: 700, paddingTop: '0.15rem' }}>{step}</span>
                    <div>
                      <div style={{ color: '#e2e8f0', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.2rem' }}>{title}</div>
                      <div style={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.5 }}>{detail}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: '1px solid rgba(0,217,255,0.12)', paddingTop: '1.25rem', gap: '0.75rem' }}>
                {[
                  { value: '20+', label: 'Engineers' },
                  { value: '100+', label: 'Projects' },
                  { value: '10+', label: 'Years Together' },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <div style={{ color: '#00d9ff', fontFamily: "'Orbitron', sans-serif", fontSize: '1.2rem', fontWeight: 900 }}>{value}</div>
                    <div style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.57rem', letterSpacing: '0.09em', textTransform: 'uppercase', marginTop: '0.25rem' }}>{label}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          THREE CAPABILITIES — image-led, one sentence each
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#0d1520] py-28 md:py-40">
        <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
          <div className="mb-20">
            <p className="text-[#00d9ff] font-mono text-xs tracking-[0.3em] uppercase mb-4">WHAT WE DO</p>
            <h2 className="font-bold leading-tight" style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              Three capabilities.<br /><span className="text-[#00d9ff]">One team.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <Link href="/services#build">
              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-7" style={{ aspectRatio: '4/3' }}>
                  <img src={IMG_FIELD} alt="Field engineers deploying satellite infrastructure at sunrise"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <p className="text-[#00d9ff] font-mono text-xs tracking-widest uppercase mb-3">BUILD</p>
                <h3 className="font-bold text-xl mb-3 group-hover:text-[#00d9ff] transition-colors" style={{ fontFamily: "'Orbitron', sans-serif" }}>Infrastructure in Days</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Rocky coastlines, remote islands, conflict zones — IPXCOM arrives by boat, helicopter, or 4WD and has the network live in days.</p>
                <span className="inline-flex items-center gap-2 text-[#00d9ff] text-sm font-medium">Explore <ArrowRight size={14} /></span>
              </div>
            </Link>
            <Link href="/services#operate">
              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-7" style={{ aspectRatio: '4/3' }}>
                  <img src={IMG_HOSPITAL} alt="Healthcare technology infrastructure"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <p className="text-[#00ff87] font-mono text-xs tracking-widest uppercase mb-3">OPERATE</p>
                <h3 className="font-bold text-xl mb-3 group-hover:text-[#00ff87] transition-colors" style={{ fontFamily: "'Orbitron', sans-serif" }}>24 × 7 × 365</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Global NOC, zero-trust cybersecurity, managed field operations. We run what we build — no handoff, no gap, no excuse.</p>
                <span className="inline-flex items-center gap-2 text-[#00ff87] text-sm font-medium">Explore <ArrowRight size={14} /></span>
              </div>
            </Link>
            <Link href="/services#intelligence">
              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-7" style={{ aspectRatio: '4/3' }}>
                  <img src={IMG_UN} alt="UN CTBTO international monitoring facility"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <p className="text-[#ffb627] font-mono text-xs tracking-widest uppercase mb-3">INTELLIGENCE</p>
                <h3 className="font-bold text-xl mb-3 group-hover:text-[#ffb627] transition-colors" style={{ fontFamily: "'Orbitron', sans-serif" }}>Data Becomes Decisions</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">SCADA platforms, digital twins, real-time analytics — from wellheads to war rooms, raw data becomes operational clarity.</p>
                <span className="inline-flex items-center gap-2 text-[#ffb627] text-sm font-medium">Explore <ArrowRight size={14} /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTORS — mission-critical industries, icon grid
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-[#0a0f14]">
        <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
          <div className="mb-20">
            <p className="text-[#00d9ff] font-mono text-xs tracking-[0.3em] uppercase mb-4">SECTORS</p>
            <h2 className="font-bold leading-tight" style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              Where failure<br /><span className="text-[#00d9ff]">is not an option.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
            {[
              { label: 'Energy & Oil & Gas',       icon: '⚡', accent: '#00d9ff' },
              { label: 'Defense & Government',      icon: '🛡',  accent: '#00ff87' },
              { label: 'UN & International Bodies', icon: '🌐', accent: '#ffb627' },
              { label: 'Healthcare & Emergency',    icon: '🏥', accent: '#00d9ff' },
              { label: 'Mining & Resources',        icon: '⛏',  accent: '#00ff87' },
              { label: 'Maritime & Offshore',       icon: '🚢', accent: '#ffb627' },
              { label: 'Broadcast & Media',         icon: '📡', accent: '#00d9ff' },
              { label: 'Education & Research',      icon: '🎓', accent: '#00ff87' },
            ].map(({ label, icon, accent }) => (
              <Link key={label} href="/industries">
                <div className="bg-[#0d1520] p-8 flex flex-col gap-4 cursor-pointer group hover:bg-[#111d2e] transition-colors min-h-[140px]">
                  <span className="text-3xl">{icon}</span>
                  <span className="font-bold text-sm leading-tight" style={{ fontFamily: "'Orbitron', sans-serif" }}>{label}</span>
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: accent }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          FINAL CTA
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-36 md:py-52 bg-[#0d1520]">
        <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 text-center">
          <p className="text-[#00d9ff] font-mono text-xs tracking-[0.3em] uppercase mb-6">READY?</p>
          <h2 className="font-bold leading-tight mb-8" style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.8rem, 4vw, 3.5rem)' }}>
            A Quarter-Century of Trusted Connectivity —<br />
            <span className="text-[#00d9ff]">From Critical Infrastructure to Real-Time Command Systems.</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-lg mx-auto mb-14 leading-relaxed">
            Tell us where. Tell us when.<br />We'll handle the rest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="px-12 py-4 bg-[#00d9ff] text-[#0a0f14] font-bold text-sm tracking-widest uppercase hover:bg-white transition-colors duration-300">
                Schedule a Consultation
              </button>
            </Link>
            <Link href="/past-performance">
              <button className="px-12 py-4 border border-white/20 text-white text-sm tracking-widest uppercase hover:border-[#00d9ff]/50 hover:text-[#00d9ff] transition-colors duration-300">
                View Past Performance
              </button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
