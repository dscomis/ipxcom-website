import { Link, useLocation } from 'wouter';
import { useEffect } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const OILGAS_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/oilgas-hero-9T8NdjQ3tx7Cm7TexkHk7Y.webp';
const MARITIME_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/maritime-hero-6USVa2V9apShCcieFBt8kh.webp';
const MINING_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/mining-hero-nWqC7X8EuwGuTFuDRi4ET3.webp';
const GOV_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/government-mil-DTdpbhdK2NsSRjGfyBqPAx.webp';
const CYBER_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/cybersecurity-MPtsqmUdQJ9GEzBzVk4yWr.webp';

const industries = [
  { id:'oilgas', code:'OIL & GAS', title:'Oil & Gas Operations', subtitle:'Kuwait, Middle East & Global EPC Delivery', image:OILGAS_IMG,
    description:'IPXCOM is a trusted partner for oil and gas operators across Kuwait, Iraq, UAE, Venezuela, and globally — delivering EPC projects, communications modernization, SCADA integration, site remediation, and vendor management as a single-source partner. Our 45-year geoscience heritage and 25-year operational track record make us uniquely qualified for the full oil and gas lifecycle.',
    capabilities:['Oilfield communications stack (VSAT, LTE, microwave, LoRa)','SCADA design, integration, and managed operations','Microsoft Teams Direct Routing for field operations','Pipeline monitoring and leak detection IoT networks','Site remediation and environmental services','EPC project delivery: concept through commissioning','Vendor management across 200+ specialist companies','Kuwait, Iraq, UAE, Venezuela, Africa operations'],
    docs:['ENG-LIB-2026-014','ENG-LIB-2026-004','ENG-LIB-2026-003','ENG-LIB-2026-008'], stat:{value:'250+',label:'Oilfield Sites Delivered'} },
  { id:'maritime', code:'MARITIME & PORTS', title:'Maritime & Port Operations', subtitle:'VTS, AIS, Port IoT & Coastal Security', image:MARITIME_IMG,
    description:'IPXCOM delivers integrated maritime technology solutions — from Vessel Traffic Management Systems and AIS networks through port IoT infrastructure, coastal surveillance, and maritime cybersecurity. Our Port of Berbera (Somaliland) deployment is a reference implementation for modern port technology in challenging environments.',
    capabilities:['Vessel Traffic Management Systems (VTMS)','AIS base station networks and vessel tracking','Port IoT: crane monitoring, container tracking, environmental','Coastal surveillance: radar, thermal, drone detection','Maritime Domain Awareness command centers','Starlink Maritime and stabilized VSAT for vessels','Port cybersecurity (IMO MSC-FAL.1/Circ.3 compliant)','Rapid-build port operations facilities'],
    docs:['ENG-LIB-2026-001','ENG-LIB-2026-013','ENG-LIB-2026-012'], stat:{value:'15+',label:'Port Deployments'} },
  { id:'mining', code:'MINING & GEOSCIENCE', title:'Mining & Geoscience', subtitle:'Digital Mine Infrastructure & Geological Interpretation', image:MINING_IMG,
    description:'IPXCOM\'s mining practice spans the full mine lifecycle — from geoscience data acquisition and 3D geological modeling through digital mine infrastructure, SCADA automation, underground communications, and worker safety systems.',
    capabilities:['Geoscience: seismic processing, 3D geological modeling','Mining SCADA: ventilation, dewatering, hoisting, processing','Underground communications: leaky feeder, WiFi, private LTE','Worker safety: personnel tracking, gas detection, seismic','Mine network design with OT/IT segmentation','Environmental monitoring and regulatory compliance','AI-assisted geological interpretation (10× faster)','JORC/NI 43-101 compliant resource estimation'],
    docs:['ENG-LIB-2026-009','ENG-LIB-2026-011','ENG-LIB-2026-008'], stat:{value:'30+',label:'Mine Deployments'} },
  { id:'government', code:'GOVERNMENT & DEFENSE', title:'Government & Defense', subtitle:'Mission-Critical Infrastructure for Sovereign Operations', image:GOV_IMG,
    description:'IPXCOM delivers mission-critical technology infrastructure for government agencies, defense organizations, coast guard, and border security clients — with cleared personnel, CMMC 2.0 compliance, and a 25-year zero-breach security record.',
    capabilities:['Integrated coastal security and Maritime Domain Awareness','Rapid-build command and control facilities (5–21 days)','Zero Trust cybersecurity (CMMC 2.0, NIST CSF)','Secure communications: VoIP, satellite, encrypted data','Drone detection and counter-UAS systems','Government cloud migration (AWS GovCloud)','Cleared personnel for sensitive programs','Emergency operations center deployment'],
    docs:['ENG-LIB-2026-013','ENG-LIB-2026-011','ENG-LIB-2026-005','ENG-LIB-2026-012'], stat:{value:'0',label:'Security Breaches (25yr)'} },
  { id:'infrastructure', code:'SMART INFRASTRUCTURE', title:'Smart Infrastructure', subtitle:'Broadcast, LEED Campus & Connected Facilities', image:CYBER_IMG,
    description:'IPXCOM designs and builds smart infrastructure for broadcast facilities, university campuses, corporate headquarters, and government buildings — integrating LEED green building design, broadcast technology, fiber networks, and IoT building management.',
    capabilities:['Broadcast studio design and technology integration','LEED Platinum green building design and certification','Campus fiber network design and deployment','Building IoT: HVAC, lighting, access, energy management','Investor ROI modeling and financial analysis','SIP rapid-build construction for accelerated delivery','Renewable energy: solar, battery, grid integration','Smart city and utility infrastructure'],
    docs:['ENG-LIB-2026-006','ENG-LIB-2026-005','ENG-LIB-2026-008'], stat:{value:'60+',label:'Infrastructure Projects'} },
];

export default function Industries() {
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
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{backgroundImage:'linear-gradient(#00d9ff 1px, transparent 1px), linear-gradient(90deg, #00d9ff 1px, transparent 1px)',backgroundSize:'60px 60px'}} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-4">IPXCOM / INDUSTRIES</div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">Built for the<br /><span className="text-[#00d9ff]">World's Hardest</span><br />Environments</h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">IPXCOM operates where others won't — offshore platforms, desert oilfields, underground mines, remote ports, and conflict-adjacent zones. Our technology is proven in the most demanding conditions on earth.</p>
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          {industries.map((ind, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={ind.id} id={ind.id} className="border-t border-[#00d9ff]/10 py-20">
                <div className={`grid lg:grid-cols-2 gap-12 items-start ${isEven ? '' : 'lg:grid-flow-dense'}`}>
                  <div className={isEven ? '' : 'lg:col-start-2'}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase">{ind.code}</div>
                      <div className="h-px flex-1 bg-[#00d9ff]/20" />
                      <div className="bg-[#00d9ff]/10 border border-[#00d9ff]/20 px-3 py-1">
                        <span className="text-[#00d9ff] font-black font-mono text-sm">{ind.stat.value}</span>
                        <span className="text-gray-500 text-xs ml-1.5">{ind.stat.label}</span>
                      </div>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-2">{ind.title}</h2>
                    <div className="text-[#00d9ff]/70 text-sm mb-5 font-medium">{ind.subtitle}</div>
                    <p className="text-gray-400 leading-relaxed mb-8">{ind.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                      {ind.capabilities.map(c => (
                        <div key={c} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#00d9ff] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm">{c}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {ind.docs.map(d => (
                        <Link key={d} href="/engineering-library">
                          <span className="text-xs font-mono bg-[#00d9ff]/10 text-[#00d9ff] border border-[#00d9ff]/20 px-3 py-1 hover:bg-[#00d9ff]/20 transition-colors cursor-pointer">{d}</span>
                        </Link>
                      ))}
                    </div>
                    <Link href="/contact">
                      <button className="flex items-center gap-2 bg-[#00d9ff] text-[#060e1a] px-6 py-3 font-bold text-sm hover:bg-white transition-colors">
                        Discuss Your Project <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                  <div className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}>
                    <div className="relative">
                      <div className="absolute -inset-px bg-gradient-to-br from-[#00d9ff]/20 to-transparent" />
                      <img src={ind.image} alt={ind.title} className="w-full h-80 lg:h-[420px]" style={{objectFit:'cover'}} />
                      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#060e1a]/70 to-transparent" />
                      <div className="absolute top-4 left-4 bg-[#060e1a]/80 border border-[#00d9ff]/30 px-3 py-1.5">
                        <span className="text-xs font-mono text-[#00d9ff] tracking-wider">{ind.code}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="border-t border-[#00d9ff]/15 bg-[#040b14] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-4">YOUR SECTOR</div>
          <h2 className="text-4xl font-black text-white mb-6">Don't See Your Industry?</h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">IPXCOM has delivered projects across agriculture, utilities, telecommunications, and humanitarian operations. If your environment is remote, harsh, or mission-critical, we have the experience to deliver.</p>
          <Link href="/contact">
            <button className="bg-[#00d9ff] text-[#060e1a] px-8 py-4 font-bold text-sm tracking-wide hover:bg-white transition-colors">TELL US ABOUT YOUR PROJECT</button>
          </Link>
        </div>
      </section>
    </div>
  );
}
