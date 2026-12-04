import { Link } from 'wouter';
import { ArrowRight, Award, Globe, Zap } from 'lucide-react';

const caseStudies = [
  {
    id: 'dyncorp',
    href: '/africa/case-studies/dyncorp',
    client: 'DynCorp International',
    title: 'Multi-Country Field Operations Support',
    region: 'Sub-Saharan Africa',
    icon: Award,
    color: '#00d9ff',
    summary: 'IPXCOM deployed integrated communications, power, and IT infrastructure across multiple DynCorp field sites in sub-Saharan Africa — supporting peacekeeping logistics, base operations, and remote command connectivity.',
    tags: ['Communications', 'Power Infrastructure', 'Field IT', 'Logistics Support'],
  },
  {
    id: 'boad',
    href: '/africa/case-studies/boad',
    client: 'BOAD — West African Development Bank',
    title: 'Regional Financial Infrastructure Modernization',
    region: 'West Africa',
    icon: Globe,
    color: '#22c55e',
    summary: 'IPXCOM provided network infrastructure, unified communications, and secure connectivity solutions supporting BOAD\'s regional operations across West Africa — enabling secure inter-branch communications and digital banking infrastructure.',
    tags: ['Network Infrastructure', 'Unified Comms', 'Secure Connectivity', 'Banking IT'],
  },
  {
    id: 'trafigura',
    href: '/africa/case-studies/trafigura',
    client: 'Trafigura',
    title: 'Commodity Trading & Port Operations Infrastructure',
    region: 'Africa — Multiple Ports',
    icon: Zap,
    color: '#ffb627',
    summary: 'VSAT and VOIP network design and supply for Trafigura\'s oil and commodity trading operations across Singapore, London, Congo and Nigeria. Mission-critical connectivity for commodity traders linking to all aspects of Trafigura databases and pricing software.',
    tags: ['Commodity Trading', 'VOIP', 'VSAT', 'OT/IT Integration'],
  },
];

export default function AfricaCaseStudies() {
  return (
    <div className="min-h-screen bg-[#060e1a] pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-4">
          <Link href="/africa">
            <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest hover:underline cursor-pointer">← BACK TO AFRICA OPERATIONS</span>
          </Link>
        </div>
        <div className="inline-block px-4 py-1.5 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
          <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">AFRICA / CASE STUDIES</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-['Orbitron'] font-bold text-white mb-4">
          Africa Case Studies
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mb-16">
          25 years of mission-critical infrastructure deployments across sub-Saharan Africa, West Africa, and beyond — from peacekeeping logistics to commodity trading operations.
        </p>

        {/* Case Study Cards */}
        <div className="space-y-8">
          {caseStudies.map((cs) => {
            const Icon = cs.icon;
            return (
              <Link key={cs.id} href={cs.href}>
                <div className="group border border-white/10 bg-[#0a1628] hover:border-white/25 transition-all duration-300 cursor-pointer p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 flex items-center justify-center border" style={{ borderColor: `${cs.color}40`, backgroundColor: `${cs.color}15` }}>
                        <Icon className="w-7 h-7" style={{ color: cs.color }} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="text-xs font-['Fira_Code'] tracking-widest" style={{ color: cs.color }}>{cs.client}</span>
                        <span className="text-xs text-gray-600 font-['Fira_Code']">·</span>
                        <span className="text-xs text-gray-500 font-['Fira_Code']">{cs.region}</span>
                      </div>
                      <h2 className="text-xl font-['Orbitron'] font-bold text-white mb-3 group-hover:text-[#00d9ff] transition-colors">{cs.title}</h2>
                      <p className="text-gray-400 text-sm leading-relaxed mb-4">{cs.summary}</p>
                      <div className="flex flex-wrap gap-2">
                        {cs.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 text-xs font-['Fira_Code'] text-gray-400 border border-white/10">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex-shrink-0 flex items-center">
                      <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-[#00d9ff] group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 border border-[#00d9ff]/20 bg-[#00d9ff]/05 text-center">
          <p className="text-gray-400 mb-2 text-sm font-['Fira_Code'] tracking-wider">READY TO DEPLOY IN AFRICA?</p>
          <h3 className="text-2xl font-['Orbitron'] font-bold text-white mb-4">Start Your Africa Operations Briefing</h3>
          <Link href="/africa/qualify">
            <button className="bg-[#00d9ff] text-[#060e1a] px-8 py-3 font-bold text-sm tracking-wide hover:bg-[#00b8d9] transition-colors font-['Orbitron']">
              QUALIFY FOR AFRICA DEPLOYMENT →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
