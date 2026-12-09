import { Route, Switch, Link, useLocation } from 'wouter';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, Mail, Globe } from 'lucide-react';
import NewHome from './pages/NewHome';
import Services from './pages/Services';
import Industries from './pages/Industries';
import EngineeringLibrary from './pages/EngineeringLibrary';
import EngLib001 from './pages/EngLib001';
import EngLib014 from './pages/EngLib014';
import EngLib015 from './pages/EngLib015';
import EngLib016 from './pages/EngLib016';
import EngLib017 from './pages/EngLib017';
import EngLib018 from './pages/EngLib018';
import Company from './pages/Company';
import Contact from './pages/Contact';
import SpartanBuildings from './pages/SpartanBuildings';
import SpartanContact from './pages/SpartanContact';
import IoTMaintenance from './pages/IoTMaintenance';
import Venezuela from './pages/Venezuela';
import NotFound from './pages/NotFound';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import SecurityPage from './pages/SecurityPage';
import AfricaHome from './pages/africa/AfricaHome';
import AfricaCaseStudies from './pages/africa/AfricaCaseStudies';
import AfricaQualify from './pages/africa/AfricaQualify';
import DynCorpCaseStudy from './pages/africa/case-studies/DynCorpCaseStudy';
import BOADCaseStudy from './pages/africa/case-studies/BOADCaseStudy';
import TrafiguraCaseStudy from './pages/africa/case-studies/TrafiguraCaseStudy';
import SomalilandDataCenter from './pages/africa/SomalilandDataCenter';
import MiddleEastHome from './pages/middle-east/MiddleEastHome';
import MiddleEastQualify from './pages/middle-east/MiddleEastQualify';
import GlobalCoverage from './pages/GlobalCoverage';
import PastPerformance from './pages/PastPerformance';
import Baghdad2004 from './pages/Baghdad2004';
import SpaceX from './pages/SpaceX';
import OilGas from './pages/OilGas';
import LambdaEnergy from './pages/LambdaEnergy';
import PokeTracker from './pages/PokeTracker';
import IndiaHome from './pages/IndiaHome';
import IPXVenezuela from './pages/IPXVenezuela';
import SpartanMock from './pages/SpartanMock';

// ─── Image CDN URLs ───────────────────────────────────────────────────────────
const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/hero-bg-cx4iqy7rVAWaHTRAWdhEMB.webp';
const NAV_ITEMS = [
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Build Infrastructure', href: '/services#build' },
      { label: 'Operate Systems', href: '/services#operate' },
      { label: 'Operational Intelligence', href: '/services#intelligence' },
      { label: 'Cybersecurity', href: '/services#cybersecurity' },
      { label: 'IoT & Connectivity', href: '/services#iot' },
      { label: 'Spartan SCADA & Smart Meters', href: '/iot-maintenance' },
      { label: 'VoIP & Unified Comms', href: '/services#voip' },
      { label: 'Starlink & Satellite Direct', href: '/services#starlink' },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    children: [
      { label: '01 — IPX Pacific', href: '/#ipx-01' },
      { label: '02 — Oil & Gas Services', href: '/#ipx-02' },
      { label: '03 — IPX Venezuela', href: '/#ipx-03' },
      { label: '04 — Data Center Services', href: '/#ipx-04' },
      { label: '05 — IPX Defense', href: '/#ipx-05' },
      { label: '06 — IPX Africa', href: '/#ipx-06a' },
      { label: '  6a — SpaceX Falcon 9', href: '/#ipx-06a' },
      { label: '  6b — Lagos State', href: '/#ipx-06b' },
      { label: '10 — IPX India', href: '/#ipx-10' },
    ],
  },
  {
    label: 'Green Technology',
    href: '/spartan-buildings',
    children: [
      { label: 'Residential & Remote', href: '/spartan-buildings#residential' },
      { label: 'Commercial & Industrial', href: '/spartan-buildings#commercial' },
      { label: 'Utility-Scale Plants', href: '/spartan-buildings#utility' },
      { label: 'Product Price Sheet', href: '/spartan-buildings#price-sheet' },
      { label: 'Request a Quote', href: '/spartan-contact' },
    ],
  },
  {
    label: 'About IPXCOM',
    href: '/about',
    children: [
      { label: 'Company Overview', href: '/about' },
      { label: 'Past Performance', href: '/past-performance' },
      { label: 'Global Coverage Map', href: '/global-coverage' },
    ],
  },
];

function DropdownMenu({ item }: { item: typeof NAV_ITEMS[0] }) {
  const [open, setOpen] = useState(false);
  // make sure to consider if you need authentication for certain routes
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link href={item.href}>
        <button className="flex items-center gap-1 text-gray-300 hover:text-[#00d9ff] transition-colors font-medium text-sm tracking-wide py-2">
          {item.label}
          {item.children && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
        </button>
      </Link>
      {item.children && open && (
        <div className="absolute top-full left-0 mt-0 w-72 bg-[#0d1f35] border border-[#00d9ff]/20 shadow-2xl shadow-black/60 z-50">
          <div className="py-1">
            {item.children.map((child) => {
              const isSub = child.label.startsWith('  ');
              return (
                <Link key={child.label + child.href} href={child.href}>
                  <span className={`block py-2 text-sm transition-colors cursor-pointer border-l-2 border-transparent hover:border-[#00d9ff] hover:bg-[#00d9ff]/5 ${
                    isSub
                      ? 'pl-8 pr-4 text-gray-400 hover:text-[#00d9ff]/80 text-xs'
                      : 'px-4 text-gray-300 hover:text-[#00d9ff]'
                  }`}>
                    {child.label.trim()}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#060e1a]/98 backdrop-blur-md border-b border-[#00d9ff]/15 shadow-lg shadow-black/40' : 'bg-[#060e1a]/80 backdrop-blur-sm border-b border-[#00d9ff]/10'}`}>
      {/* Top bar */}
      <div className="border-b border-[#00d9ff]/10 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex justify-between items-center">
          <div className="flex items-center gap-6 text-sm text-gray-200">
            <span className="flex items-center gap-1.5"><Globe className="w-3 h-3 text-[#00d9ff]" /> 100 Countries | 25+ Years | Zero Breaches</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-200">
            <a href="mailto:Sales@ipxcom.com" className="flex items-center gap-1.5 hover:text-[#00d9ff] transition-colors">
              <Mail className="w-3 h-3 text-[#00d9ff]" /> Sales@ipxcom.com
            </a>
            <a href="tel:+17132999928" className="flex items-center gap-1.5 hover:text-[#00d9ff] transition-colors">
              <Phone className="w-3 h-3 text-[#00d9ff]" /> +1 (713) 299-9928
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-['Orbitron'] font-bold text-white tracking-tight group-hover:text-[#00d9ff] transition-colors">IPXCOM</span>
                <span className="text-[10px] font-['Orbitron'] text-[#00d9ff]/80 tracking-[0.2em] uppercase">Operational Infrastructure</span>
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <DropdownMenu key={item.href} item={item} />
              ) : (
                <Link key={item.href} href={item.href}>
                  <span className="text-gray-300 hover:text-[#00d9ff] transition-colors font-medium text-sm tracking-wide cursor-pointer">{item.label}</span>
                </Link>
              )
            )}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/contact">
              <button className="bg-[#00d9ff] text-[#060e1a] px-5 py-2 text-sm font-bold tracking-wide hover:bg-white transition-colors">
                GET IN TOUCH
              </button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-[#00d9ff] p-2">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#00d9ff]/20 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.href}>
                <Link href={item.href}>
                  <span className="block px-2 py-2.5 text-gray-200 font-semibold text-sm hover:text-[#00d9ff] transition-colors cursor-pointer">{item.label}</span>
                </Link>
                {item.children && (
                  <div className="pl-4 space-y-1 border-l border-[#00d9ff]/20 ml-2 mb-2">
                    {item.children.map((child) => {
                      const isSub = child.label.startsWith('  ');
                      return (
                        <Link key={child.label + child.href} href={child.href}>
                          <span className={`block py-1.5 hover:text-[#00d9ff] transition-colors cursor-pointer ${
                            isSub ? 'pl-4 text-gray-500 text-xs' : 'text-gray-400 text-sm'
                          }`}>{child.label.trim()}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            <Link href="/contact">
              <button className="w-full mt-3 bg-[#00d9ff] text-[#060e1a] py-3 font-bold text-sm tracking-wide">GET IN TOUCH</button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-[#040b14] border-t border-[#00d9ff]/15">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex flex-col leading-none mb-5">
              <div className="text-2xl font-['Orbitron'] font-bold text-white tracking-tight">IPXCOM</div>
              <div className="text-[10px] font-['Orbitron'] text-[#00d9ff]/80 tracking-[0.2em] uppercase">Operational Infrastructure</div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              25 years of mission-critical infrastructure delivery across oil & gas, maritime, mining, government, and defense sectors in 100 countries. Zero breaches. Zero compromises.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 text-[#00d9ff] flex-shrink-0" />
                <a href="mailto:Sales@ipxcom.com" className="hover:text-[#00d9ff] transition-colors">Sales@ipxcom.com</a>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4 text-[#00d9ff] flex-shrink-0" />
                <a href="tel:+17132999928" className="hover:text-[#00d9ff] transition-colors">+1 (713) 299-9928</a>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Globe className="w-4 h-4 text-[#00d9ff] flex-shrink-0" />
                <span>www.ipxcom.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-b border-[#00d9ff]/20 pb-2">Services</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                { label: 'Build Infrastructure', href: '/services#build' },
                { label: 'Operate Systems', href: '/services#operate' },
                { label: 'Operational Intelligence', href: '/services#intelligence' },
                { label: 'Cybersecurity', href: '/services#cybersecurity' },
                { label: 'IoT & Connectivity', href: '/services#iot' },
                { label: 'Spartan SCADA & Smart Meters', href: '/iot-maintenance' },
                { label: 'VoIP & Unified Comms', href: '/services#voip' },
                { label: 'Starlink & Satellite Direct', href: '/services#starlink' },
              ].map(s => (
                <li key={s.href}><Link href={s.href}><span className="hover:text-[#00d9ff] transition-colors cursor-pointer">{s.label}</span></Link></li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-b border-[#00d9ff]/20 pb-2">Industries</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                { label: 'Oil & Gas Services', href: '/oil-gas' },
                { label: 'Field Rehab — Venezuela & Middle East', href: '/venezuela' },
                { label: 'Maritime & Ports', href: '/industries#maritime' },
                { label: 'Mining & Geoscience', href: '/industries#mining' },
                { label: 'Government & Defense', href: '/industries#government' },
                { label: 'Smart Infrastructure', href: '/industries#infrastructure' },
              ].map(s => (
                <li key={s.href}><Link href={s.href}><span className="hover:text-[#00d9ff] transition-colors cursor-pointer">{s.label}</span></Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-b border-[#00d9ff]/20 pb-2">Company</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                { label: 'About IPXCOM', href: '/about' },
                { label: 'Past Performance', href: '/past-performance' },
                { label: 'Global Delivery Model', href: '/about#delivery' },
                { label: 'Contact Us', href: '/contact' },
                { label: 'Green Technology (Spartan)', href: '/spartan-buildings' },
                { label: 'Request Green Energy Quote', href: '/spartan-contact' },
              ].map(s => (
                <li key={s.href}><Link href={s.href}><span className="hover:text-[#00d9ff] transition-colors cursor-pointer">{s.label}</span></Link></li>
              ))}
            </ul>

          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="border-t border-[#00d9ff]/10 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '25+', label: 'Years Operating' },
              { value: '0', label: 'Security Breaches' },
              { value: '100', label: 'Countries Served' },
              { value: '250+', label: 'Sites Delivered' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-2xl font-black text-[#00d9ff] font-mono">{stat.value}</div>
                <div className="text-xs text-gray-500 tracking-wider uppercase mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#00d9ff]/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-600">
          <span>© 2026 IPXCOM. All rights reserved. | BUILD → OPERATE → INTELLIGENCE</span>
          <div className="flex gap-6">
            <Link href="/privacy"><span className="hover:text-gray-400 cursor-pointer transition-colors">Privacy Policy</span></Link>
            <Link href="/terms"><span className="hover:text-gray-400 cursor-pointer transition-colors">Terms of Service</span></Link>
            <Link href="/security"><span className="hover:text-gray-400 cursor-pointer transition-colors">Security</span></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── ScrollToTop: fires on every route change ──────────────────────────────
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location]);
  return null;
}

export default function App() {
  const [location] = useLocation();
  const isAfricaRoute = location.startsWith('/africa');
  const isMiddleEastRoute = location.startsWith('/middle-east');

  // Middle East routes get their own standalone layout
  if (isMiddleEastRoute) {
    return (
      <Switch>
        <Route path="/middle-east" component={MiddleEastHome} />
        <Route path="/middle-east/qualify" component={MiddleEastQualify} />
        <Route component={NotFound} />
      </Switch>
    );
  }

  // Africa routes get their own standalone layout (no IPXCOM nav/footer)
  if (isAfricaRoute) {
    return (
      <Switch>
        <Route path="/africa" component={AfricaHome} />
        <Route path="/africa/qualify" component={AfricaQualify} />
          <Route path="/africa/case-studies" component={AfricaCaseStudies} />
          <Route path="/africa/case-studies/dyncorp" component={DynCorpCaseStudy} />
        <Route path="/africa/case-studies/boad" component={BOADCaseStudy} />
        <Route path="/africa/case-studies/trafigura" component={TrafiguraCaseStudy} />
        <Route path="/africa/somaliland-data-center" component={SomalilandDataCenter} />
        <Route component={NotFound} />
      </Switch>
    );
  }

  return (
    <div className="min-h-screen bg-[#060e1a]">
      <ScrollToTop />
      <Navigation />
      <main>
        <Switch>
          <Route path="/" component={NewHome} />
          <Route path="/services" component={Services} />
          <Route path="/industries" component={Industries} />
          <Route path="/engineering-library" component={EngineeringLibrary} />
          <Route path="/engineering-library/001" component={EngLib001} />
          <Route path="/engineering-library/008" component={EngineeringLibrary} />
          <Route path="/engineering-library/010" component={EngineeringLibrary} />
          <Route path="/engineering-library/011" component={EngineeringLibrary} />
          <Route path="/engineering-library/012" component={EngineeringLibrary} />
          <Route path="/engineering-library/013" component={EngineeringLibrary} />
          <Route path="/engineering-library/014" component={EngLib014} />
          <Route path="/engineering-library/015" component={EngLib015} />
          <Route path="/engineering-library/016" component={EngLib016} />
          <Route path="/engineering-library/017" component={EngLib017} />
          <Route path="/engineering-library/018" component={EngLib018} />
          <Route path="/about" component={Company} />
          <Route path="/contact" component={Contact} />
          {/* Legacy routes */}
          <Route path="/mining-services" component={Industries} />
          <Route path="/supply-chain" component={Services} />
          <Route path="/vessel-traffic" component={Industries} />
          <Route path="/past-performance" component={PastPerformance} />
          <Route path="/global-coverage" component={GlobalCoverage} />
          <Route path="/spartan-buildings" component={SpartanBuildings} />
          <Route path="/spartan-contact" component={SpartanContact} />
          <Route path="/iot-maintenance" component={IoTMaintenance} />
          <Route path="/venezuela" component={Venezuela} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route path="/security" component={SecurityPage} />
          <Route path="/stories/baghdad-2004" component={Baghdad2004} />
          <Route path="/stories/spacex-falcon9" component={SpaceX} />
          <Route path="/oil-gas" component={OilGas} />
          <Route path="/lambda-energy" component={LambdaEnergy} />
          <Route path="/poketracker" component={PokeTracker} />
          <Route path="/india" component={IndiaHome} />
          <Route path="/ipx-venezuela" component={IPXVenezuela} />
          <Route path="/spartan-mock" component={SpartanMock} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}
