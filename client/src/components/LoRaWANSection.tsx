import { useState } from 'react';

const CDN = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz';

const slides = [
  { src: `${CDN}/slide01_no_alliance_e59d10b1.png`,          label: '01', title: 'IPXCOM LoRaWAN Applications', caption: 'IPXCOM delivers LoRaWAN® IoT SCADA solutions across Agriculture, Buildings, Cities, Industry, Logistics, and Oil & Gas SCADA — the full spectrum of connected field operations.' },
  { src: `${CDN}/ecosystem_generated_b5f85b57.png`,       label: '02', title: 'Complete LoRaWAN® SCADA Ecosystem', caption: 'IPXCOM supports the complete IoT SCADA ecosystem — networks, devices, and solutions using LoRaWAN®. From wellhead sensors to real-time HQ dashboards.' },
  { src: `${CDN}/global_scale_generated_0fb4b2f8.png`,    label: '03', title: 'Global Scale. Local Precision.', caption: '300+ global installs. VSAT Starlink dealer & installer, 5G LTE wireless providers, towers, edge equipment, antennas, and 802.11.' },
  { src: `${CDN}/infrastructure_generated_2bf55cf0.png`,  label: '04', title: 'End-to-End Infrastructure Stack', caption: 'Full hardware stack: towers, high-performance antennas, 802.11 Wi-Fi, and LoRaWAN® long-range low-power IoT backbone. Turnkey from sensor to dashboard.' },
  { src: `${CDN}/scada_reimagined_generated_40983dec.png`,label: '05', title: 'SCADA Systems Reimagined', caption: 'Real-time remote monitoring and control for industrial, utility, agriculture, and oil & gas field applications. Cloud-connected, edge-intelligent.' },
  { src: `${CDN}/starlink_5g_generated_e6322388.png`,     label: '06', title: 'Starlink + 5G Backhaul Integration', caption: 'Seamless integration with Starlink and 5G LTE for backhaul — ensuring connectivity in the most remote field environments.' },
  { src: `${CDN}/field_sensors_generated_ec5f404f.png`,   label: '07', title: 'Field Sensor Networks', caption: 'Deploy LoRaWAN® sensors across wellheads, pipelines, and compressor stations for real-time SCADA data acquisition. Years of battery life per node.' },
  { src: `${CDN}/pipeline_generated_e6598f91.png`,        label: '08', title: 'Pipeline Monitoring', caption: 'Continuous pressure, flow, and leak detection across pipeline networks — from wellhead to terminal. Automated alerts and remote shutoff capability.' },
  { src: `${CDN}/wellhead_generated_cafa117f.png`,        label: '09', title: 'Remote Wellhead Control', caption: 'Automated wellhead monitoring and control with low-power LoRaWAN® nodes operating years on battery. No grid power required — solar and battery hybrid options.' },
  { src: `${CDN}/network_arch_generated_7babf60b.png`,    label: '10', title: 'Scalable Network Architecture', caption: 'LoRaWAN® network architecture: sensors → gateways → network server → application server → SCADA dashboard. Scales from 10 to 10,000 nodes.' },
  { src: `${CDN}/gateway_generated_7d558ca5.png`,         label: '11', title: 'Industrial Gateway Deployment', caption: 'Industrial LoRaWAN® gateways with 10+ mile range, solar power options, and ruggedized enclosures for harsh field conditions. IP67 rated, -40°C to +85°C.' },
  { src: `${CDN}/dashboard_generated_6fffbf7f.png`,       label: '12', title: 'Real-Time SCADA Dashboard', caption: 'Real-time operational dashboards delivering field data to HQ and remote office environments via the Wide Area Network. Web-based, mobile-ready, multi-site.' },
  { src: `${CDN}/security_generated_0e49fb31.png`,        label: '13', title: 'Military-Grade Security Architecture', caption: 'End-to-end AES-128 encryption. LoRaWAN® security framework with device authentication and data integrity protection. Zero-trust network design.' },
  { src: `${CDN}/environmental_generated_31113f82.png`,   label: '14', title: 'Environmental Monitoring', caption: 'Gas detection, temperature, humidity, and environmental sensors integrated into the LoRaWAN® SCADA network. H2S, methane, CO2, and VOC detection.' },
  { src: `${CDN}/asset_tracking_generated_096c3186.png`,  label: '15', title: 'Asset Tracking & Personnel Safety', caption: 'Real-time GPS and LoRaWAN® asset tracking for field equipment, vehicles, and personnel in remote operations. Lone worker safety and mustering.' },
  { src: `${CDN}/power_mgmt_generated_f0d62804.png`,      label: '16', title: 'Off-Grid Power Management', caption: 'Solar, battery, and hybrid power solutions for off-grid LoRaWAN® gateway and sensor deployments. Designed for 5+ years unattended operation.' },
  { src: `${CDN}/protocols_generated_fadc8f39.png`,       label: '17', title: 'Protocol Integration & Legacy SCADA', caption: 'Seamless integration with Modbus, DNP3, OPC-UA, and existing SCADA platforms via LoRaWAN® protocol bridges. Retrofit existing infrastructure without rip-and-replace.' },
  { src: `${CDN}/deploy_cta_generated_fbb2ee7d.png`,      label: '18', title: 'Deploy Your LoRaWAN® Network with IPXCOM', caption: 'IPXCOM provides full turnkey deployment: site survey, installation, commissioning, and ongoing network management. Est. 2001.' },
];

export default function LoRaWANSection() {
  const [active, setActive] = useState(0);

  return (
    <div id="lorawan-scada" style={{ background: '#03070b', padding: 'clamp(3rem, 6vw, 5rem) clamp(2rem, 8vw, 8rem)', borderTop: '1px solid rgba(0,217,255,0.1)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

        {/* ── PROMINENT HEADER ── */}
        <div style={{ marginBottom: '2.5rem', borderLeft: '4px solid #00d9ff', paddingLeft: '1.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', border: '1px solid rgba(0,217,255,0.35)', background: 'rgba(0,217,255,0.06)', padding: '0.35rem 0.9rem', marginBottom: '1rem' }}>
            <div style={{ width: 5, height: 5, background: '#00d9ff', borderRadius: '50%' }} />
            <span style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>IPXCOM · OG SCADA · EST. 2001</span>
          </div>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 3vw, 2.4rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.2, marginBottom: '0.5rem' }}>
            Learn IPXCOM Oil and Gas SCADA
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.2rem, 2.5vw, 2rem)', fontWeight: 900, color: '#00d9ff' }}>
              in 18 Graphical Steps
            </span>
            <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid rgba(0,217,255,0.4)', background: 'rgba(0,217,255,0.08)', padding: '0.25rem 0.75rem' }}>
              <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', color: '#00d9ff', letterSpacing: '0.15em' }}>18 SLIDES</span>
            </div>
          </div>
        </div>

        {/* ── INTRO STATS ROW ── */}
        <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'end', marginBottom: '3rem' }}>
          <div>
            <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.1rem, 2vw, 1.6rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.15, marginBottom: '1rem' }}>
              LoRaWAN<sup style={{ fontSize: '0.55em', color: '#00d9ff' }}>®</sup> SCADA<br />
              <span style={{ color: '#00d9ff' }}>Networks for Oil &amp; Gas</span>
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.8 }}>
              IPXCOM delivers complete LoRaWAN® IoT SCADA ecosystems for oil &amp; gas field operations — from wellhead sensors to real-time HQ dashboards. Long-range, low-power, and fully integrated with Starlink and 5G backhaul.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            {[
              { n: '300+', label: 'Global Installs' },
              { n: '10+', label: 'Mile Range' },
              { n: '25+', label: 'Years in OG' },
            ].map(({ n, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 900, color: '#00d9ff' }}>{n}</div>
                <div style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '0.2rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SLIDE 01: FULL-WIDTH ── */}
        {active === 0 && (
          <div style={{ position: 'relative', border: '1px solid rgba(0,217,255,0.25)', background: '#000', marginBottom: '2rem' }}>
            <img
              key={0}
              src={slides[0].src}
              alt={slides[0].title}
              style={{ width: '100%', display: 'block' }}
            />
            <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(0,217,255,0.4)', padding: '0.2rem 0.6rem' }}>
              <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', color: '#00d9ff', letterSpacing: '0.15em' }}>SLIDE 01 / 18</span>
            </div>
            <div style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderTop: '1px solid rgba(0,217,255,0.1)' }}>
              <span style={{ color: '#94a3b8', fontFamily: "'Fira Code', monospace", fontSize: '0.8rem' }}>{slides[0].caption}</span>
              <button
                onClick={() => setActive(1)}
                style={{ padding: '0.6rem 2rem', border: '1px solid rgba(0,217,255,0.4)', background: 'rgba(0,217,255,0.08)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', letterSpacing: '0.15em', cursor: 'pointer', textTransform: 'uppercase', whiteSpace: 'nowrap' }}
              >
                NEXT →
              </button>
            </div>
          </div>
        )}

        {/* ── SLIDES 02–18: TWO-COLUMN VIEWER ── */}
        {active > 0 && (
          <div className="ipx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', alignItems: 'start', marginBottom: '2rem' }}>
            {/* Active slide image */}
            <div style={{ position: 'relative', border: '1px solid rgba(0,217,255,0.2)', background: '#000' }}>
              <img
                key={active}
                src={slides[active].src}
                alt={slides[active].title}
                style={{ width: '100%', height: 'clamp(260px, 35vw, 420px)', objectFit: 'contain', display: 'block', background: '#000' }}
              />
              <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', background: 'rgba(0,0,0,0.75)', border: '1px solid rgba(0,217,255,0.3)', padding: '0.2rem 0.6rem' }}>
                <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', color: '#00d9ff', letterSpacing: '0.15em' }}>SLIDE {slides[active].label} / 18</span>
              </div>
            </div>

            {/* Slide info + nav */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', fontWeight: 700, color: '#ffffff', marginBottom: '0.75rem' }}>
                  {slides[active].title}
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.8 }}>
                  {slides[active].caption}
                </p>
              </div>

              {/* Key capabilities */}
              <div style={{ borderTop: '1px solid rgba(0,217,255,0.1)', paddingTop: '1.25rem' }}>
                <div style={{ color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>LORAWAN® CAPABILITIES</div>
                {[
                  'Long Range · Up to 10+ miles per gateway',
                  'Low Power · Years of battery life on sensors',
                  'Secure · AES-128 end-to-end encryption',
                  'Starlink + 5G backhaul integration',
                  'Modbus · DNP3 · OPC-UA protocol bridges',
                ].map((item) => (
                  <div key={item} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <span style={{ width: 5, height: 5, background: '#00d9ff', display: 'inline-block', flexShrink: 0, marginTop: '0.4rem' }} />
                    <span style={{ color: '#cbd5e1', fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', letterSpacing: '0.05em' }}>{item}</span>
                  </div>
                ))}
              </div>

              {/* Prev / Next buttons */}
              <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                <button
                  onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}
                  style={{ flex: 1, padding: '0.6rem', border: '1px solid rgba(0,217,255,0.3)', background: 'transparent', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', letterSpacing: '0.15em', cursor: 'pointer', textTransform: 'uppercase' }}
                >
                  ← PREV
                </button>
                <button
                  onClick={() => setActive((a) => (a + 1) % slides.length)}
                  style={{ flex: 1, padding: '0.6rem', border: '1px solid rgba(0,217,255,0.3)', background: 'rgba(0,217,255,0.08)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', letterSpacing: '0.15em', cursor: 'pointer', textTransform: 'uppercase' }}
                >
                  NEXT →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── THUMBNAIL STRIP ── */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', scrollbarWidth: 'thin' }}>
          {slides.map((s, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                flexShrink: 0,
                width: 72,
                height: 52,
                border: i === active ? '2px solid #00d9ff' : '1px solid rgba(0,217,255,0.15)',
                background: '#000',
                padding: 0,
                cursor: 'pointer',
                opacity: i === active ? 1 : 0.55,
                transition: 'opacity 0.2s, border-color 0.2s',
              }}
            >
              <img src={s.src} alt={`Slide ${s.label}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </button>
          ))}
        </div>

        {/* ── BOTTOM CTA STRIP ── */}
        <div style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid rgba(0,217,255,0.1)', paddingTop: '1.5rem' }}>
          <div style={{ color: '#475569', fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            IPXCOM · Operational Infrastructure · Est. 2001
          </div>
          <a
            href="#contact"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid #00d9ff', background: 'rgba(0,217,255,0.08)', color: '#00d9ff', fontFamily: "'Fira Code', monospace", fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.6rem 1.4rem', textDecoration: 'none' }}
          >
            DEPLOY YOUR LORAWAN NETWORK →
          </a>
        </div>

      </div>
    </div>
  );
}
