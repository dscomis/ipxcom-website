import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#0f1419] border-t border-[#00d9ff]/20 mt-20">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_VnkNNO_image_0b27294a.png"
                alt="IPX Logo"
                className="w-14 h-14 object-contain"
              />
              <span className="text-xl font-['Orbitron'] font-bold">IPXCOM</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Operational infrastructure platform for mission-critical systems in harsh and remote environments.
            </p>
            <div className="mt-4">
              <p className="text-xs text-[#00d9ff] font-['Fira_Code']">
                BUILD → OPERATE → INTELLIGENCE
              </p>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-sm font-['Orbitron'] font-bold text-[#00d9ff] mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/services#build"><span className="hover:text-[#00d9ff] transition-colors">Build Infrastructure</span></Link></li>
              <li><Link href="/services#operate"><span className="hover:text-[#00d9ff] transition-colors">Operate Systems</span></Link></li>
              <li><Link href="/services#intelligence"><span className="hover:text-[#00d9ff] transition-colors">Operational Intelligence</span></Link></li>
              <li><Link href="/services"><span className="hover:text-[#00d9ff] transition-colors">How It Works</span></Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-['Orbitron'] font-bold text-[#00d9ff] mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/industries"><span className="hover:text-[#00d9ff] transition-colors">Industries</span></Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-['Orbitron'] font-bold text-[#00d9ff] mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about"><span className="hover:text-[#00d9ff] transition-colors">About IPXCOM</span></Link></li>
              <li><Link href="/about"><span className="hover:text-[#00d9ff] transition-colors">Global Team</span></Link></li>
              <li><Link href="/about"><span className="hover:text-[#00d9ff] transition-colors">Contact</span></Link></li>
            </ul>
            <div className="mt-6 space-y-1 text-xs text-gray-500">
              <p className="font-['Fira_Code']">25+ years, zero breaches</p>
              <p>2100 West Loop South, Suite 800</p>
              <p>Houston, Texas 77027</p>
              <a href="tel:+17132999928" className="block hover:text-[#00d9ff] transition-colors">+1 (713) 299-9928</a>
              <a href="mailto:Sales@ipxcom.com" className="block hover:text-[#00d9ff] transition-colors">Sales@ipxcom.com</a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#00d9ff]/10">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>© 2026 IPXCOM. All rights reserved.</p>
            <p className="mt-2 md:mt-0 font-['Fira_Code'] text-xs">
              One Architecture Standard Worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
