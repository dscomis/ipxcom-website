import { Link } from 'wouter';
import { FileText, Download, ExternalLink, ArrowRight } from 'lucide-react';

const ZIP_URL = 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/CjAQuPdgUUvdPsyN.zip';

const docs = [
  { ref:'ENG-LIB-2026-001', title:'Vessel Traffic Management Systems & Port IoT Infrastructure', subtitle:'AIS, Radar, LoRa, Thermal Imaging & Cloud Command Centers', focus:'Port of Berbera (Somaliland)', tags:['Maritime','VTS','AIS','IoT'] },
  { ref:'ENG-LIB-2026-002', title:'AWS Cloud Migration Consulting Services', subtitle:'Enterprise Migration, Landing Zones & Managed Cloud Operations', focus:'Enterprise & Government Cloud Transformation', tags:['Cloud','AWS','Migration'] },
  { ref:'ENG-LIB-2026-003', title:'Advanced Bioremediation & Environmental Engineering', subtitle:'Nano-Biosurfactants, nZVI, AI-Optimized Microbial Consortia', focus:'Petroleum Hydrocarbon Contamination — Global', tags:['Environmental','Oil & Gas'] },
  { ref:'ENG-LIB-2026-004', title:'Integrated Oil Field Rehabilitation', subtitle:'Brownfield Modernization, Environmental Remediation & Operational Resilience', focus:'Venezuela — Lake Maracaibo & Orinoco Belt', tags:['Oil & Gas','EPC','SCADA'] },
  { ref:'ENG-LIB-2026-005', title:'Rapid Build Infrastructure: SIP Construction & LEED', subtitle:'Accelerated Deployment for Mission-Critical Facilities', focus:'Remote Sites, Emergency Operations, Government', tags:['Construction','SIP','LEED'] },
  { ref:'ENG-LIB-2026-006', title:'Broadcast Infrastructure, LEED Green Campus & Investor ROI', subtitle:'Studio Technology, Green Building Design & Financial Modeling', focus:'Broadcast Facilities, University Campuses', tags:['Broadcast','LEED','ROI'] },
  { ref:'ENG-LIB-2026-007', title:'Global Delivery Model: India Programming Team', subtitle:'10+ Years, 50+ Engineers, 40+ Countries Served', focus:'Software Development, Systems Integration & 24/7 NOC', tags:['Software','NOC','Global'] },
  { ref:'ENG-LIB-2026-008', title:'Advanced IoT Communications: LoRa, NB-IoT, u-blox', subtitle:'Connectivity Solutions for Remote, Harsh & Mission-Critical Environments', focus:'Oil & Gas, Maritime, Mining, Agriculture', tags:['IoT','LoRa','NB-IoT'] },
  { ref:'ENG-LIB-2026-009', title:'Mining SCADA, Geoscience Systems & Digital Mine Infrastructure', subtitle:'From Exploration to Production: Connected Mine Technology', focus:'Hard Rock, Open Pit, Underground & Offshore Mining', tags:['Mining','SCADA','Geoscience'] },
  { ref:'ENG-LIB-2026-010', title:'VoIP, Microsoft Teams & AltiGen: Enterprise Communications', subtitle:'25-Year AltiGen Certified Master Dealer | Teams Direct Routing', focus:'Oil & Gas, Maritime, Mining, Government', tags:['VoIP','Teams','AltiGen'] },
  { ref:'ENG-LIB-2026-011', title:'Zero Trust Cybersecurity Framework', subtitle:'OT/IT Security for Industrial & Mission-Critical Environments', focus:'Oil & Gas, Maritime, Mining, Government & Critical Infrastructure', tags:['Cybersecurity','Zero Trust','OT'] },
  { ref:'ENG-LIB-2026-012', title:'Multi-Orbit VSAT & Hybrid Connectivity', subtitle:'GEO, MEO, LEO & Terrestrial Network Integration', focus:'Oil & Gas, Maritime, Mining, Government & Remote Infrastructure', tags:['VSAT','Starlink','Satellite'] },
  { ref:'ENG-LIB-2026-013', title:'Integrated Coastal Security: Maritime Domain Awareness', subtitle:'Radar, AIS, Thermal Imaging, Drone Detection & Command Centers', focus:'Coast Guard, Navy, Port Authorities & Border Security', tags:['Defense','Coastal Security','Radar'] },
  { ref:'ENG-LIB-2026-014', title:'Oil & Gas Operations: Kuwait, Middle East & Global EPC', subtitle:'Teams Direct Routing, SCADA Integration & One-Stop-Shop Services', focus:'Kuwait Oil & Gas — Middle East & Global', tags:['Oil & Gas','Kuwait','EPC'], detailHref:'/engineering-library/014' },
  { ref:'ENG-LIB-2026-015', title:'Lagos State 767 Emergency Communications Network', subtitle:'Design, Deployment & 15+ Years of Operational Continuity', focus:'Lagos State Government — West Africa Public Safety', tags:['Emergency Response','Public Safety','VoIP','Government'], detailHref:'/engineering-library/015' },
  { ref:'ENG-LIB-2026-016', title:'Caspian Corridor Infrastructure Rehabilitation — Azerbaijan & Georgia', subtitle:'Post-Soviet Power Grid, VSAT & Data Digitisation with Frontera Resources', focus:'Frontera Resources — Baku-Tbilisi Energy Corridor · 1996–2001', tags:['Oil & Gas','Infrastructure Rehab','VSAT','Post-Soviet'], detailHref:'/engineering-library/016' },
  { ref:'ENG-LIB-2026-017', title:'Baghdad 300-Man Compound — Turnkey IT & Telecom in an Active Combat Zone', subtitle:'VSAT, VOIP, Cisco Core Network & Structured Cabling for Coalition Forces — Baghdad 2004', focus:'DynCorp · Parsons · Louis Berger Group · USAF · UN · Baghdad, Iraq 2004–2009', tags:['Defense','VSAT','VOIP','Combat Zone','Iraq'], detailHref:'/engineering-library/017' },
  { ref:'ENG-LIB-2026-018', title:'Post-Acquisition Technology Integration: Lambda Energy / Merit Energy', subtitle:'11-Workstream IT/OT Transition — SCADA, Cybersecurity, Houston HQ Build-Out & Data Migration', focus:'Lambda Energy · Merit Energy Acquisition · Michigan Gas Fields · Houston, TX', tags:['Oil & Gas','SCADA','Cybersecurity','Post-Acquisition','IT/OT'], detailHref:'/engineering-library/018' },
];

export default function EngineeringLibrary() {
  return (
    <div className="min-h-screen bg-[#060e1a] pt-24">
      <section className="relative py-20 overflow-hidden border-b border-[#00d9ff]/10">
        <div className="absolute inset-0 opacity-5" style={{backgroundImage:'linear-gradient(#00d9ff 1px, transparent 1px), linear-gradient(90deg, #00d9ff 1px, transparent 1px)',backgroundSize:'60px 60px'}} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-4">IPXCOM / ENGINEERING LIBRARY</div>
              <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">18 Technical<br /><span className="text-[#00d9ff]">Engineering</span><br />Documents</h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">IPXCOM's Engineering Library is the definitive technical reference for our capabilities across oil &amp; gas, maritime, mining, government, and defense sectors. Each document reflects real-world deployment experience across 40+ countries.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={ZIP_URL} target="_blank" rel="noopener noreferrer"><button className="flex items-center gap-2 bg-[#00d9ff] text-[#060e1a] px-6 py-3 font-bold text-sm hover:bg-white transition-colors"><Download className="w-4 h-4" /> Download Complete Library (1.1 GB)</button></a>
                <Link href="/contact"><button className="flex items-center gap-2 border border-[#00d9ff]/40 text-[#00d9ff] px-6 py-3 font-bold text-sm hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 transition-colors">Request Technical Briefing <ArrowRight className="w-4 h-4" /></button></Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[{value:'18',label:'Technical Documents'},{value:'99',label:'Engineering Graphics'},{value:'1.1 GB',label:'Complete Package'},{value:'2026',label:'Version Year'}].map(stat => (
                <div key={stat.label} className="bg-[#0d1f35] border border-[#00d9ff]/15 p-6 text-center">
                  <div className="text-3xl font-black text-[#00d9ff] font-mono mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 tracking-wider uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-black text-white">All Documents</h2>
            <a href={ZIP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#00d9ff] text-sm font-medium hover:text-white transition-colors"><Download className="w-4 h-4" /> Download All</a>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {docs.map((doc) => (
              <div key={doc.ref} className="bg-[#0a1628] border border-[#00d9ff]/10 hover:border-[#00d9ff]/30 transition-all duration-200 group">
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#00d9ff]/10 border border-[#00d9ff]/20 flex items-center justify-center flex-shrink-0"><FileText className="w-5 h-5 text-[#00d9ff]" /></div>
                      <div><div className="text-[#00d9ff] text-xs font-mono tracking-wider">{doc.ref}</div><div className="text-gray-600 text-xs mt-0.5">February 2026 · Version 2.0</div></div>
                    </div>
                    <a href={ZIP_URL} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#00d9ff] transition-colors flex-shrink-0 mt-1"><ExternalLink className="w-4 h-4" /></a>
                  </div>
                  <h3 className="text-white font-bold text-base leading-snug mb-1 group-hover:text-[#00d9ff] transition-colors">{doc.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">{doc.subtitle}</p>
                  <p className="text-gray-600 text-xs mb-4 italic">{doc.focus}</p>
                  <div className="flex flex-wrap gap-1.5">{doc.tags.map(tag => (<span key={tag} className="text-xs px-2 py-0.5 border bg-[#00d9ff]/10 text-[#00d9ff] border-[#00d9ff]/20 font-medium">{tag}</span>))}</div>
                </div>
                <div className="border-t border-[#00d9ff]/10 px-6 py-3 flex items-center justify-between">
                  <span className="text-gray-600 text-xs">IPXCOM Engineering Library — Client Distribution</span>
                  <div className="flex items-center gap-3">
                    {(doc as any).detailHref && (
                      <Link href={(doc as any).detailHref}><button className="text-xs text-white bg-[#00d9ff]/20 hover:bg-[#00d9ff]/40 border border-[#00d9ff]/30 px-3 py-1 font-bold transition-colors flex items-center gap-1">View Full Document</button></Link>
                    )}
                    <a href={ZIP_URL} target="_blank" rel="noopener noreferrer"><button className="text-xs text-[#00d9ff] font-medium hover:text-white transition-colors flex items-center gap-1"><Download className="w-3 h-3" /> Download</button></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-[#00d9ff]/10 bg-[#040b14] py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Ready to Discuss Your Requirements?</h2>
          <p className="text-gray-400 mb-8">Our engineering team is available for technical briefings, capability demonstrations, and proposal support.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"><button className="bg-[#00d9ff] text-[#060e1a] px-8 py-4 font-bold text-sm tracking-wide hover:bg-white transition-colors">SCHEDULE A BRIEFING</button></Link>
            <a href={ZIP_URL} target="_blank" rel="noopener noreferrer"><button className="border border-[#00d9ff]/40 text-[#00d9ff] px-8 py-4 font-bold text-sm tracking-wide hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 transition-colors flex items-center gap-2 justify-center"><Download className="w-4 h-4" /> DOWNLOAD COMPLETE LIBRARY</button></a>
          </div>
        </div>
      </section>
    </div>
  );
}
