import { Link, useLocation } from 'wouter';
import { useEffect } from 'react';
import { Building2, Settings, Brain, Shield, Wifi, Phone, ArrowRight, CheckCircle2, Satellite, Radio, Server, Lock, Signal } from 'lucide-react';

const CYBER_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/cybersecurity-MPtsqmUdQJ9GEzBzVk4yWr.webp';
const COMMAND_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/command-center-PT9qib9nUkAaQF77QHVJH2.webp';
const SATELLITE_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/satellite-vsat-MHUyx5ckVikra8ySwW4Hbc.webp';
const IOT_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/iot-sensors-VH2Pvp2vru7q2A4DAhK2Su.webp';

const services = [
  {
    id: 'build',
    icon: Building2,
    label: '01 / BUILD',
    title: 'Build Infrastructure',
    subtitle: 'Rapid deployment for extreme environments',
    description: 'IPXCOM delivers mission-critical infrastructure in 5–21 days using SIP (Structural Insulated Panel) construction — 10× faster than conventional methods. From remote oilfield command centers to port operations facilities, we build hardened, connected infrastructure that operates from day one.',
    image: SATELLITE_IMG,
    features: [
      'SIP rapid-build facilities (5–21 day deployment)',
      'Multi-orbit VSAT: GEO, MEO, LEO (Starlink) connectivity',
      'Private LTE & LoRaWAN field sensor networks',
      'Microwave & fiber backbone design and installation',
      'Solar + battery power systems for off-grid sites',
      'EPC project delivery across 40+ countries',
    ],
    docs: ['ENG-LIB-2026-005', 'ENG-LIB-2026-012', 'ENG-LIB-2026-008'],
  },
  {
    id: 'operate',
    icon: Settings,
    label: '02 / OPERATE',
    title: 'Operate Systems',
    subtitle: '24×7 managed operations from global NOC',
    description: 'IPXCOM\'s 24×7 Network Operations Center — staffed by 50+ engineers across the US and India — provides continuous monitoring, management, and support for all operational technology systems. Our managed services model delivers enterprise-grade operations at a fraction of the cost of in-house teams.',
    image: COMMAND_IMG,
    features: [
      '24×7×365 NOC with India engineering scale',
      'SCADA design, integration, and managed operations',
      'VoIP, Microsoft Teams Direct Routing & AltiGen PBX',
      'Managed network services (SD-WAN, MPLS, satellite)',
      'Field engineering teams in 40+ countries',
      'SLA-backed uptime: >99.5% for all managed systems',
    ],
    docs: ['ENG-LIB-2026-007', 'ENG-LIB-2026-010', 'ENG-LIB-2026-001'],
  },
  {
    id: 'intelligence',
    icon: Brain,
    label: '03 / INTELLIGENCE',
    title: 'Operational Intelligence',
    subtitle: 'Data-driven decisions from field to boardroom',
    description: 'IPXCOM transforms raw operational data into actionable intelligence through AWS cloud platforms, AI/ML analytics, and custom dashboard development. Our India-based software team delivers bespoke applications that connect SCADA historians, IoT sensor networks, and enterprise systems into unified operational intelligence platforms.',
    image: COMMAND_IMG,
    features: [
      'AWS cloud migration and managed cloud operations',
      'SCADA historian integration and analytics',
      'Custom dashboard and reporting development',
      'AI/ML models for predictive maintenance',
      'Geoscience data processing and interpretation',
      'Real-time operational dashboards for executives',
    ],
    docs: ['ENG-LIB-2026-002', 'ENG-LIB-2026-009'],
  },
  {
    id: 'cybersecurity',
    icon: Shield,
    label: '04 / CYBERSECURITY',
    title: 'Zero Trust Cybersecurity',
    subtitle: '25 years. Zero breaches. IEC 62443 compliant.',
    description: 'IPXCOM\'s Zero Trust Cybersecurity Framework protects operational technology environments with the same rigor applied to enterprise IT — but with deep understanding of OT constraints, legacy systems, and the safety-critical nature of industrial control systems. Our 25-year zero-breach record speaks for itself.',
    image: CYBER_IMG,
    features: [
      'Zero Trust Architecture (NIST SP 800-207)',
      'IEC 62443 OT security implementation (SL2 baseline)',
      'Purdue model network segmentation',
      'SOC monitoring with <4 hour mean time to detect',
      'Incident response planning and tabletop exercises',
      'CMMC 2.0 compliance for government contractors',
    ],
    docs: ['ENG-LIB-2026-011'],
  },
  {
    id: 'iot',
    icon: Wifi,
    label: '05 / IoT & CONNECTIVITY',
    title: 'IoT & Remote Connectivity',
    subtitle: 'LoRa, NB-IoT, u-blox & multi-orbit satellite',
    description: 'IPXCOM connects the unconnected — deploying industrial IoT sensor networks across pipelines, wellheads, ports, and remote infrastructure using LoRaWAN, NB-IoT, and cellular IoT technologies. Our u-blox certified platform delivers 5–10 year battery life for remote sensors with no cellular coverage.',
    image: IOT_IMG,
    features: [
      'LoRaWAN network design and deployment',
      'NB-IoT and LTE-M cellular IoT solutions',
      'u-blox certified module integration',
      'Industrial sensor interfacing (4-20mA, Modbus, SDI-12)',
      'Solar-powered IoT nodes for off-grid deployment',
      'Cloud IoT platform integration (AWS IoT, Azure IoT)',
    ],
    docs: ['ENG-LIB-2026-008', 'ENG-LIB-2026-012'],
  },
  {
    id: 'voip',
    icon: Phone,
    label: '06 / UNIFIED COMMS',
    title: 'VoIP & Unified Communications',
    subtitle: '25-year AltiGen Master Dealer | Teams Direct Routing',
    description: 'IPXCOM is a 25-year AltiGen Certified Master Dealer and Microsoft Teams Direct Routing specialist. We modernize enterprise communications for organizations operating in the world\'s most demanding environments — from offshore platforms to remote mining camps — with HD voice, AI-enhanced contact centers, and seamless SCADA alarm integration.',
    image: COMMAND_IMG,
    features: [
      'Microsoft Teams Direct Routing (certified SBC partner)',
      'AltiGen MaxCloud PBX and MaxContact center',
      'SIP trunking and PSTN connectivity worldwide',
      'Legacy PBX migration (TDM → IP → Cloud)',
      'SCADA alarm routing to Teams channels',
      'AI-enhanced call center with sentiment analysis',
    ],
    docs: ['ENG-LIB-2026-010'],
  },
  {
    id: 'starlink',
    icon: Signal,
    label: '07 / SATELLITE DIRECT',
    title: 'Starlink Distributor & T-Mobile Direct-to-Cell',
    subtitle: 'IPXCOM Authorized Starlink Distributor | T-Mobile Satellite Partner',
    description: 'IPXCOM is an authorized Starlink distributor and T-Mobile satellite connectivity partner — deploying the next generation of remote field communications. The T-Mobile + Starlink Direct-to-Cell system (T-Satellite) is live and operational in 2026, turning any standard T-Mobile smartphone into a satellite-connected device with no special hardware required. When your field crew loses cell signal, their phone automatically connects to the Starlink constellation — displaying "T-Mobile SpaceX" or "T-Sat+Starlink" on screen.',
    image: SATELLITE_IMG,
    features: [
      'SMS/MMS texting — fully live on T-Mobile Starlink Direct-to-Cell (2026)',
      'Emergency 911 texting — works even on other carriers in range',
      'Location sharing — GPS-accurate position via satellite link',
      'WhatsApp, Maps, and essential apps — basic functionality over satellite',
      'Automatic satellite fallback — seamless, no manual switching required',
      'Starlink Business & Maritime terminals for fixed and vessel deployments',
      'VSAT + Starlink hybrid architectures for oil fields, mines, and remote camps',
      'Voice calling over satellite — roadmap live Q3 2026 on T-Mobile network',
    ],
    docs: ['ENG-LIB-2026-008'],
  },
];

export default function Services() {
  const [location] = useLocation();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
  return (
    <div className="min-h-screen bg-[#060e1a] pt-24">
      {/* Page header */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'linear-gradient(#00d9ff 1px, transparent 1px), linear-gradient(90deg, #00d9ff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-4">IPXCOM / SERVICES</div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              End-to-End<br />
              <span className="text-[#00d9ff]">Operational</span><br />
              Infrastructure
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
              From rapid-build field facilities through 24×7 managed operations to AI-powered operational intelligence — IPXCOM delivers the complete infrastructure stack for mission-critical environments worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 space-y-0">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            const isEven = idx % 2 === 0;
            return (
              <div key={svc.id} id={svc.id} className="border-t border-[#00d9ff]/10 py-20">
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:grid-flow-dense'}`}>
                  {/* Text */}
                  <div className={isEven ? '' : 'lg:col-start-2'}>
                    <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-3">{svc.label}</div>
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-2">{svc.title}</h2>
                    <div className="text-[#00d9ff]/70 text-sm mb-5 font-medium">{svc.subtitle}</div>
                    <p className="text-gray-400 leading-relaxed mb-8">{svc.description}</p>
                    <ul className="space-y-3 mb-8">
                      {svc.features.map(f => (
                        <li key={f} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-[#00d9ff] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {svc.docs.map(d => (
                        <Link key={d} href="/engineering-library">
                          <span className="text-xs font-mono bg-[#00d9ff]/10 text-[#00d9ff] border border-[#00d9ff]/20 px-3 py-1 hover:bg-[#00d9ff]/20 transition-colors cursor-pointer">{d}</span>
                        </Link>
                      ))}
                    </div>
                    <Link href="/contact">
                      <button className="flex items-center gap-2 bg-[#00d9ff] text-[#060e1a] px-6 py-3 font-bold text-sm hover:bg-white transition-colors">
                        Request Briefing <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                  {/* Image */}
                  <div className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}>
                    <div className="relative">
                      <div className="absolute -inset-px bg-gradient-to-br from-[#00d9ff]/20 to-transparent" />
                      <img src={svc.image} alt={svc.title} className="w-full object-cover h-72 lg:h-96" style={{ objectFit: 'cover' }} />
                      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#060e1a]/80 to-transparent" />
                      <div className="absolute top-4 left-4 bg-[#060e1a]/80 border border-[#00d9ff]/30 px-3 py-1.5 flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#00d9ff]" />
                        <span className="text-xs font-mono text-[#00d9ff] tracking-wider">{svc.label}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#00d9ff]/15 bg-[#040b14] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-4">READY TO DEPLOY</div>
          <h2 className="text-4xl font-black text-white mb-6">One Partner. Complete Capability.</h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            IPXCOM's one-stop-shop model eliminates the complexity of managing multiple vendors across your infrastructure stack. From concept to operations, we own the outcome.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="bg-[#00d9ff] text-[#060e1a] px-8 py-4 font-bold text-sm tracking-wide hover:bg-white transition-colors">
                SCHEDULE A TECHNICAL BRIEFING
              </button>
            </Link>
            <Link href="/engineering-library">
              <button className="border border-[#00d9ff]/40 text-[#00d9ff] px-8 py-4 font-bold text-sm tracking-wide hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 transition-colors">
                VIEW ENGINEERING LIBRARY
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
