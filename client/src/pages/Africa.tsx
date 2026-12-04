import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

/**
 * Design Philosophy: Tactical Minimalism with Geospatial Intelligence Aesthetics
 * - Dark command center aesthetic (deep slate backgrounds)
 * - Tactical color coding: Electric cyan for connectivity, amber for security alerts
 * - Layered transparency with frosted glass cards
 * - Orbitron typography matching website branding
 */

export default function Africa() {
  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[700px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/MUJBzdIkaLjoXtJw.png')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/85 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 text-white">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 mb-6 text-sm font-medium rounded-full bg-[#00d9ff]/10 text-[#00d9ff] border border-[#00d9ff]/20">
              East Africa Digital Hub
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Port of Berbera <span className="text-[#00d9ff]">Super NAP</span>
            </h1>
            <p className="text-2xl text-gray-300 mb-4">
              East Africa's Premier Telecommunications Gateway & Secure Digital Infrastructure
            </p>
            <p className="text-lg text-gray-400 mb-8">
              Strategic submarine fiber cable landing point connecting Africa, Middle East, Europe, and Asia with advanced security, content filtering, and government network protection.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-[#00d9ff] hover:bg-[#00b8dd] text-[#0a1628] font-semibold">
                  Request Project Information
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-[#00d9ff] text-[#00d9ff] hover:bg-[#00d9ff]/10">
                View Technical Specs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#0f1f35]">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-[#00d9ff] mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                99.982%
              </div>
              <div className="text-gray-400">Tier 3 Uptime</div>
              <div className="text-sm text-gray-500 mt-1">1.6 hours/year downtime</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#ffb627] mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                160+
              </div>
              <div className="text-gray-400">Tbps Capacity</div>
              <div className="text-sm text-gray-500 mt-1">Multi-cable redundancy</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#00ff87] mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                50%
              </div>
              <div className="text-gray-400">Energy Reduction</div>
              <div className="text-sm text-gray-500 mt-1">LEED certified green</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#00d9ff] mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                24/7
              </div>
              <div className="text-gray-400">Security Monitoring</div>
              <div className="text-sm text-gray-500 mt-1">Marine & cyber security</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gateway Network Services */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Gateway <span className="text-[#00d9ff]">Advanced Fiber Network</span>
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                Strategic landing point for multiple submarine fiber optic cables connecting Africa to global markets with carrier-neutral interconnection services.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">🌐</div>
                  <div>
                    <h3 className="text-xl font-bold text-[#00d9ff] mb-2">International Submarine Cables</h3>
                    <p className="text-gray-400">Multiple landing points from Europe, Middle East, and Asia with 160+ Tbps aggregate capacity</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-3xl">⚡</div>
                  <div>
                    <h3 className="text-xl font-bold text-[#ffb627] mb-2">DWDM & SDN Infrastructure</h3>
                    <p className="text-gray-400">Dense wavelength division multiplexing with software-defined networking for dynamic bandwidth allocation</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-3xl">🔗</div>
                  <div>
                    <h3 className="text-xl font-bold text-[#00ff87] mb-2">Regional Fiber Routes</h3>
                    <p className="text-gray-400">High-capacity connections to Hargeisa, Ethiopia, Djibouti, and Kenya with redundant paths</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-3xl">☁️</div>
                  <div>
                    <h3 className="text-xl font-bold text-[#00d9ff] mb-2">Cloud Peering & CDN</h3>
                    <p className="text-gray-400">Direct peering with major cloud providers and content delivery networks for low-latency access</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/KMdHtZMrAuSFBjZc.png"
                alt="Fiber Network Gateway"
                className="w-full rounded-lg shadow-2xl border border-[#00d9ff]/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Security & Intelligence */}
      <section className="py-20 bg-[#0f1f35]">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Advanced Security & <span className="text-[#ffb627]">Intelligence Capabilities</span>
            </h2>
            <p className="text-xl text-gray-300">
              Multi-layered security infrastructure protecting national interests with marine security, cyber defense, content filtering, and lawful intercept capabilities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Marine Security */}
            <div className="bg-[#0a1628] border border-[#00d9ff]/20 rounded-lg p-8 hover:border-[#00d9ff]/60 transition-all duration-300">
              <div className="text-4xl mb-4">🚢</div>
              <h3 className="text-2xl font-bold text-[#00d9ff] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                High-Tech Marine Security
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Advanced radar & thermal imaging</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>AI-powered vessel tracking (AIS)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Underwater sensor networks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Facial recognition & access control</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Coast guard integration</span>
                </li>
              </ul>
            </div>

            {/* Content Filtering */}
            <div className="bg-[#0a1628] border border-[#ffb627]/20 rounded-lg p-8 hover:border-[#ffb627]/60 transition-all duration-300">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-2xl font-bold text-[#ffb627] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Content Filtering & Cyber Security
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Deep packet inspection (DPI)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>URL & DNS filtering</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Malware & phishing protection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>IDS/IPS threat detection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>SIEM centralized monitoring</span>
                </li>
              </ul>
            </div>

            {/* Lawful Intercept */}
            <div className="bg-[#0a1628] border border-[#00ff87]/20 rounded-lg p-8 hover:border-[#00ff87]/60 transition-all duration-300">
              <div className="text-4xl mb-4">⚖️</div>
              <h3 className="text-2xl font-bold text-[#00ff87] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Lawful Intercept
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Standards-compliant surveillance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Secure agency interfaces</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Audit trail & accountability</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Real-time & historical data</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Metadata analysis & geolocation</span>
                </li>
              </ul>
            </div>

            {/* Threat Intelligence */}
            <div className="bg-[#0a1628] border border-[#00d9ff]/20 rounded-lg p-8 hover:border-[#00d9ff]/60 transition-all duration-300">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-[#00d9ff] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Tracking Bad Elements
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>ML-powered anomaly detection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Multi-source data correlation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Biometric identification systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Dark web monitoring</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Cryptocurrency transaction analysis</span>
                </li>
              </ul>
            </div>

            {/* Government Networks */}
            <div className="bg-[#0a1628] border border-[#ffb627]/20 rounded-lg p-8 hover:border-[#ffb627]/60 transition-all duration-300">
              <div className="text-4xl mb-4">🏛️</div>
              <h3 className="text-2xl font-bold text-[#ffb627] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Government Network Security
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Physically separated infrastructure</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Multi-level security architecture</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Zero-trust security model</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>24/7 SOC monitoring</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Disaster recovery & continuity</span>
                </li>
              </ul>
            </div>

            {/* International Cooperation */}
            <div className="bg-[#0a1628] border border-[#00ff87]/20 rounded-lg p-8 hover:border-[#00ff87]/60 transition-all duration-300">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold text-[#00ff87] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                International Cooperation
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>INTERPOL & AFRICOM links</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Real-time intelligence sharing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Joint operations centers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Counter-terrorism coordination</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Maritime security partnerships</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security Operations Center */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/buECLTpcjASgpmPl.png"
                alt="Marine Security Operations"
                className="w-full rounded-lg shadow-2xl border border-[#00d9ff]/20 mb-6"
              />
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/OQruwxOPvgWIiwAS.png"
                alt="Cyber Security Center"
                className="w-full rounded-lg shadow-2xl border border-[#ffb627]/20"
              />
            </div>
            
            <div>
              <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Integrated Security <span className="text-[#ffb627]">Operations Centers</span>
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                State-of-the-art command centers providing 24/7 monitoring of maritime traffic, cyber threats, and network security across the region.
              </p>
              
              <div className="space-y-6">
                <div className="bg-[#0f1f35] border border-[#00d9ff]/20 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-[#00d9ff] mb-3">Marine Security Operations Center</h3>
                  <p className="text-gray-400">
                    Real-time vessel tracking, threat assessment, and coordination with coast guard operations. Advanced radar, thermal imaging, and underwater sensor integration provide comprehensive maritime domain awareness.
                  </p>
                </div>
                
                <div className="bg-[#0f1f35] border border-[#ffb627]/20 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-[#ffb627] mb-3">Cyber Security Operations Center (SOC)</h3>
                  <p className="text-gray-400">
                    Continuous monitoring of government networks, threat intelligence analysis, and incident response. SIEM platforms aggregate security events from all systems for centralized visibility and rapid threat mitigation.
                  </p>
                </div>
                
                <div className="bg-[#0f1f35] border border-[#00ff87]/20 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-[#00ff87] mb-3">Intelligence Fusion Center</h3>
                  <p className="text-gray-400">
                    Coordinates information sharing between domestic security agencies and international partners. Correlates data from multiple sources to identify threats and support law enforcement operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Green Data Center */}
      <section className="py-20 bg-[#0f1f35]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                LEED Certified <span className="text-[#00ff87]">Green Data Center</span>
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                Tier 3 facility with 99.982% uptime powered by solar, wind, and battery storage. Modular construction reduces build time by 40% while achieving 50% energy reduction.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-[#0a1628] border border-[#00ff87]/20 rounded-lg p-4">
                  <div className="text-3xl mb-2">☀️</div>
                  <h4 className="font-bold text-[#00ff87] mb-1">Solar Power</h4>
                  <p className="text-sm text-gray-400">100+ KW generation capacity</p>
                </div>
                
                <div className="bg-[#0a1628] border border-[#00d9ff]/20 rounded-lg p-4">
                  <div className="text-3xl mb-2">🌀</div>
                  <h4 className="font-bold text-[#00d9ff] mb-1">Wind Energy</h4>
                  <p className="text-sm text-gray-400">Supplemental renewable power</p>
                </div>
                
                <div className="bg-[#0a1628] border border-[#ffb627]/20 rounded-lg p-4">
                  <div className="text-3xl mb-2">🔋</div>
                  <h4 className="font-bold text-[#ffb627] mb-1">Battery Storage</h4>
                  <p className="text-sm text-gray-400">Uninterruptible power supply</p>
                </div>
                
                <div className="bg-[#0a1628] border border-[#00ff87]/20 rounded-lg p-4">
                  <div className="text-3xl mb-2">🏗️</div>
                  <h4 className="font-bold text-[#00ff87] mb-1">Modular Build</h4>
                  <p className="text-sm text-gray-400">4-week SIP construction</p>
                </div>
              </div>
              
              <div className="bg-[#0a1628] border border-[#00d9ff]/20 rounded-lg p-6">
                <h4 className="font-bold text-[#00d9ff] mb-3">Technical Specifications</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>• ENERGY STAR 5.0-compliant hardware</li>
                  <li>• Innovative rack cooling with hot/cold aisle containment</li>
                  <li>• IoT Edge AI and blockchain services ready</li>
                  <li>• Scalable rack space (invest as you grow)</li>
                  <li>• Hybrid cloud infrastructure support</li>
                  <li>• Carrier-neutral colocation services</li>
                </ul>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/OUiwBvchnBsWMrPg.png"
                alt="Green Data Center"
                className="w-full rounded-lg shadow-2xl border border-[#00ff87]/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Green Campus Features */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Comprehensive <span className="text-[#00d9ff]">Green Campus</span>
            </h2>
            <p className="text-xl text-gray-300">
              Beyond telecommunications infrastructure, the Port of Berbera project includes sustainable development initiatives supporting economic growth and community advancement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#0f1f35] border border-[#00ff87]/20 rounded-lg p-6 hover:border-[#00ff87]/60 transition-all">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-[#00ff87] mb-3">Smart Agriculture</h3>
              <p className="text-gray-400">Hydroponics farming and solar-powered water desalination for sustainable food production and water supply.</p>
            </div>
            
            <div className="bg-[#0f1f35] border border-[#00d9ff]/20 rounded-lg p-6 hover:border-[#00d9ff]/60 transition-all">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-xl font-bold text-[#00d9ff] mb-3">Tele-Medicine</h3>
              <p className="text-gray-400">High-speed connectivity to Houston Medical Center enabling remote diagnostics and specialist consultations.</p>
            </div>
            
            <div className="bg-[#0f1f35] border border-[#ffb627]/20 rounded-lg p-6 hover:border-[#ffb627]/60 transition-all">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold text-[#ffb627] mb-3">Vocational Studies</h3>
              <p className="text-gray-400">E-learning partnerships with Penn State University providing technical education and skills development.</p>
            </div>
            
            <div className="bg-[#0f1f35] border border-[#00d9ff]/20 rounded-lg p-6 hover:border-[#00d9ff]/60 transition-all">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-bold text-[#00d9ff] mb-3">Business Incubation</h3>
              <p className="text-gray-400">Local content team building for construction, technology startups, and entrepreneurship development.</p>
            </div>
            
            <div className="bg-[#0f1f35] border border-[#00ff87]/20 rounded-lg p-6 hover:border-[#00ff87]/60 transition-all">
              <div className="text-4xl mb-4">🏘️</div>
              <h3 className="text-xl font-bold text-[#00ff87] mb-3">Green Housing</h3>
              <p className="text-gray-400">Energy-efficient condos and low-cost housing using sustainable building materials and renewable energy.</p>
            </div>
            
            <div className="bg-[#0f1f35] border border-[#ffb627]/20 rounded-lg p-6 hover:border-[#ffb627]/60 transition-all">
              <div className="text-4xl mb-4">🐟</div>
              <h3 className="text-xl font-bold text-[#ffb627] mb-3">Fish Farming</h3>
              <p className="text-gray-400">Advanced aquaculture operations leveraging coastal location for sustainable seafood production.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Credentials */}
      <section className="py-20 bg-[#0f1f35]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Proven Track Record in <span className="text-[#00d9ff]">Africa & Beyond</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12">
              IPX brings 25+ years of global infrastructure experience with 15+ years operating in Africa, delivering mission-critical projects for governments and enterprises.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-[#0a1628] border border-[#00d9ff]/20 rounded-lg p-6">
                <div className="text-4xl font-bold text-[#00d9ff] mb-2">25+</div>
                <div className="text-gray-400">Years in Business</div>
              </div>
              <div className="bg-[#0a1628] border border-[#ffb627]/20 rounded-lg p-6">
                <div className="text-4xl font-bold text-[#ffb627] mb-2">15+</div>
                <div className="text-gray-400">Years in Africa</div>
              </div>
              <div className="bg-[#0a1628] border border-[#00ff87]/20 rounded-lg p-6">
                <div className="text-4xl font-bold text-[#00ff87] mb-2">100+</div>
                <div className="text-gray-400">Projects Delivered</div>
              </div>
            </div>
            
            <div className="bg-[#0a1628] border border-[#00d9ff]/20 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-[#00d9ff] mb-4">Key Partnerships & Experience</h3>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div>
                  <h4 className="font-bold text-white mb-2">Government Projects</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li>• US Military operations in Baghdad (2004-2010)</li>
                    <li>• World Bank infrastructure projects</li>
                    <li>• African Development Bank partnerships</li>
                    <li>• EBRD development initiatives</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">Technical Expertise</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li>• Tier 3 data center design & build</li>
                    <li>• Submarine fiber cable landing stations</li>
                    <li>• Government network security architecture</li>
                    <li>• LEED certified green construction</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0a1628] via-[#0f1f35] to-[#0a1628]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Partner with Us on <span className="text-[#00d9ff]">East Africa's Digital Future</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              The Port of Berbera Super NAP represents a transformational opportunity for Somaliland and the broader East African region. Contact us to learn more about this strategic infrastructure project.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-[#00d9ff] hover:bg-[#00b8dd] text-[#0a1628] font-semibold px-8">
                  Request Detailed Project Information
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-[#00d9ff] text-[#00d9ff] hover:bg-[#00d9ff]/10 px-8">
                Download Technical Specifications
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
