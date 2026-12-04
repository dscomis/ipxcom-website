import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const IMG_BAKU_WASTELAND = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/xZY6h5BxajBu_48d5e789.jpeg";
const IMG_BAKU_DERRICKS  = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/DZZZFdu5MjQz_434a015f.jpg";
const IMG_BAKU_GUARDIAN  = "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/F3Xrusjh0iR1_9e2b16a4.jpg";

const solutions = [
  {
    num: "01",
    title: "Power & Grid Restoration",
    body: "Installed generators and rebuilt electrical wiring systems stripped by departing Soviet forces. Delivered stable power to oilfield sites operating through harsh Caucasus winters — enabling continuous operations where none had existed.",
  },
  {
    num: "02",
    title: "VSAT & Communications",
    body: "Deployed VSAT ground stations in remote oilfields across Azerbaijan and Georgia. Established integrated voice and data networks enabling VOIP communications between Baku, Tbilisi, London, and Houston — the first real-time cross-continental collaboration in the region.",
  },
  {
    num: "03",
    title: "Legacy Data Digitisation",
    body: "Built rapid digitisation workflows to convert vast Soviet-era paper archives — well logs, seismic records, geological maps, cross-sections — into digital formats. Technical teams could access and analyse subsurface data for the first time, accelerating decision-making across the corridor.",
  },
  {
    num: "04",
    title: "Policies, Procedures & Safety",
    body: "Developed standardised operational policies and safety procedures across all sites. Every system deployed was engineered for resilience and adaptability in an unpredictable, post-conflict environment — establishing the operational discipline that IPXCOM carries into every engagement today.",
  },
];

const timeline = [
  { year: "1994", event: "Contract of the Century", detail: "Azerbaijan signs the $8B production-sharing agreement — Western energy companies enter the Caspian. IPXCOM principal begins engagement with Frontera Resources." },
  { year: "1996", event: "Deployment — Baku, Azerbaijan", detail: "Field deployment begins. Soviet-era oilfields active but communications unreliable, telemetry manual, critical data locked in paper archives." },
  { year: "1996–1997", event: "Power Grid & VSAT Installation", detail: "Generators installed, electrical wiring rebuilt, VSAT ground stations deployed in remote fields. First real-time voice/data link between Baku, Tbilisi, London, and Houston established." },
  { year: "1997–1999", event: "Georgia Corridor — Tbilisi Operations", detail: "Georgia becomes the critical transit corridor under Shevardnadze. IPXCOM extends infrastructure to Tbilisi — communications, power, and operational systems bridging the Caspian to global markets." },
  { year: "1998–2000", event: "Legacy Data Digitisation Programme", detail: "Overnight digitisation of Soviet well logs, seismic records, and geological cross-sections. Subsurface data made accessible to technical teams across continents for the first time." },
  { year: "1999–2001", event: "Security Operations & Completion", detail: "Operations conducted under armed government security detail throughout — active Chechen War created real kidnapping risks for US personnel. Programme completed with 100% personnel safety record." },
];

export default function EngLib016() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div style={{ background: "#080d14", minHeight: "100vh", color: "#e2e8f0" }}>
      <Navigation />

      {/* ── HERO ── */}
      <section style={{ position: "relative", minHeight: "75vh", display: "flex", alignItems: "flex-end" }}>
        <img
          src={IMG_BAKU_WASTELAND}
          alt="Abandoned Soviet-era oil derricks across the Absheron Peninsula, Baku, Azerbaijan"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        {/* Dark gradient overlay — left heavy for text legibility */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(8,13,20,0.97) 0%, rgba(8,13,20,0.85) 45%, rgba(8,13,20,0.35) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,13,20,1) 0%, transparent 50%)" }} />

        <div style={{ position: "relative", zIndex: 10, maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(2rem, 6vw, 6rem) 5rem", width: "100%" }}>
          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", border: "1px solid rgba(0,217,255,0.3)", background: "rgba(0,217,255,0.06)", padding: "0.35rem 0.9rem", marginBottom: "1.5rem" }}>
            <div style={{ width: "5px", height: "5px", background: "#00d9ff", borderRadius: "50%" }} />
            <span style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>
              ENG-LIB-2026-016 · FRONTERA RESOURCES · AZERBAIJAN · GEORGIA · 1996–2001
            </span>
          </div>

          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 900, lineHeight: 1.05, color: "#ffffff", marginBottom: "1.25rem", maxWidth: "780px" }}>
            Rebuilding the Caspian.<br />
            <span style={{ color: "#00d9ff" }}>After the Soviets Left.</span>
          </h1>

          <p style={{ color: "#94a3b8", fontSize: "1.05rem", lineHeight: 1.8, maxWidth: "640px", marginBottom: "2rem" }}>
            In 1996, IPXCOM's principal deployed into Azerbaijan and Georgia with Frontera Resources — restoring power, communications, and data infrastructure to oilfields abandoned by a collapsing empire. Five years. Two countries. Zero incidents.
          </p>

          {/* Stats strip */}
          <div style={{ display: "flex", gap: "2.5rem", flexWrap: "wrap" }}>
            {[
              { v: "5 Years", l: "In-Country Operations" },
              { v: "2 Nations", l: "Azerbaijan & Georgia" },
              { v: "1996", l: "Post-Soviet Deployment" },
              { v: "100%", l: "Personnel Safety Record" },
            ].map(({ v, l }) => (
              <div key={v}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1.3rem", fontWeight: 700, color: "#00d9ff" }}>{v}</div>
                <div style={{ color: "#64748b", fontFamily: "'Fira Code', monospace", fontSize: "0.62rem", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "0.2rem" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTEXT ── */}
      <section style={{ background: "#0a1018", padding: "5rem clamp(2rem, 6vw, 6rem)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          <div>
            <p style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem" }}>THE SITUATION</p>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.2, marginBottom: "1.5rem" }}>
              What the Soviets Left Behind
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "0.98rem", lineHeight: 1.9, marginBottom: "1rem" }}>
              When the Soviet Union collapsed, the departing forces stripped power lines bare — taking the copper wire and leaving entire regions without heat or electricity in the depths of Caucasus winters. The oilfields of Azerbaijan's Absheron Peninsula were active but operating on crumbling infrastructure: communications unreliable, telemetry manual, critical geological data locked in paper archives.
            </p>
            <p style={{ color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.9, marginBottom: "1rem" }}>
              At the same time, the 1994 "Contract of the Century" had opened Azerbaijan to Western energy companies — bringing urgency and expectations for modern, real-time operations. Georgia, under President Eduard Shevardnadze, was emerging as the critical transit corridor linking the Caspian to global markets. The region was stabilising politically, but infrastructure was inconsistent at best.
            </p>
            <p style={{ color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.9 }}>
              Environmental disasters compounded the challenge — decades of Soviet-era extraction had left the Absheron Peninsula among the most polluted places on earth, with oil-saturated soil, contaminated groundwater, and abandoned derricks stretching to the horizon. Rehabilitation meant not just restoring operations, but doing so responsibly in a landscape that had been systematically destroyed.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ position: "relative" }}>
              <img
                src={IMG_BAKU_DERRICKS}
                alt="Hundreds of Soviet-era oil derricks across the Caspian Sea, Baku Azerbaijan"
                style={{ width: "100%", height: "280px", objectFit: "cover", objectPosition: "center", display: "block" }}
              />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.75)", padding: "8px 14px" }}>
                <p style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0 }}>
                  ABSHERON PENINSULA · SOVIET-ERA OILFIELDS · CASPIAN SEA
                </p>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <img
                src={IMG_BAKU_GUARDIAN}
                alt="Abandoned oil infrastructure and environmental contamination, Baku"
                style={{ width: "100%", height: "200px", objectFit: "cover", objectPosition: "center", display: "block" }}
              />
              <div style={{ position: "absolute", top: 0, left: 0, background: "rgba(0,217,255,0.1)", border: "1px solid rgba(0,217,255,0.25)", padding: "6px 12px" }}>
                <span style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.58rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>ENVIRONMENTAL DISASTER ZONE · REHABILITATION REQUIRED</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUTION CARDS ── */}
      <section style={{ background: "#080d14", padding: "5rem clamp(2rem, 6vw, 6rem)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <p style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.75rem" }}>IPXCOM SOLUTION</p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 700, color: "#ffffff", marginBottom: "3rem" }}>
            Built from the Ground Up
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "2px" }}>
            {solutions.map((s) => (
              <div key={s.num} style={{ background: "#0d1520", padding: "2.5rem", borderTop: "2px solid rgba(0,217,255,0.15)" }}>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.7rem", color: "#00d9ff", letterSpacing: "0.2em", marginBottom: "0.75rem" }}>{s.num}</div>
                <h3 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#ffffff", marginBottom: "0.75rem" }}>{s.title}</h3>
                <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.85 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECURITY CALLOUT ── */}
      <section style={{ background: "#0a0f18", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)", padding: "4rem clamp(2rem, 6vw, 6rem)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ width: "40px", height: "2px", background: "#00d9ff", margin: "0 auto 1.5rem" }} />
          <blockquote style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.1rem, 2vw, 1.6rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.4, marginBottom: "1.25rem" }}>
            "The instability in the region — including the ongoing First Chechen War — created real security risks for foreign workers. We were assigned armed government protection that accompanied us daily."
          </blockquote>
          <p style={{ color: "#64748b", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            IPXCOM PRINCIPAL · BAKU, AZERBAIJAN · 1996–2001
          </p>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section style={{ background: "#080d14", padding: "5rem clamp(2rem, 6vw, 6rem)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <p style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.75rem" }}>PROGRAMME TIMELINE</p>
          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 700, color: "#ffffff", marginBottom: "3rem" }}>
            Five Years in the Caspian Corridor
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {timeline.map((t, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: "2rem", padding: "1.75rem 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div>
                  <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "#00d9ff" }}>{t.year}</div>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "#e2e8f0", fontSize: "0.95rem", marginBottom: "0.35rem" }}>{t.event}</div>
                  <div style={{ color: "#64748b", fontSize: "0.88rem", lineHeight: 1.75 }}>{t.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING PRINCIPLE ── */}
      <section style={{ background: "#0d1520", padding: "5rem clamp(2rem, 6vw, 6rem)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <div>
            <p style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem" }}>THE IPXCOM PRINCIPLE</p>
            <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.2, marginBottom: "1.5rem" }}>
              A Pattern That Has Never Changed
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "0.98rem", lineHeight: 1.9, marginBottom: "1rem" }}>
              What was built in Azerbaijan and Georgia in 1996 were early versions of the connected, data-driven operations IPXCOM delivers today. The principles remain unchanged across 25 years and 100 countries: deploy rapidly, engineer for resilience, and deliver real-time intelligence wherever it is needed.
            </p>
            <p style={{ color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.9, marginBottom: "2rem" }}>
              From the stripped power lines of post-Soviet Baku to the 248 CTBTO monitoring stations across 100 countries, to the Lagos State 767 emergency network serving 20 million people — the mission is always the same. Build infrastructure that works when nothing else does.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link
                href="/past-performance"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#00d9ff", color: "#06090d", fontFamily: "'Fira Code', monospace", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.85rem 1.75rem", textDecoration: "none" }}
              >
                Full 25-Year Timeline →
              </Link>
              <Link
                href="/contact"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", border: "1px solid rgba(0,217,255,0.35)", color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.85rem 1.75rem", textDecoration: "none" }}
              >
                Talk to an Engineer
              </Link>
            </div>
          </div>
          <div style={{ background: "#080d14", padding: "2.5rem", borderLeft: "3px solid #00d9ff" }}>
            <p style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1.25rem" }}>DOCUMENT REFERENCE</p>
            {[
              ["Document ID", "ENG-LIB-2026-016"],
              ["Classification", "Case Study — Infrastructure Rehabilitation"],
              ["Client", "Frontera Resources"],
              ["Region", "Azerbaijan & Georgia (Caspian Corridor)"],
              ["Period", "1996 – 2001 (5 Years)"],
              ["Scope", "Power, VSAT, VOIP, Data Digitisation, Security Ops"],
              ["Outcome", "100% Personnel Safety · Full Operational Continuity"],
              ["Context", "Post-Soviet Infrastructure Collapse · First Chechen War"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "1rem", padding: "0.6rem 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ color: "#475569", fontFamily: "'Fira Code', monospace", fontSize: "0.7rem", letterSpacing: "0.05em" }}>{k}</span>
                <span style={{ color: "#e2e8f0", fontSize: "0.85rem" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORY NAVIGATION ── */}
      <nav style={{ background: "#06090d", borderTop: "1px solid rgba(0,217,255,0.1)", padding: "1.5rem clamp(2rem, 6vw, 6rem)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <Link
            href="/engineering-library/015"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "#64748b", fontFamily: "'Fira Code', monospace", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}
          >
            <ArrowLeft size={14} /> Lagos State 767
          </Link>
          <Link
            href="/engineering-library"
            style={{ color: "#00d9ff", fontFamily: "'Fira Code', monospace", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}
          >
            ↑ All Case Studies
          </Link>
          <Link
            href="/past-performance"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "#64748b", fontFamily: "'Fira Code', monospace", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}
          >
            Full Timeline <ArrowRight size={14} />
          </Link>
        </div>
      </nav>

      <Footer />
    </div>
  );
}
