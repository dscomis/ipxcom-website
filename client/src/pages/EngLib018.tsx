import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";

const ARCH_DIAGRAM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/lambda_transition_arch_5d4fc5fb.png";
const FLOW_DIAGRAM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/lambda_workstreams_09cb2255.png";

const workstreams = [
  {
    n: "01", color: "#00d9ff",
    title: "Operational Continuity — Day-One Readiness",
    body: "IPXCOM ensured that all production systems remained fully operational throughout the transition. SCADA systems maintained real-time monitoring and control. Field telemetry and well data continued without interruption. Network connectivity across all sites remained stable, and user access to critical applications was preserved. Simultaneously, legacy access paths were secured and transitioned to Lambda-controlled authentication systems.",
    bullets: [
      "SCADA real-time monitoring and control maintained",
      "Field telemetry and well data uninterrupted",
      "Network connectivity stable across all sites",
      "User access to critical applications preserved",
      "Legacy access paths secured and transitioned",
    ],
  },
  {
    n: "02", color: "#00d9ff",
    title: "Data Migration & Ownership Transfer",
    body: "A core component of the engagement was the secure transfer and validation of all operational data. IPXCOM validated data integrity and completeness, continuity of historical datasets, and alignment with new storage environments. Redundant backup and disaster recovery systems were implemented to protect long-term asset value.",
    bullets: [
      "SCADA historian and time-series production data",
      "Reservoir, geological, and engineering datasets",
      "Financial and reporting system data",
      "Data integrity and completeness validated",
      "Redundant backup and disaster recovery implemented",
    ],
  },
  {
    n: "03", color: "#22c55e",
    title: "SCADA & Field System Reconfiguration",
    body: "IPXCOM transitioned control of all field systems from Merit to Lambda. RTUs and PLCs were repointed to new control environments. IP addressing, routing, and communications protocols were updated. Legacy credentials and access certificates were replaced. Real-time polling, alarms, and control functionality were verified. This ensured Lambda had full operational control of field assets from day one.",
    bullets: [
      "RTUs and PLCs repointed to new control environments",
      "IP addressing, routing, and protocols updated",
      "Legacy credentials and certificates replaced",
      "Real-time polling, alarms, and control verified",
    ],
  },
  {
    n: "04", color: "#00d9ff",
    title: "Network Architecture Transformation",
    body: "A new, fully independent network architecture was designed and deployed. This architecture reflects IPXCOM's FiberSat and secure segmentation model, delivering resilience and scalability. Segmented networks were created for SCADA, corporate, and guest access with secure firewall policies and redundant connectivity paths including fiber, LTE, and satellite where required.",
    bullets: [
      "Segmented SCADA, corporate, and guest networks",
      "Secure firewall policies and threat protection",
      "Redundant connectivity: fiber, LTE, satellite",
      "Centralized routing under Lambda infrastructure",
    ],
  },
  {
    n: "05", color: "#00d9ff",
    title: "Houston Operations Center Deployment",
    body: "IPXCOM designed and deployed Lambda Energy's new Houston office as a central command and control hub. The deployment covered three layers: physical infrastructure (dual ISP, structured cabling, enterprise switching), operational systems (VoIP, secure WiFi, conference AV), and core IT (identity management, endpoint provisioning, secure remote access).",
    bullets: [
      "Dual ISP provisioning with automatic failover",
      "Structured cabling and enterprise PoE switching",
      "VoIP and unified communications platform",
      "Identity and access management systems",
      "Endpoint provisioning and secure remote access",
    ],
  },
  {
    n: "06", color: "#ef4444",
    title: "Cybersecurity Hardening",
    body: "Post-acquisition environments are highly vulnerable to inherited risk. IPXCOM implemented immediate and comprehensive security measures to eliminate this risk and ensure a secure operating posture. Full credential reset, endpoint detection, network vulnerability assessments, firewall audits, and Zero Trust principles were all implemented.",
    bullets: [
      "Full credential reset across all systems",
      "Endpoint detection and monitoring deployed",
      "Network vulnerability assessments conducted",
      "Firewall policies audited and hardened",
      "Zero Trust architecture implemented",
    ],
  },
  {
    n: "07", color: "#00d9ff",
    title: "Application & Platform Integration",
    body: "Legacy systems were evaluated, migrated, or replaced. Production and reporting platforms were integrated with SCADA. Financial and operational systems were aligned under Lambda control. Legacy Merit systems were decommissioned. This created a unified, efficient technology stack under Lambda ownership.",
    bullets: [
      "Production and reporting platforms integrated with SCADA",
      "Financial systems aligned under Lambda control",
      "Legacy Merit systems decommissioned",
      "Unified technology stack established",
    ],
  },
  {
    n: "08", color: "#00d9ff",
    title: "Communications & Call Center Systems",
    body: "IPXCOM deployed modern communication systems to support both corporate and field operations. VoIP-based unified communications, intelligent call routing, and integration with operational workflows were engineered for high availability and scalability.",
    bullets: [
      "VoIP-based unified communications deployed",
      "Intelligent call routing and support systems",
      "Integration with operational workflows",
      "High availability and scalability engineered",
    ],
  },
  {
    n: "09", color: "#00d9ff",
    title: "Documentation & Knowledge Transfer",
    body: "To ensure long-term sustainability and eliminate dependency on legacy knowledge, IPXCOM delivered detailed network and system architecture diagrams, field connectivity and infrastructure documentation, and operational training for Lambda personnel.",
    bullets: [
      "Network and system architecture diagrams",
      "Field connectivity documentation",
      "Infrastructure runbooks delivered",
      "Operational training for Lambda personnel",
    ],
  },
  {
    n: "10", color: "#00d9ff",
    title: "Vendor & Carrier Transition",
    body: "All third-party relationships were transitioned to Lambda ownership. ISP and telecom providers, cellular and IoT connectivity contracts, and software licensing and support agreements were all transferred. This established full operational independence for Lambda Energy.",
    bullets: [
      "ISP and telecom provider contracts transferred",
      "Cellular and IoT connectivity agreements",
      "Software licensing transitioned to Lambda",
      "Full operational independence established",
    ],
  },
  {
    n: "11", color: "#22c55e",
    title: "Post-Cutover Monitoring & Optimization",
    body: "Following the transition, IPXCOM implemented 24×7 monitoring of networks and SCADA systems, performance analytics and reporting, and ongoing optimization of bandwidth, redundancy, and system performance.",
    bullets: [
      "24×7 network and SCADA monitoring",
      "Performance analytics and reporting",
      "Bandwidth and redundancy optimization",
      "Ongoing system performance tuning",
    ],
  },
];

const outcomes = [
  { icon: "✓", text: "Zero disruption to field operations" },
  { icon: "✓", text: "Full transfer of data and system ownership" },
  { icon: "✓", text: "Secure, modernized network infrastructure" },
  { icon: "✓", text: "Rapid deployment of a Houston operations center" },
  { icon: "✓", text: "Long-term scalability and resilience" },
];

const ipxValues = [
  { title: "Complex Transitions", desc: "Execute high-risk technology migrations without operational disruption" },
  { title: "Continuous Operations", desc: "Maintain critical industry operations throughout any transition" },
  { title: "Secure Infrastructure", desc: "Deliver secure, scalable infrastructure under tight timelines" },
  { title: "IT/OT Convergence", desc: "Act as a trusted partner at the intersection of IT and operational technology" },
];

export default function EngLib018() {
  return (
    <div className="min-h-screen" style={{ background: "#0f1419", color: "#e2e8f0" }}>
      <Navigation />

      {/* ── Header Bar ── */}
      <div style={{ background: "#000", width: "100%", padding: "1.5rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.4rem, 3vw, 2.4rem)", fontWeight: 900, color: "#fff", letterSpacing: "0.06em" }}>
            ENGINEERING
          </span>
          <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.4rem, 3vw, 2.4rem)", fontWeight: 900, color: "#00d9ff", letterSpacing: "0.06em" }}>
            LIBRARY
          </span>
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: "0.7rem", color: "#475569", letterSpacing: "0.2em", marginLeft: "0.5rem" }}>
            ENG-LIB-018
          </span>
        </div>
      </div>

      {/* ── Breadcrumb ── */}
      <div style={{ background: "#06090d", borderBottom: "1px solid rgba(0,217,255,0.08)", padding: "0.75rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Link href="/engineering-library">
            <span style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.72rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.3rem" }}>
              <ArrowLeft size={12} /> Engineering Library
            </span>
          </Link>
          <span style={{ color: "#475569", fontSize: "0.72rem" }}>/</span>
          <span style={{ color: "#64748b", fontFamily: "'Fira Code', monospace", fontSize: "0.72rem" }}>ENG-LIB-018 · Post-Acquisition Technology Integration</span>
        </div>
      </div>

      {/* ── Hero ── */}
      <section style={{ background: "linear-gradient(135deg, #06090d 0%, #0d1520 60%, #0a1a0a 100%)", padding: "4rem 2rem 3rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            <span style={{ background: "rgba(255,182,39,0.1)", border: "1px solid rgba(255,182,39,0.3)", color: "#ffb627", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", padding: "0.3rem 0.75rem", textTransform: "uppercase" }}>
              CASE STUDY
            </span>
            <span style={{ background: "rgba(0,217,255,0.08)", border: "1px solid rgba(0,217,255,0.2)", color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", padding: "0.3rem 0.75rem", textTransform: "uppercase" }}>
              OIL & GAS · IT/OT INTEGRATION
            </span>
            <span style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", color: "#22c55e", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", padding: "0.3rem 0.75rem", textTransform: "uppercase" }}>
              SCADA · CYBERSECURITY
            </span>
          </div>

          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900, lineHeight: 1.2, marginBottom: "1rem", color: "#fff" }}>
            Post-Acquisition Technology Integration
          </h1>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)", fontWeight: 700, color: "#ffb627", marginBottom: "2rem" }}>
            IPXCOM's Role in the Lambda Energy / Merit Energy Transition
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem", marginBottom: "2.5rem" }}>
            {[
              { label: "CLIENT", value: "Lambda Energy" },
              { label: "LEGACY SYSTEM", value: "Merit Energy" },
              { label: "WORKSTREAMS", value: "11 End-to-End" },
              { label: "OUTCOME", value: "Zero Disruption" },
              { label: "LOCATION", value: "Houston, TX · Michigan Gas Fields" },
            ].map(({ label, value }) => (
              <div key={label} style={{ borderLeft: "2px solid rgba(255,182,39,0.3)", paddingLeft: "1rem" }}>
                <div style={{ fontFamily: "'Fira Code', monospace", fontSize: "0.6rem", color: "#64748b", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.25rem" }}>{label}</div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "#e2e8f0" }}>{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Overview ── */}
      <section style={{ background: "#0d1520", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ fontFamily: "'Fira Code', monospace", color: "#00d9ff", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>// OVERVIEW</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "#cbd5e1", marginBottom: "1.25rem" }}>
                Following the acquisition of Merit Energy assets, IPXCOM was engaged to execute the end-to-end transfer of data, systems, personnel infrastructure, and communications platforms into a new operational environment under Lambda Energy.
              </p>
              <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "#94a3b8" }}>
                This effort extended beyond a standard IT migration. It required maintaining uninterrupted oil and gas operations, while simultaneously establishing a secure, scalable, and fully independent technology architecture — including the rapid deployment of a new Houston-based headquarters.
              </p>
            </div>
            <div style={{ background: "rgba(255,182,39,0.05)", border: "1px solid rgba(255,182,39,0.2)", padding: "2rem" }}>
              <div style={{ fontFamily: "'Fira Code', monospace", color: "#ffb627", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>MISSION-CRITICAL OBJECTIVE</div>
              <p style={{ fontSize: "1.1rem", lineHeight: 1.7, color: "#e2e8f0", fontStyle: "italic", marginBottom: "1rem" }}>
                "Ensure zero operational disruption while transferring full control of all technology systems from legacy ownership to Lambda Energy — on schedule."
              </p>
              <p style={{ fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.6 }}>
                This included field production systems, SCADA networks, corporate IT platforms, and communications infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Architecture Diagram ── */}
      <section style={{ background: "#06090d", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ fontFamily: "'Fira Code', monospace", color: "#00d9ff", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.5rem" }}>// TRANSITION ARCHITECTURE</div>
          <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "2rem" }}>IPXCOM served as the execution engine between Merit (legacy) and Lambda (new owner), delivering four parallel workstreams simultaneously.</p>
          <div style={{ background: "#0d1520", border: "1px solid rgba(0,217,255,0.1)", padding: "1.5rem", borderRadius: "4px" }}>
            <img src={ARCH_DIAGRAM} alt="Lambda Energy Technology Transition Architecture" style={{ width: "100%", objectFit: "contain", maxHeight: "420px" }} />
          </div>
        </div>
      </section>

      {/* ── Workstream Flow Diagram ── */}
      <section style={{ background: "#0d1520", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ fontFamily: "'Fira Code', monospace", color: "#00d9ff", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.5rem" }}>// 11-WORKSTREAM EXECUTION PIPELINE</div>
          <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "2rem" }}>Sequential execution flow from Merit legacy handoff to Lambda operational readiness.</p>
          <div style={{ background: "#06090d", border: "1px solid rgba(0,217,255,0.1)", padding: "1.5rem", borderRadius: "4px", overflowX: "auto" }}>
            <img src={FLOW_DIAGRAM} alt="11 Workstream Execution Pipeline" style={{ width: "100%", minWidth: "800px", objectFit: "contain" }} />
          </div>
        </div>
      </section>

      {/* ── 11 Workstreams ── */}
      <section style={{ background: "#06090d", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ fontFamily: "'Fira Code', monospace", color: "#00d9ff", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.5rem" }}>// DETAILED WORKSTREAM BREAKDOWN</div>
          <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "2.5rem" }}>Each workstream was executed in parallel where possible, with critical path dependencies managed by IPXCOM's project team.</p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {workstreams.map(({ n, color, title, body, bullets }) => (
              <div key={n} style={{ background: "#0d1520", border: `1px solid ${color}22`, borderLeft: `3px solid ${color}` }}>
                <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "0", alignItems: "stretch" }}>
                  {/* Number column */}
                  <div style={{ background: `${color}11`, padding: "1.5rem 1.25rem", display: "flex", alignItems: "flex-start", justifyContent: "center", minWidth: "60px" }}>
                    <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.2rem", fontWeight: 900, color, opacity: 0.8 }}>{n}</span>
                  </div>
                  {/* Content column */}
                  <div style={{ padding: "1.5rem 1.75rem" }}>
                    <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.95rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.75rem", letterSpacing: "0.04em" }}>{title}</h3>
                    <p style={{ fontSize: "0.88rem", lineHeight: 1.75, color: "#94a3b8", marginBottom: "1rem" }}>{body}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {bullets.map((b) => (
                        <span key={b} style={{ display: "flex", alignItems: "center", gap: "0.4rem", background: `${color}0a`, border: `1px solid ${color}22`, padding: "0.25rem 0.65rem", fontSize: "0.75rem", color: "#cbd5e1" }}>
                          <span style={{ color, fontSize: "0.6rem" }}>◆</span> {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Outcomes ── */}
      <section style={{ background: "#0d1520", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ fontFamily: "'Fira Code', monospace", color: "#ffb627", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1.5rem" }}>// OUTCOME ACHIEVED</div>
          <div style={{ background: "rgba(255,182,39,0.05)", border: "1px solid rgba(255,182,39,0.2)", padding: "2.5rem" }}>
            <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "#cbd5e1", marginBottom: "2rem" }}>
              IPXCOM successfully delivered a complete technology transition within the agreed timeline, achieving all mission-critical objectives without operational disruption.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
              {outcomes.map(({ icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: "0.75rem", background: "rgba(255,182,39,0.06)", border: "1px solid rgba(255,182,39,0.15)", padding: "1rem 1.25rem" }}>
                  <span style={{ color: "#ffb627", fontSize: "1.1rem", fontWeight: 700 }}>{icon}</span>
                  <span style={{ color: "#e2e8f0", fontSize: "0.85rem", lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── IPXCOM Value ── */}
      <section style={{ background: "#06090d", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ fontFamily: "'Fira Code', monospace", color: "#00d9ff", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1.5rem" }}>// IPXCOM VALUE DEMONSTRATED</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem", marginBottom: "3rem" }}>
            {ipxValues.map(({ title, desc }) => (
              <div key={title} style={{ background: "#0d1520", border: "1px solid rgba(0,217,255,0.12)", padding: "1.5rem", borderTop: "2px solid #00d9ff" }}>
                <h4 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "#00d9ff", marginBottom: "0.75rem", letterSpacing: "0.06em" }}>{title}</h4>
                <p style={{ fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>

          {/* Closing Statement */}
          <div style={{ background: "rgba(0,217,255,0.04)", border: "1px solid rgba(0,217,255,0.15)", padding: "2.5rem", borderLeft: "4px solid #00d9ff" }}>
            <div style={{ fontFamily: "'Fira Code', monospace", color: "#00d9ff", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>CLOSING STATEMENT</div>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "#cbd5e1", fontStyle: "italic" }}>
              "In acquisition environments where operational continuity is non-negotiable, IPXCOM delivers the expertise, discipline, and execution required to transition entire technology ecosystems — securely, efficiently, and without compromise."
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA / Navigation ── */}
      <section style={{ background: "#000", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <div style={{ fontFamily: "'Fira Code', monospace", color: "#64748b", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.5rem" }}>RELATED PAGES</div>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/lambda-energy">
                <span style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "#ffb627", fontFamily: "'Fira Code', monospace", fontSize: "0.8rem", cursor: "pointer", textDecoration: "underline" }}>
                  Lambda Energy Full Case Study <ArrowRight size={13} />
                </span>
              </Link>
              <Link href="/oil-gas">
                <span style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.8rem", cursor: "pointer", textDecoration: "underline" }}>
                  Oil & Gas Services <ArrowRight size={13} />
                </span>
              </Link>
            </div>
          </div>
          <Link href="/contact">
            <button style={{ background: "#00d9ff", color: "#000", fontFamily: "'Orbitron', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", padding: "0.9rem 2rem", border: "none", cursor: "pointer", textTransform: "uppercase" }}>
              TALK TO AN ENGINEER →
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
