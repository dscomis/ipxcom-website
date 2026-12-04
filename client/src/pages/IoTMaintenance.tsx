import { Link } from "wouter";
import {
  Activity, AlertTriangle, BarChart3, Battery, CheckCircle,
  Cpu, Globe, Radio, Shield, Thermometer, Wifi, Zap, ArrowRight, Mail
} from "lucide-react";

// ─── Failure modes detected ───────────────────────────────────────────────────
const failureModes = [
  "Bearing Erosion", "Bearing Wear", "Belt Wear", "Blade Passage",
  "BPFO", "BPFI", "Cavitation", "Damage Rotor Bars", "Friction",
  "Gear Eccentricity", "Gear Wear", "Inner Bearing Wear", "Loose Rotor Bars",
  "Lubrication Failures", "Loose Stator Windings", "Misalignment",
  "Outer Bearing Wear", "Overheating", "Overvoltage", "Overload",
  "Operational Problems", "Phase Unbalance", "Pipe Deformation", "Pulley Wear",
  "Pump Recirculation", "Resonance", "Rotating Looseness", "Rotor Eccentricity",
  "Rotor Meshing", "Structural Mechanical Looseness", "Shaft Eccentricity",
  "Stator Eccentricity", "Turbulence", "Unbalance", "Vane Passage",
];

// ─── Compatible assets ────────────────────────────────────────────────────────
const compatibleAssets = [
  "Axial Fans", "Bearings", "Centrifugal Compressors", "Centrifugal Fans",
  "Centrifugal Pumps", "Centrifugal Chillers", "Chillers", "CNCs",
  "Compressors", "Conveyors", "Cooling Towers", "Dryers",
  "Electric Motors", "Exhaust Fans", "Extruders", "Fans",
  "Filters", "Gearboxes", "Generators", "HVACs",
  "Hydraulic Pumps", "Industrial Sleeves", "Injection Molding Machines", "Mills",
  "Mixers", "Mold Blowers", "Presses", "Screw Chillers",
  "Screw Compressors", "Spindles", "Servo Motors", "Sanders",
  "Screw Pumps", "Shaft Trees", "Turbines", "Vacuum Pumps", "Winders",
];

// ─── Core capabilities ────────────────────────────────────────────────────────
const capabilities = [
  {
    icon: Activity,
    color: "#00d9ff",
    title: "Vibration Analysis Command Center",
    desc: "Spectral analysis & fault frequencies, multi-axis comparison, machine condition trends, operation chart overlay, and cumulative hour meter — all in one dashboard.",
  },
  {
    icon: Cpu,
    color: "#a78bfa",
    title: "AI-Powered Fault Detection",
    desc: "Automated diagnostics, criticality-based alarms, Copilot AI assistant, and real-time + historical pattern detection. Pinpoints root causes automatically using vibration signatures.",
  },
  {
    icon: BarChart3,
    color: "#22c55e",
    title: "Smart Data Sampling",
    desc: "Auto Diagnosis™ (every 30 min), Trend Sample (RMS, Peak-to-Peak, Crest Factor), and Expert Sample (full spectrum control) — tailored to each asset type.",
  },
  {
    icon: AlertTriangle,
    color: "#ffb627",
    title: "Expert Supervised Analysis",
    desc: "When high-impact alerts need validation, expert-vetted insights are available on demand. Ideal for non-vibration specialists and teams managing critical field assets.",
  },
  {
    icon: Globe,
    color: "#00d9ff",
    title: "Spectral Analysis Tools",
    desc: "Cursor, Ruler, Harmonics Selector, and Sidebands tools detect BPFI, BPFO, GMF, and harmonic fault frequencies across the full spectrum up to 64 kHz.",
  },
  {
    icon: Shield,
    color: "#22c55e",
    title: "Live Production Visibility",
    desc: "Real-time downtime detection, cycle time changes, and output drops. 43% unplanned downtime reduction, 20% less idle time, 12% fewer defects and waste.",
  },
];

// ─── Hardware specs ───────────────────────────────────────────────────────────
const hwSpecs = [
  { icon: Battery, label: "Battery Life", val: "3–5 Years", color: "#22c55e" },
  { icon: Thermometer, label: "Temperature Range", val: "-40°F to 250°F", color: "#00d9ff" },
  { icon: Activity, label: "Sampling", val: "Vibration, Trends & Spectrum to 64kHz, Temp, RPM, Ultrasound", color: "#a78bfa" },
  { icon: Shield, label: "Hazardous Location", val: "Class 1 Div 1 (ATEX, IECEx, NFPA)", color: "#ffb627" },
  { icon: Radio, label: "Connectivity", val: "4G/LTE · 330 ft w/ obstacles · 3,300 ft Line of Sight", color: "#00d9ff" },
  { icon: Zap, label: "IP Rating", val: "IP69K — Fully sealed, water & dust resistant", color: "#22c55e" },
];

// ─── Performance metrics ──────────────────────────────────────────────────────
const metrics = [
  { val: "43%", label: "Unplanned downtime reduction", color: "#00d9ff" },
  { val: "20%", label: "Less idle time & bottlenecks", color: "#22c55e" },
  { val: "10%", label: "Faster setups & responses", color: "#a78bfa" },
  { val: "12%", label: "Fewer defects, rejects & waste", color: "#ffb627" },
  { val: "35+", label: "Failure modes detected", color: "#00d9ff" },
  { val: "37+", label: "Compatible asset types", color: "#22c55e" },
];

export default function IoTMaintenance() {
  return (
    <div className="min-h-screen bg-[#060e1a]">

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060e1a]/60 via-transparent to-[#060e1a]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-1.5 mb-6 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
              <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">
                INTERNET OF THINGS · PREDICTIVE MAINTENANCE
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-['Orbitron'] font-bold text-white mb-6 leading-tight">
              Spartan SCADA & Smart Meters<br />
              <span className="text-[#00d9ff]">IoT Maintenance Platform</span>
            </h1>
            <p className="text-gray-300 text-xl mb-8 leading-relaxed max-w-3xl">
              AI-powered predictive maintenance for oil & gas and industrial equipment. Detect 35+ failure modes before they cause downtime — Class 1 Div 1 ATEX certified, 3–5 year battery life, deployable on any rotating asset worldwide.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-[#00d9ff] text-[#060e1a] px-8 py-4 font-bold text-sm tracking-wide hover:bg-white transition-colors">
                  Request a Demo <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/spartan-contact">
                <button className="inline-flex items-center gap-2 border border-[#00d9ff]/40 text-[#00d9ff] px-8 py-4 font-bold text-sm tracking-wide hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 transition-colors">
                  Get Spartan Quote
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PERFORMANCE METRICS ── */}
      <section className="py-16 bg-[#0a1628] border-y border-[#00d9ff]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {metrics.map((m) => (
              <div key={m.label} className="text-center">
                <div className="font-['Orbitron'] font-black text-3xl mb-2" style={{ color: m.color }}>{m.val}</div>
                <div className="text-gray-500 text-xs leading-tight">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CORE CAPABILITIES ── */}
      <section className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
              <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">PLATFORM CAPABILITIES</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Built-in Intelligence.<br />
              <span className="text-[#00d9ff]">Remote Fault Detection Without Manual Analysis.</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              The Spartan SCADA & Smart Meters platform integrates AI diagnostics, vibration spectral analysis, and real-time production monitoring into a single clip-on sensor — validated against historical failures, frequency libraries, and expert-reviewed data.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((cap) => (
              <div key={cap.title} className="p-6 bg-[#0a1628] border border-white/5 hover:border-[#00d9ff]/20 transition-colors">
                <cap.icon className="w-7 h-7 mb-4" style={{ color: cap.color }} />
                <h3 className="text-white font-bold text-base mb-2">{cap.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HARDWARE SPECS ── */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 mb-4 border border-[#ffb627]/30 bg-[#ffb627]/10">
                <span className="text-[#ffb627] text-xs font-['Fira_Code'] tracking-widest">BEST-IN-CLASS HARDWARE · OUT OF THE BOX</span>
              </div>
              <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-6">
                Spartan SCADA & Smart Meters<br />
                <span className="text-[#ffb627]">Technical Specifications</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Purpose-built for the harshest industrial environments — oil & gas wellheads, compressor stations, pump rooms, and remote field assets. Class 1 Div 1 certified for hazardous locations. IP69K sealed against water and dust. Clip-on installation in minutes.
              </p>
              <div className="space-y-1">
                {[
                  "No wiring or shutdown required for installation",
                  "SOC 2 Type II and ISO 27001 certified",
                  "Universal machine connectivity (analog, digital, PLCs)",
                  "Cloud dashboard with real-time OEE tracking",
                  "Integrates with SCADA, CMMS, and ERP systems",
                ].map(f => (
                  <div key={f} className="flex items-center gap-3 py-2 border-b border-white/5">
                    <CheckCircle className="w-4 h-4 text-[#ffb627] flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {hwSpecs.map((spec) => (
                <div key={spec.label} className="p-5 bg-[#060e1a] border border-white/5">
                  <spec.icon className="w-5 h-5 mb-3" style={{ color: spec.color }} />
                  <div className="text-gray-500 text-xs font-['Fira_Code'] tracking-wider mb-1">{spec.label.toUpperCase()}</div>
                  <div className="text-white font-bold text-sm leading-snug">{spec.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAILURE MODES ── */}
      <section className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#a78bfa]/30 bg-[#a78bfa]/10">
              <span className="text-[#a78bfa] text-xs font-['Fira_Code'] tracking-widest">AI FAULT DETECTION LIBRARY</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Detect <span className="text-[#a78bfa]">35+ Failure Modes</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The Spartan SCADA & Smart Meters AI engine is trained on millions of vibration signatures to automatically identify the following failure modes in rotating equipment.
            </p>
          </div>
          <div className="p-8 bg-[#0a1628] border border-[#a78bfa]/20">
            <div className="flex flex-wrap gap-2 justify-center">
              {failureModes.map((mode) => (
                <span
                  key={mode}
                  className="px-3 py-1.5 border border-[#a78bfa]/30 text-[#a78bfa] text-xs font-medium rounded-full hover:bg-[#a78bfa]/10 transition-colors"
                >
                  {mode}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ASSET COMPATIBILITY ── */}
      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#22c55e]/30 bg-[#22c55e]/10">
              <span className="text-[#22c55e] text-xs font-['Fira_Code'] tracking-widest">UNIVERSAL ASSET COMPATIBILITY</span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Works on <span className="text-[#22c55e]">37+ Asset Types</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From wellhead pumps and gas compressors to electric motors, turbines, and HVAC systems — the Spartan SCADA & Smart Meters clips on to any rotating asset and begins monitoring immediately.
            </p>
          </div>
          <div className="p-8 bg-[#060e1a] border border-[#22c55e]/20">
            <div className="flex flex-wrap gap-2 justify-center">
              {compatibleAssets.map((asset) => (
                <span
                  key={asset}
                  className="px-3 py-1.5 border border-[#22c55e]/30 text-[#22c55e] text-xs font-medium rounded-full hover:bg-[#22c55e]/10 transition-colors"
                >
                  {asset}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OIL & GAS USE CASE ── */}
      <section className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
                <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">OIL & GAS · INDUSTRIAL EQUIPMENT</span>
              </div>
              <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-6">
                Maintain Field Equipment.<br />
                <span className="text-[#00d9ff]">Before It Fails.</span>
              </h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                In oil & gas operations, an unplanned pump or compressor failure can halt production for days and cost hundreds of thousands of dollars. The Spartan SCADA & Smart Meters detects bearing wear, lubrication failures, misalignment, and cavitation weeks before failure — giving your team time to schedule maintenance on their terms, not the equipment's.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                IPXCOM deploys SCADA & Smart Meters as part of the broader SCADA and operational intelligence stack — integrating sensor data into your existing dashboards, alarm systems, and work order management platforms. From wellhead pumps in Venezuela to compressor stations in the Middle East, the platform operates in the harshest environments on earth.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Wellhead pumps & ESP systems",
                  "Gas compressors & separators",
                  "Pipeline booster stations",
                  "Produced water injection pumps",
                  "HVAC & utility systems",
                  "Generators & turbines",
                  "Conveyor & material handling",
                  "Cooling towers & fans",
                ].map(item => (
                  <div key={item} className="flex items-start gap-2 text-xs text-gray-400">
                    <CheckCircle className="w-3.5 h-3.5 text-[#00d9ff] flex-shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-6 bg-[#0a1628] border border-[#00d9ff]/20">
                <div className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-wider mb-3">QUICK TO DEPLOY · EASY TO SCALE</div>
                <h3 className="text-white font-bold text-lg mb-4">Three Deployment Advantages</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "Universal Machine Connectivity",
                      desc: "Proprietary IoT sensors tap into analog and digital inputs, current readings, and PLCs — ensuring full compatibility with your existing systems.",
                      color: "#00d9ff",
                    },
                    {
                      title: "Clip-On Sensors, Easy Installation",
                      desc: "Built for security, reliability, and continuous uptime. Hardware backed by SOC 2 Type II and ISO 27001 certifications. No shutdown required.",
                      color: "#22c55e",
                    },
                    {
                      title: "Real-Time Machine Status",
                      desc: "Real-time analytics monitor machine status, track OEE, identify downtime causes, and discover hidden inefficiencies across your entire fleet.",
                      color: "#a78bfa",
                    },
                  ].map(item => (
                    <div key={item.title} className="border-l-2 pl-4" style={{ borderColor: item.color }}>
                      <div className="text-white font-semibold text-sm mb-1">{item.title}</div>
                      <div className="text-gray-500 text-xs leading-relaxed">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 bg-[#0a1628] border border-white/5">
                <div className="text-gray-500 text-xs font-['Fira_Code'] tracking-wider mb-3">IPXCOM INTEGRATION</div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Spartan SCADA & Smart Meters integrates with the IPXCOM Operational Intelligence platform — connecting vibration data, production metrics, and alarm events into a unified SCADA and analytics dashboard. Available as a standalone deployment or as part of the full IPXCOM infrastructure stack.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#0a1628] border-t border-[#00d9ff]/20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest mb-4">
            SPARTAN SMARTTRACUULTRA · IPXCOM IoT MAINTENANCE PLATFORM
          </div>
          <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-6">
            Stop Reacting to Failures.<br />
            <span className="text-[#00d9ff]">Start Predicting Them.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Contact IPXCOM to schedule a Spartan SCADA & Smart Meters demonstration, request a site assessment, or get a quote for your oil & gas or industrial equipment maintenance program.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 bg-[#00d9ff] text-[#060e1a] px-10 py-4 font-bold text-sm tracking-wide hover:bg-white transition-colors">
                <Mail className="w-4 h-4" />
                Request a Demo
              </button>
            </Link>
            <Link href="/spartan-contact">
              <button className="inline-flex items-center gap-2 border border-[#00d9ff]/40 text-[#00d9ff] px-10 py-4 font-bold text-sm tracking-wide hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 transition-colors">
                Get Spartan Pricing
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
