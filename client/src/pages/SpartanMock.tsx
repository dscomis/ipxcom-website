import { useState } from 'react';
import {
  Zap, Leaf, Shield, Building2, Wifi, Sun, Wind, Droplets,
  Flame, Battery, Server, Award, ChevronDown, ChevronUp,
  ArrowRight, Phone, Mail, Globe, CheckCircle, Layers,
  Cpu, BarChart3, Clock, Lock, TrendingDown,
} from 'lucide-react';

// ─── CDN Asset URLs ────────────────────────────────────────────────────────────
const VIDEO_DATA_CENTER = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_KNG1Mh_DataCenterRevisedFinal_fd2cc824.mp4';
const VIDEO_SMART_TELEMED = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/SmartTelemed2019_d3ac5f67.mp4';
const VIDEO_BUILD_HOME = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/BuildHomein2Days-ActualConstruction_e443542e.mp4';
const VIDEO_CABANA = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/CabanaHouse_a1f9defd.mp4';
const VIDEO_SMART_AG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/SmartAG2019_1757ab93.mp4';
const VIDEO_SMART_BIZ = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/SmartBiz2019_709fc458.mp4';

const IMG_SHELL_01 = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/shell-01_f5fb34d1.webp';
const IMG_SHELL_06 = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/shell-06_35e9838b.webp';
const IMG_SHELL_07 = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/shell-07_f8a43f9e.webp';
const IMG_SHELL_08 = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/shell-08_dc1a9ec2.webp';

// ─── Section header bar (matches IPXCOM style) ────────────────────────────────
function SectionBar({ index, label, sub }: { index: string; label: string; sub?: string }) {
  return (
    <div style={{ background: '#000000', borderTop: '1px solid rgba(0,217,255,0.15)', borderBottom: '1px solid rgba(0,217,255,0.15)' }}
      className="w-full px-6 py-4 flex items-center gap-4">
      <span style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.7rem', letterSpacing: '0.15em' }}>{index}</span>
      <div className="w-px h-6 bg-[#00d9ff]/30" />
      <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: 'clamp(0.9rem,2.5vw,1.1rem)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        {label}
      </span>
      {sub && (
        <>
          <div className="w-px h-6 bg-[#00d9ff]/20 hidden sm:block" />
          <span style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase' }} className="hidden sm:block">{sub}</span>
        </>
      )}
    </div>
  );
}

// ─── Video player with poster/controls ────────────────────────────────────────
function VideoBlock({ src, title, desc }: { src: string; title: string; desc: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div style={{ background: '#060e1a', border: '1px solid rgba(0,217,255,0.2)', borderRadius: 2 }} className="overflow-hidden">
        <video
          controls
          preload="metadata"
          style={{ width: '100%', display: 'block', maxHeight: 360 }}
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>
      <div>
        <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#00d9ff', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{title}</div>
        <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.6 }}>{desc}</p>
      </div>
    </div>
  );
}

// ─── Stat box ─────────────────────────────────────────────────────────────────
function StatBox({ value, label, color = '#00d9ff' }: { value: string; label: string; color?: string }) {
  return (
    <div style={{ background: 'rgba(0,217,255,0.04)', border: '1px solid rgba(0,217,255,0.12)', padding: '1.25rem 1rem', textAlign: 'center' }}>
      <div style={{ fontFamily: 'Orbitron, sans-serif', color, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 900, letterSpacing: '0.05em' }}>{value}</div>
      <div style={{ fontFamily: 'Fira Code, monospace', color: '#94a3b8', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 4 }}>{label}</div>
    </div>
  );
}

// ─── Power source card ────────────────────────────────────────────────────────
function PowerCard({ icon: Icon, title, desc, color }: { icon: any; title: string; desc: string; color: string }) {
  return (
    <div style={{ background: 'rgba(0,217,255,0.03)', border: '1px solid rgba(0,217,255,0.12)', padding: '1.5rem 1.25rem' }}>
      <div style={{ width: 40, height: 40, background: `${color}18`, border: `1px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
        <Icon style={{ color, width: 20, height: 20 }} />
      </div>
      <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>{title}</div>
      <p style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

// ─── Service card ─────────────────────────────────────────────────────────────
function ServiceCard({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div style={{ borderLeft: '2px solid rgba(0,217,255,0.4)', paddingLeft: '1.25rem', paddingTop: '0.5rem', paddingBottom: '0.5rem' }}>
      <div style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.15em', marginBottom: 4 }}>{num}</div>
      <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>{title}</div>
      <p style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

// ─── Shell building config card ───────────────────────────────────────────────
function ShellCard({ img, title, desc }: { img: string; title: string; desc: string }) {
  return (
    <div style={{ background: '#060e1a', border: '1px solid rgba(0,217,255,0.15)' }}>
      <div style={{ background: '#0a1520', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 200 }}>
        <img src={img} alt={title} style={{ maxWidth: '100%', maxHeight: 200, objectFit: 'contain' }} />
      </div>
      <div style={{ padding: '1rem 1.25rem' }}>
        <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#00d9ff', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>{title}</div>
        <p style={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.55 }}>{desc}</p>
      </div>
    </div>
  );
}

// ─── FAQ accordion ────────────────────────────────────────────────────────────
function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid rgba(0,217,255,0.1)' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', gap: 12 }}
      >
        <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{q}</span>
        {open ? <ChevronUp style={{ color: '#00d9ff', width: 16, height: 16, flexShrink: 0 }} /> : <ChevronDown style={{ color: '#00d9ff', width: 16, height: 16, flexShrink: 0 }} />}
      </button>
      {open && <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.7, paddingBottom: '1rem' }}>{a}</p>}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function SpartanMock() {
  return (
    <div style={{ background: '#0a0f14', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* ── SPARTAN NAV BAR ─────────────────────────────────────────────────── */}
      <nav style={{ background: '#000000', borderBottom: '1px solid rgba(0,217,255,0.2)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: '1.2rem', fontWeight: 900, letterSpacing: '0.1em' }}>SPARTAN</span>
            <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#00d9ff', fontSize: '0.55rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>BUILDINGS · AN IPXCOM COMPANY</span>
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            {['Green Data Centers', 'Smart Buildings', 'LEED', 'Spartan in a Box', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                style={{ fontFamily: 'Fira Code, monospace', color: '#94a3b8', fontSize: '0.7rem', letterSpacing: '0.1em', textDecoration: 'none', textTransform: 'uppercase' }}
                className="hidden lg:block hover:text-[#00d9ff] transition-colors">
                {item}
              </a>
            ))}
            <a href="#contact" style={{ background: '#00d9ff', color: '#060e1a', padding: '0.5rem 1.25rem', fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textDecoration: 'none', textTransform: 'uppercase' }}>
              GET IN TOUCH
            </a>
          </div>
        </div>
      </nav>

      {/* ── MOCK UPGRADE BANNER ─────────────────────────────────────────────── */}
      <div style={{ background: 'linear-gradient(90deg,#00d9ff18,#00d9ff08)', borderBottom: '1px solid rgba(0,217,255,0.3)', padding: '0.6rem 1.5rem', textAlign: 'center' }}>
        <span style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          ◈ MOCK UPGRADE — SPARTANBUILDINGS.COM REDESIGNED IN IPXCOM DARK TACTICAL STYLE ◈
        </span>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 01 — HERO: GREEN DATA CENTER
      ══════════════════════════════════════════════════════════════════════ */}
      <section id="green-data-centers" style={{ background: '#06090d', paddingTop: 'clamp(3rem,6vw,5rem)', paddingBottom: 'clamp(2rem,4vw,4rem)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>

          {/* Hero text */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-block', background: 'rgba(0,217,255,0.08)', border: '1px solid rgba(0,217,255,0.3)', padding: '0.35rem 1rem', marginBottom: '1.25rem' }}>
              <span style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>SPARTAN BUILDINGS × IPXCOM PARTNERS</span>
            </div>
            <h1 style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: 'clamp(1.8rem,5vw,3.2rem)', fontWeight: 900, lineHeight: 1.15, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              LEED-CERTIFIED<br />
              <span style={{ color: '#00d9ff' }}>GREEN DATA CENTERS</span><br />
              BUILT TO LAST
            </h1>
            <p style={{ color: '#94a3b8', fontSize: 'clamp(0.9rem,2vw,1.05rem)', lineHeight: 1.75, maxWidth: 680, marginBottom: '1.5rem' }}>
              Spartan Buildings delivers the world's most sustainable data center infrastructure — LEED-certified SIP shells powered by Solar, Battery Storage, Hydro, Wind, and Gas Turbine hybrid microgrids. Built with low-power server architecture by design. Deployed globally through the IPXCOM operational network and IPXCOM Partners renewable energy supply chain.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {[
                { icon: Sun, label: 'Solar' },
                { icon: Battery, label: 'Battery' },
                { icon: Droplets, label: 'Hydro' },
                { icon: Wind, label: 'Wind' },
                { icon: Flame, label: 'Gas Turbine' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(0,217,255,0.06)', border: '1px solid rgba(0,217,255,0.2)', padding: '0.35rem 0.75rem' }}>
                  <Icon style={{ color: '#00d9ff', width: 14, height: 14 }} />
                  <span style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero video — Data Center */}
          <div style={{ background: '#000000', border: '1px solid rgba(0,217,255,0.25)', marginBottom: '2rem' }}>
            <div style={{ background: '#000000', borderBottom: '1px solid rgba(0,217,255,0.15)', padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, background: '#00d9ff', borderRadius: '50%' }} />
              <span style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>SPARTAN GREEN DATA CENTER — FULL FACILITY WALKTHROUGH</span>
            </div>
            <video controls preload="metadata" style={{ width: '100%', display: 'block', maxHeight: 540 }}>
              <source src={VIDEO_DATA_CENTER} type="video/mp4" />
            </video>
          </div>

          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '1px', background: 'rgba(0,217,255,0.1)', marginBottom: '3rem' }}>
            {[
              { v: 'LEED', l: 'Certified Design', c: '#22c55e' },
              { v: '100%', l: 'Renewable Ready', c: '#00d9ff' },
              { v: '60–80%', l: 'Diesel Reduction', c: '#ffb627' },
              { v: 'PUE < 1.3', l: 'Power Usage Effectiveness', c: '#a78bfa' },
              { v: 'NET ZERO', l: 'Carbon Target', c: '#34d399' },
            ].map(s => (
              <div key={s.l} style={{ background: '#06090d', padding: '1.25rem 1rem', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Orbitron, sans-serif', color: s.c, fontSize: 'clamp(1rem,2.5vw,1.5rem)', fontWeight: 900, letterSpacing: '0.05em' }}>{s.v}</div>
                <div style={{ fontFamily: 'Fira Code, monospace', color: '#64748b', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 02 — POWER STACK: IPXCOM PARTNERS
      ══════════════════════════════════════════════════════════════════════ */}
      <SectionBar index="SB-02" label="IPXCOM PARTNERS POWER STACK" sub="Hybrid Renewable Energy for Data Centers" />
      <section style={{ background: '#080c10', padding: 'clamp(2.5rem,5vw,4rem) 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2.5rem' }} className="grid-cols-1 md:grid-cols-2">
            <div>
              <div style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>POWER ARCHITECTURE</div>
              <h2 style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: 'clamp(1.1rem,3vw,1.6rem)', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem', lineHeight: 1.3 }}>
                ZERO-COMPROMISE ENERGY<br /><span style={{ color: '#00d9ff' }}>FOR MISSION-CRITICAL COMPUTE</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                IPXCOM and IPXCOM Partners deliver a fully integrated renewable power stack for Spartan Green Data Centers. From utility-scale solar arrays and LiFePO4 battery banks to micro-hydro turbines, wind generation, and gas turbine backup — every data center is engineered for 99.999% uptime with a net-zero carbon footprint.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75 }}>
                IPXCOM Partners' 700W–720W bifacial N-Type TOPCon solar panels (22–24% efficiency) combined with containerized BESS (500 kWh – 10 MWh) provide the primary generation layer. IPXCOM's SCADA integration delivers real-time energy visibility, demand response, and predictive maintenance across all power sources.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', alignContent: 'start' }}>
              <StatBox value="700W" label="Partner Panel Output" color="#ffb627" />
              <StatBox value="24%" label="Panel Efficiency" color="#22c55e" />
              <StatBox value="10 MWh" label="Max BESS Capacity" color="#00d9ff" />
              <StatBox value="99.9%" label="MPPT Efficiency" color="#a78bfa" />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1rem' }}>
            <PowerCard icon={Sun} title="Solar PV Arrays" color="#ffb627"
              desc="IPXCOM Partners 700W–720W bifacial dual-glass panels. 22–24% efficiency, 25-year performance warranty. Roof-mount, ground-mount, and carport configurations." />
            <PowerCard icon={Battery} title="Battery Storage (BESS)" color="#00d9ff"
              desc="LiFePO4 containerized systems from 500 kWh to 10 MWh. 6,000+ cycle life, zero thermal runaway, integrated BMS with SCADA telemetry." />
            <PowerCard icon={Droplets} title="Micro-Hydro" color="#38bdf8"
              desc="Run-of-river micro-hydro turbines for sites with water resources. 24/7 baseload generation independent of sun or wind conditions." />
            <PowerCard icon={Wind} title="Wind Generation" color="#34d399"
              desc="Small-to-medium wind turbines (10 kW – 500 kW) integrated into the hybrid microgrid. Complements solar for round-the-clock renewable generation." />
            <PowerCard icon={Flame} title="Gas Turbine Backup" color="#f97316"
              desc="Natural gas or biogas turbine generators as dispatchable backup. Ensures N+1 redundancy for Tier III/IV data center uptime requirements." />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 03 — LOW-POWER SERVER ARCHITECTURE
      ══════════════════════════════════════════════════════════════════════ */}
      <SectionBar index="SB-03" label="LOW-POWER SERVER ARCHITECTURE" sub="Designed for Efficiency · Not Retrofitted" />
      <section style={{ background: '#06090d', padding: 'clamp(2.5rem,5vw,4rem) 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }} className="grid-cols-1 lg:grid-cols-2">
            <div>
              <div style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>SERVER DESIGN PHILOSOPHY</div>
              <h2 style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: 'clamp(1.1rem,3vw,1.5rem)', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem', lineHeight: 1.3 }}>
                EFFICIENCY IS NOT AN OPTION —<br /><span style={{ color: '#00d9ff' }}>IT IS THE SPECIFICATION</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                Spartan Green Data Centers are engineered from the server rack outward. Unlike legacy facilities that bolt on efficiency measures after the fact, every Spartan deployment specifies low-power ARM and RISC-V server architectures, liquid cooling, and AI-driven workload scheduling from day one.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { icon: Cpu, label: 'ARM & RISC-V Server Platforms', desc: '60–80% lower power draw vs x86 for equivalent compute workloads' },
                  { icon: TrendingDown, label: 'PUE Target < 1.3', desc: 'Power Usage Effectiveness well below the industry average of 1.58' },
                  { icon: Lock, label: 'Immersion & Liquid Cooling', desc: 'Eliminates CRAC units — reduces cooling energy by up to 50%' },
                  { icon: BarChart3, label: 'AI Workload Scheduling', desc: 'Shifts compute to peak renewable generation windows automatically' },
                  { icon: Layers, label: 'Modular Density Scaling', desc: 'Start at 50 kW, scale to 5 MW in the same SIP shell footprint' },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <div style={{ width: 32, height: 32, background: 'rgba(0,217,255,0.08)', border: '1px solid rgba(0,217,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                      <Icon style={{ color: '#00d9ff', width: 15, height: 15 }} />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>{label}</div>
                      <p style={{ color: '#64748b', fontSize: '0.78rem', lineHeight: 1.55 }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ background: '#080c10', border: '1px solid rgba(0,217,255,0.15)', padding: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#00d9ff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem', borderBottom: '1px solid rgba(0,217,255,0.15)', paddingBottom: '0.75rem' }}>
                  LEED DATA CENTER CERTIFICATION PATH
                </div>
                {[
                  ['Energy & Atmosphere', 'Optimize energy performance, on-site renewable energy, enhanced commissioning'],
                  ['Water Efficiency', 'Water-cooled systems with closed-loop recycling, rainwater harvesting'],
                  ['Sustainable Sites', 'Site selection, brownfield redevelopment, light pollution reduction'],
                  ['Materials & Resources', 'Construction waste management, recycled content servers & infrastructure'],
                  ['Indoor Environmental Quality', 'Thermal comfort, acoustic performance, low-emission materials'],
                  ['Innovation', 'Exemplary performance credits, LEED Accredited Professional on team'],
                ].map(([cat, detail]) => (
                  <div key={cat} style={{ display: 'flex', gap: '0.75rem', paddingBottom: '0.75rem', marginBottom: '0.75rem', borderBottom: '1px solid rgba(0,217,255,0.06)' }}>
                    <CheckCircle style={{ color: '#22c55e', width: 15, height: 15, flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div style={{ fontFamily: 'Fira Code, monospace', color: '#ffffff', fontSize: '0.72rem', letterSpacing: '0.08em', marginBottom: 2 }}>{cat}</div>
                      <p style={{ color: '#64748b', fontSize: '0.75rem', lineHeight: 1.5 }}>{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(0,217,255,0.1)' }}>
                <StatBox value="GOLD" label="LEED Target Rating" color="#ffb627" />
                <StatBox value="40%" label="Energy Cost Savings" color="#22c55e" />
                <StatBox value="30%" label="Water Use Reduction" color="#38bdf8" />
                <StatBox value="20%" label="CO₂ Reduction vs Baseline" color="#34d399" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 04 — SPARTAN IN A BOX: SIP RAPID BUILD
      ══════════════════════════════════════════════════════════════════════ */}
      <SectionBar index="SB-04" label="SPARTAN IN A BOX" sub="SIP Rapid-Build Technology · Deploy in Days" />
      <section style={{ background: '#080c10', padding: 'clamp(2.5rem,5vw,4rem) 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '2.5rem' }} className="grid-cols-1 lg:grid-cols-2">
            <div>
              <div style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>STRUCTURAL INSULATED PANELS</div>
              <h2 style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: 'clamp(1.1rem,3vw,1.5rem)', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem', lineHeight: 1.3 }}>
                BUILD A DATA CENTER<br /><span style={{ color: '#00d9ff' }}>IN 2 DAYS, NOT 2 YEARS</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                Spartan's SIP (Structural Insulated Panel) technology enables rapid deployment of data center shells anywhere in the world. Panels are factory-numbered, wrapped, and shipped to site — trained crews assemble the complete building envelope in 48–72 hours. No concrete forms. No long lead times. No compromises on structural integrity or thermal performance.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75 }}>
                The same SIP shell technology used for residential and commercial builds is scaled to data center specifications — with enhanced fire ratings, EMI shielding options, and integrated conduit pathways for power and fiber distribution.
              </p>
            </div>
            <div>
              <VideoBlock
                src={VIDEO_BUILD_HOME}
                title="Build a Home in 2 Days — Actual SIP Construction"
                desc="Watch Spartan's certified crews assemble a complete SIP building envelope from factory-numbered panels. The same rapid-build process scales directly to data center deployments."
              />
            </div>
          </div>

          {/* Shell configurations from PDF */}
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>SHELL CONFIGURATIONS — 3D DESIGN RENDERS</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1rem' }}>
              <ShellCard img={IMG_SHELL_01} title="Worker Housing / Barracks" desc="Multi-room residential SIP shell for workforce camps, oil & gas sites, military forward operating bases. Rapid deploy, hurricane-rated." />
              <ShellCard img={IMG_SHELL_06} title="Command & Operations Center" desc="Wall-mounted display, storage, and briefing room configuration. Ideal for data center NOC, security operations, and control rooms." />
              <ShellCard img={IMG_SHELL_07} title="Open-Plan Office / Data Hall" desc="20+ workstation open-plan layout. Scales to server rack rows for edge data center deployments. Full conduit and raised-floor options." />
              <ShellCard img={IMG_SHELL_08} title="Training & Classroom Facility" desc="U-shaped computer lab with 30+ seats. Configurable as a data center training room, network operations classroom, or IT skills center." />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 05 — SMART BUILDINGS & AUTOMATION
      ══════════════════════════════════════════════════════════════════════ */}
      <SectionBar index="SB-05" label="SMART BUILDINGS & AUTOMATION" sub="IoT · BMS · SCADA · Home Automation" />
      <section style={{ background: '#06090d', padding: 'clamp(2.5rem,5vw,4rem) 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '2rem', marginBottom: '3rem' }}>
            <VideoBlock
              src={VIDEO_SMART_BIZ}
              title="Smart Business — Commercial Automation"
              desc="Full commercial building automation: HVAC, lighting, access control, energy management, and SCADA integration. Reduce operational costs 30–50%."
            />
            <VideoBlock
              src={VIDEO_SMART_TELEMED}
              title="Smart Telemedical Facilities"
              desc="Spartan smart building technology applied to telemedical and healthcare facilities. Remote monitoring, automated environmental controls, and secure data connectivity."
            />
            <VideoBlock
              src={VIDEO_SMART_AG}
              title="Smart Agriculture & Rural Infrastructure"
              desc="IoT-enabled agricultural buildings with environmental monitoring, automated irrigation control, and solar-powered off-grid operation for remote farm sites."
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1rem' }}>
            {[
              { num: 'SB-05.1', title: 'Architecture', desc: 'System design team defines all aspects of project functionality. Extensive drawing sets created for each room and operational area.' },
              { num: 'SB-05.2', title: 'Engineering', desc: 'Technical documentation and drawings for all system installations — meeting client needs while ensuring reliability and ease of use.' },
              { num: 'SB-05.3', title: 'Discovery Process', desc: 'Every project begins with structured discovery. Spartan Smart Systems listen to client needs and translate them into smart building specifications.' },
              { num: 'SB-05.4', title: 'System Design', desc: 'Automated design tools model your building systems and present final configurations for client review — accelerating the path to approval.' },
              { num: 'SB-05.5', title: 'Implementation', desc: 'Rough and trim phase engineering complete, then conduit, low-voltage wiring, enclosures, and AV equipment installed with precision.' },
              { num: 'SB-05.6', title: 'Service & Support', desc: 'Complete as-built documentation and programming source code delivered at project sign-off. Every client is a client for life.' },
            ].map(s => <ServiceCard key={s.num} {...s} />)}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 06 — CABANA HOUSE & RESIDENTIAL
      ══════════════════════════════════════════════════════════════════════ */}
      <SectionBar index="SB-06" label="RESIDENTIAL & HOSPITALITY" sub="Cabana · Villa · Smart Home · Hurricane-Rated" />
      <section style={{ background: '#080c10', padding: 'clamp(2.5rem,5vw,4rem) 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }} className="grid-cols-1 lg:grid-cols-2">
            <div>
              <div style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>RESIDENTIAL SIP BUILDS</div>
              <h2 style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: 'clamp(1.1rem,3vw,1.5rem)', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem', lineHeight: 1.3 }}>
                SUSTAINABLE · SMART<br /><span style={{ color: '#00d9ff' }}>HURRICANE-SURVIVABLE</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                From luxury cabana houses to smart villas, Spartan SIP construction delivers residential buildings that are faster to build, more energy-efficient, and structurally superior to conventional framing. Every home is designed to LEED standards with integrated smart home automation, solar-ready electrical systems, and hurricane-rated panel connections.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  'LEED-certified residential design',
                  'Hurricane Category 5 survivability',
                  'R-30 to R-50 insulation values',
                  'Smart home automation pre-wired',
                  'Solar + battery storage ready',
                  '3D architectural walkthroughs included',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 6, height: 6, background: '#00d9ff', flexShrink: 0 }} />
                    <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <VideoBlock
              src={VIDEO_CABANA}
              title="Cabana House — SIP Construction Showcase"
              desc="A complete Spartan cabana house build using SIP panels. Demonstrates the speed, precision, and quality of the Spartan rapid-build process applied to luxury residential construction."
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 07 — WHO WE ARE / COMMITTED TO YOUR MISSION
      ══════════════════════════════════════════════════════════════════════ */}
      <SectionBar index="SB-07" label="COMMITTED TO YOUR MISSION" sub="Systems Integration · Technology Consulting" />
      <section style={{ background: '#06090d', padding: 'clamp(2.5rem,5vw,4rem) 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }} className="grid-cols-1 lg:grid-cols-2">
            <div>
              <div style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>WHO WE ARE</div>
              <h2 style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: 'clamp(1.1rem,3vw,1.5rem)', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem', lineHeight: 1.3 }}>
                FOCUSED ON DELIVERING<br /><span style={{ color: '#00d9ff' }}>EXTRAORDINARY RESULTS</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1rem' }}>
                Spartan Buildings is a systems integration and technology consulting company that aims to help solve sustainability challenges. We deliver smart building technologies with the objective to apply the most modern smart building concepts and net-zero energy innovations towards LEED Certification.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1rem' }}>
                The Spartan Team is driven by a common ethos of helping each client advance their mission. The sense of duty comes from deep within our corporate DNA — the experience of delivering multi-million dollar solutions that span 10-year contracts or one project at a time.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75 }}>
                The work we do on behalf of our clients is often the first of its kind, largest of its kind, goals-exceeding, barrier-overcoming, and bar-raising. We serve Owners, Designers, and Contractors — and we ensure every client is a client for life.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(0,217,255,0.1)', marginBottom: '0.5rem' }}>
                <StatBox value="25+" label="Years Experience" color="#00d9ff" />
                <StatBox value="LEED" label="Certified Projects" color="#22c55e" />
                <StatBox value="100+" label="Countries via IPXCOM" color="#ffb627" />
                <StatBox value="NET ZERO" label="Design Standard" color="#34d399" />
              </div>
              <div style={{ background: 'rgba(0,217,255,0.04)', border: '1px solid rgba(0,217,255,0.15)', padding: '1.25rem' }}>
                <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#00d9ff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>SUSTAINABILITY SERVICES</div>
                {[
                  { title: 'Sustainability Consulting', desc: 'Code-based sustainability compliance for Owners and AEC teams. Comprehensive or itemized services.' },
                  { title: 'LEED Certification Consulting', desc: 'Design and Construction Phase documentation — all credits and exhibits for LEED compliance.' },
                  { title: 'Building Envelope Commissioning', desc: 'SIP supply, commissioning, and performance verification for building envelope systems.' },
                  { title: 'Building Certifications', desc: 'Third-party verified green certifications increasing property value and ensuring quality.' },
                ].map(s => (
                  <div key={s.title} style={{ display: 'flex', gap: 8, marginBottom: '0.75rem' }}>
                    <Award style={{ color: '#22c55e', width: 14, height: 14, flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div style={{ fontFamily: 'Fira Code, monospace', color: '#ffffff', fontSize: '0.72rem', letterSpacing: '0.06em', marginBottom: 2 }}>{s.title}</div>
                      <p style={{ color: '#64748b', fontSize: '0.75rem', lineHeight: 1.5 }}>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 08 — FAQ
      ══════════════════════════════════════════════════════════════════════ */}
      <SectionBar index="SB-08" label="FREQUENTLY ASKED QUESTIONS" sub="Green Data Centers · SIP Builds · LEED" />
      <section style={{ background: '#080c10', padding: 'clamp(2.5rem,5vw,4rem) 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <FAQ q="What is a LEED-certified Green Data Center?"
            a="A LEED (Leadership in Energy and Environmental Design) certified data center meets rigorous standards for energy efficiency, water conservation, sustainable materials, and indoor environmental quality. Spartan Green Data Centers target LEED Gold or Platinum certification by combining SIP building envelopes, renewable energy microgrids, low-power server architectures, and water-efficient cooling systems." />
          <FAQ q="How does the IPXCOM Partners power stack work?"
            a="IPXCOM provides the operational infrastructure and SCADA integration layer, while IPXCOM Partners supply the solar panels, battery storage, and renewable energy hardware. Together they form a fully integrated hybrid microgrid — Solar PV arrays charge LiFePO4 battery banks, with micro-hydro, wind, and gas turbine backup ensuring 99.999% uptime. IPXCOM's monitoring platform provides real-time visibility across all energy sources." />
          <FAQ q="What are SIP panels and why use them for data centers?"
            a="Structural Insulated Panels (SIPs) are factory-manufactured building panels consisting of a rigid foam core bonded between two structural facings. For data centers, SIPs provide superior thermal insulation (R-30 to R-50), rapid deployment (complete shell in 48–72 hours), hurricane-rated structural performance, and integrated conduit pathways for power and fiber. They dramatically reduce both construction time and long-term HVAC energy costs." />
          <FAQ q="What is PUE and what does Spartan target?"
            a="Power Usage Effectiveness (PUE) is the ratio of total data center energy to IT equipment energy. The global average is 1.58. Spartan Green Data Centers target PUE below 1.3 through liquid cooling, optimized airflow management, and AI-driven workload scheduling that aligns compute demand with peak renewable generation periods." />
          <FAQ q="Can Spartan build a data center in a remote or off-grid location?"
            a="Yes — this is Spartan's core competency. The SIP rapid-build system ships anywhere in the world. The IPXCOM Partners hybrid microgrid provides fully off-grid power. IPXCOM's global operational network (100+ countries) handles logistics, installation, and ongoing maintenance. Remote and frontier market deployments are a specialty." />
          <FAQ q="What smart building technologies are integrated?"
            a="Every Spartan building includes: Building Management System (BMS) for HVAC, lighting, and access control; IoT sensor networks for environmental monitoring; SCADA integration for energy management; home/building automation for residential projects; and IPXCOM's remote monitoring platform for 24/7 operational visibility. All systems are pre-wired during SIP panel installation." />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 09 — CONTACT / CTA
      ══════════════════════════════════════════════════════════════════════ */}
      <SectionBar index="SB-09" label="LET'S BUILD THE FUTURE" sub="Contact Spartan Buildings" />
      <section id="contact" style={{ background: '#06090d', padding: 'clamp(3rem,6vw,5rem) 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }} className="grid-cols-1 lg:grid-cols-2">
            <div>
              <div style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>RAPID BUILD TECHNOLOGY</div>
              <h2 style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: 'clamp(1.3rem,3vw,2rem)', fontWeight: 900, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1rem', lineHeight: 1.2 }}>
                SUSTAINABLE · SMART<br /><span style={{ color: '#00d9ff' }}>BUILDINGS</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '2rem' }}>
                Whether you need a LEED-certified Green Data Center, a smart commercial building, or rapid-deploy workforce housing — Spartan Buildings and IPXCOM deliver. Contact us to start your discovery process.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, background: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail style={{ color: '#00d9ff', width: 16, height: 16 }} />
                  </div>
                  <a href="mailto:Sales@ipxcom.com" style={{ color: '#94a3b8', fontSize: '0.9rem', textDecoration: 'none' }}>Sales@ipxcom.com</a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, background: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone style={{ color: '#00d9ff', width: 16, height: 16 }} />
                  </div>
                  <a href="tel:+17132999928" style={{ color: '#94a3b8', fontSize: '0.9rem', textDecoration: 'none' }}>+1 (713) 299-9928</a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, background: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Globe style={{ color: '#00d9ff', width: 16, height: 16 }} />
                  </div>
                  <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>www.spartanbuildings.com · www.ipxcom.com</span>
                </div>
              </div>
            </div>
            <div style={{ background: '#080c10', border: '1px solid rgba(0,217,255,0.2)', padding: '2rem' }}>
              <div style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>START YOUR PROJECT</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Full Name', 'Company / Organization', 'Email Address', 'Phone Number'].map(field => (
                  <div key={field}>
                    <label style={{ fontFamily: 'Fira Code, monospace', color: '#64748b', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>{field}</label>
                    <input type="text" placeholder={field}
                      style={{ width: '100%', background: '#0a0f14', border: '1px solid rgba(0,217,255,0.2)', color: '#ffffff', padding: '0.6rem 0.75rem', fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                ))}
                <div>
                  <label style={{ fontFamily: 'Fira Code, monospace', color: '#64748b', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Project Type</label>
                  <select style={{ width: '100%', background: '#0a0f14', border: '1px solid rgba(0,217,255,0.2)', color: '#94a3b8', padding: '0.6rem 0.75rem', fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }}>
                    <option>Green Data Center</option>
                    <option>Smart Commercial Building</option>
                    <option>Workforce Housing / Barracks</option>
                    <option>Residential / Smart Home</option>
                    <option>LEED Certification Consulting</option>
                    <option>Renewable Energy Microgrid</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontFamily: 'Fira Code, monospace', color: '#64748b', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Project Description</label>
                  <textarea rows={3} placeholder="Describe your project requirements..."
                    style={{ width: '100%', background: '#0a0f14', border: '1px solid rgba(0,217,255,0.2)', color: '#ffffff', padding: '0.6rem 0.75rem', fontSize: '0.85rem', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
                </div>
                <button style={{ background: '#00d9ff', color: '#060e1a', padding: '0.85rem', fontFamily: 'Orbitron, sans-serif', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', width: '100%' }}>
                  SUBMIT PROJECT INQUIRY →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer style={{ background: '#000000', borderTop: '1px solid rgba(0,217,255,0.15)', padding: '2rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, alignItems: 'center' }}>
            <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#ffffff', fontSize: '1rem', fontWeight: 900, letterSpacing: '0.15em' }}>SPARTAN BUILDINGS</span>
            <span style={{ fontFamily: 'Fira Code, monospace', color: '#00d9ff', fontSize: '0.55rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginTop: 2 }}>AN IPXCOM COMPANY · SUSTAINABLE · SMART · BUILDINGS</span>
          </div>
          <p style={{ color: '#475569', fontSize: '0.75rem', maxWidth: 600, lineHeight: 1.6 }}>
            Spartan Buildings is a systems integration and technology consulting company delivering smart building technologies, LEED certification, SIP rapid-build construction, and green data center infrastructure globally through the IPXCOM operational network.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {['About Spartan', '3D Architecture', 'Smart Buildings', 'LEED', 'Green Infrastructure', 'Smart Software', 'FAQ', 'Contact'].map(item => (
              <a key={item} href="#" style={{ fontFamily: 'Fira Code, monospace', color: '#475569', fontSize: '0.65rem', letterSpacing: '0.1em', textDecoration: 'none', textTransform: 'uppercase' }}>{item}</a>
            ))}
          </div>
          <div style={{ fontFamily: 'Fira Code, monospace', color: '#334155', fontSize: '0.6rem', letterSpacing: '0.1em' }}>
            © SPARTAN BUILDINGS 2025 · IPXCOM OPERATIONAL INFRASTRUCTURE PLATFORM · ALL RIGHTS RESERVED
          </div>
        </div>
      </footer>

    </div>
  );
}
