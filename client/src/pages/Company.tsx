import { Link, useLocation } from 'wouter';
import { useEffect } from 'react';
import { CheckCircle2, Globe, Shield, Users, Zap, ArrowRight } from 'lucide-react';

const COMMAND_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/command-center-PT9qib9nUkAaQF77QHVJH2.webp';

const milestones = [
  { year:'1999', event:'IPXCOM founded — first oilfield SCADA deployment in the Gulf of Mexico' },
  { year:'2001', event:'AltiGen Certified Master Dealer partnership established (25+ years)' },
  { year:'2005', event:'First international deployment: Nigeria offshore communications' },
  { year:'2008', event:'India engineering center established — 50+ engineers today' },
  { year:'2012', event:'Port of Berbera (Somaliland) VTS & maritime security deployment' },
  { year:'2015', event:'Kuwait Oil & Gas EPC program — 40+ oilfield sites' },
  { year:'2018', event:'Zero Trust cybersecurity framework formalized — zero breaches maintained' },
  { year:'2020', event:'Starlink integration — first LEO satellite deployments for oil & gas' },
  { year:'2022', event:'AWS Advanced Partner — cloud migration practice launched' },
  { year:'2024', event:'14-document Engineering Library published — 40+ countries, 250+ sites' },
  { year:'2026', event:'Engineering Library v2.0 released with 99 high-resolution graphics' },
];

const leadership = [
  {
    name: 'Scope of Experience of IPX Management Team',
    role: 'US-Based Senior Engineers',
    detail: 'IPX provides end-to-end voice, data and multimedia telecommunication services anywhere... even in the most remote places, and under the most difficult conditions. With our combination of fiber and satellite ground support systems and services, leading-edge last-mile wireless technology, and high-speed global access to the U.S. and European Internet backbone, we make it a reality for anyone to have long-term or temporary communication services wherever they are needed.\n\nIPX provides the highest quality Fiber and VSAT broadband systems; VOIP, Information Technology and Consulting to achieve the best in Enterprise Networks, Fiber & Satellite with unsurpassed voice communications, ideally suited for the African & global markets.\n\nHouston and Washington D.C. - IPX has Sales and Support Centers in Houston and Washington DC that support US Government Prime Contractors and Houston oil customers to provide end-to-end services from the field direct to client offices.',
  },
  {
    name: 'India Engineering Center',
    role: '10+ Software Developer Specialists and Database Analysts',
    detail: 'IPXCOM leverages a fully staffed software development team in India that has worked with us for more than a decade, creating a highly efficient global delivery model. This long-term relationship allows IPXCOM to rapidly design and deploy advanced web platforms, enterprise databases, mobile applications, and modern cloud-based systems. The result is cutting-edge software solutions built with the latest programming technologies while maintaining the reliability and engineering discipline that IPXCOM clients expect.',
  },
  {
    name: 'Local Support is the Difference',
    role: '100+ Field Proven Engineers',
    detail: 'After the start of IPX in 2001, we realized that what differentiates success with failure is having local technical support people. These lessons were learned from 20 years working in drilling and field levels projects for oil and gas firms. Working in inhospitable environments, local support crews restored critical services and were able to keep very expensive projects running smoothly.\n\nIPX has invested heavily in the local content where IPX does business. IPX has trained local African technicians in Washington DC and Houston for support of our technologies such as Fiber, Wireless, VSAT, PBX, networks, PC support and other network functions. With over 100 Field Proven Engineers we deliver on our basic principals.',
  },
];

export default function Company() {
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-4">IPXCOM / ABOUT</div>
              <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">25 Years.<br /><span className="text-[#00d9ff]">Zero Breaches.</span><br />100 Countries.</h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">For over 25 years, IPXCOM has engineered and operated secure communications networks for Fortune 50 companies, government agencies, and critical infrastructure worldwide. Our systems support military, energy, telecom, and remote operations environments where reliability and security are non-negotiable. With 24×7×365 monitoring and a proven 99.9% uptime record, IPXCOM delivers dependable connectivity for the world's most demanding missions.</p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[{value:'25+',label:'Years Operating'},{value:'0',label:'Security Breaches'},{value:'100',label:'Countries Served'},{value:'250+',label:'Sites Delivered'}].map(stat => (
                  <div key={stat.label} className="bg-[#0d1f35] border border-[#00d9ff]/15 p-4">
                    <div className="text-2xl font-black text-[#00d9ff] font-mono">{stat.value}</div>
                    <div className="text-xs text-gray-500 tracking-wider uppercase mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
              <Link href="/contact">
                <button className="flex items-center gap-2 bg-[#00d9ff] text-[#060e1a] px-6 py-3 font-bold text-sm hover:bg-white transition-colors">Contact Our Team <ArrowRight className="w-4 h-4" /></button>
              </Link>
            </div>
            <div className="relative">
              <img src={COMMAND_IMG} alt="IPXCOM Operations Center" className="w-full h-96" style={{objectFit:'cover'}} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a]/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-[#060e1a]/80 border border-[#00d9ff]/30 p-4">
                  <div className="text-[#00d9ff] text-xs font-mono tracking-wider mb-1">GLOBAL OPERATIONS CENTER</div>
                  <div className="text-white text-sm font-medium">24×7×365 NOC — US Leadership + India Engineering Scale</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The IPXCOM Model */}
      <section id="delivery" className="border-t border-[#00d9ff]/10 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-3">THE IPXCOM MODEL</div>
            <h2 className="text-4xl font-black text-white mb-4">One Partner. Complete Capability.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">IPXCOM's one-stop-shop model eliminates the complexity and risk of managing multiple vendors across your infrastructure stack.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {icon:Zap,title:'BUILD',desc:'Rapid-deploy infrastructure using SIP construction, multi-orbit satellite, and field IoT networks. 5–21 day deployment vs. 4–12 months conventional.'},
              {icon:Shield,title:'OPERATE',desc:'24x7 managed operations from our global NOC. US leadership, India engineering scale, field teams in 40+ countries.'},
              {icon:Globe,title:'INTELLIGENCE',desc:'AWS cloud platforms, SCADA analytics, AI/ML, and custom dashboards that transform operational data into decisions.'},
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-[#0a1628] border border-[#00d9ff]/10 p-8">
                  <div className="w-12 h-12 bg-[#00d9ff]/10 border border-[#00d9ff]/20 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-[#00d9ff]" />
                  </div>
                  <h3 className="text-xl font-black text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-[#00d9ff]/10 py-20 bg-[#040b14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-3">HISTORY</div>
          <h2 className="text-4xl font-black text-white mb-12">25 Years of Delivery</h2>
          <div className="relative">
            <div className="absolute left-24 top-0 bottom-0 w-px bg-[#00d9ff]/20" />
            <div className="space-y-6">
              {milestones.map(m => (
                <div key={m.year} className="flex gap-8 items-start">
                  <div className="w-16 text-right flex-shrink-0">
                    <span className="text-[#00d9ff] font-mono font-bold text-sm">{m.year}</span>
                  </div>
                  <div className="relative flex-shrink-0 mt-1">
                    <div className="w-3 h-3 bg-[#00d9ff] border-2 border-[#060e1a]" />
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{m.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="performance" className="border-t border-[#00d9ff]/10 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-3">OUR TEAM</div>
          <h2 className="text-4xl font-black text-white mb-12">Global Delivery Model</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {leadership.map(l => (
              <div key={l.name} className="bg-[#0a1628] border border-[#00d9ff]/10 p-8">
                <div className="w-10 h-10 bg-[#00d9ff]/10 border border-[#00d9ff]/20 flex items-center justify-center mb-4">
                  <Users className="w-5 h-5 text-[#00d9ff]" />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">{l.name}</h3>
                <div className="text-[#00d9ff] text-xs font-mono mb-3">{l.role}</div>
                <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">{l.detail}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#00d9ff]/15 bg-[#040b14] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-white mb-6">Ready to Work with IPXCOM?</h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">Contact our engineering team to discuss your project requirements, request a capability briefing, or download our complete Engineering Library.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"><button className="bg-[#00d9ff] text-[#060e1a] px-8 py-4 font-bold text-sm tracking-wide hover:bg-white transition-colors">CONTACT OUR TEAM</button></Link>
            <Link href="/engineering-library"><button className="border border-[#00d9ff]/40 text-[#00d9ff] px-8 py-4 font-bold text-sm tracking-wide hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 transition-colors">VIEW ENGINEERING LIBRARY</button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
