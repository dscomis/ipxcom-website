/**
 * IPXCOM Vessel Traffic Management Systems Page
 * 
 * Design Philosophy: Tactical Minimalism with Maritime Command Center Aesthetic
 * Showcases modern VTS/IoT technology for port and coastal surveillance
 */

import { Link } from 'wouter';
import { ArrowRight, Radio, Radar, Satellite, Shield, Waves, Cloud, Eye, Zap, Globe2, Activity } from 'lucide-react';

export default function VesselTraffic() {
  return (
    <div className="min-h-screen bg-[#0a1628]">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0d1d35] to-[#0a1628]" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #00d9ff 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="container relative z-10 px-4 py-20">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#00d9ff]/10 border border-[#00d9ff]/30 px-4 py-2 mb-6">
              <Waves className="w-5 h-5 text-[#00d9ff]" />
              <span className="text-[#00d9ff] font-semibold">MARITIME OPERATIONS</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Vessel Traffic Management <span className="text-[#00d9ff]">& IoT Systems</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Real-time vessel tracking, collision avoidance, and port security through integrated AIS, radar, thermal imaging, and IoT sensor networks covering 150+ miles of coastal operations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#00d9ff] text-[#0a1628] px-8 py-4 text-lg font-bold hover:bg-[#00ff87] transition-colors">
                Request VTS Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#technology" className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 text-lg font-bold hover:bg-white hover:text-[#0a1628] transition-all">
                Explore Technology
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="relative py-16 bg-gradient-to-b from-[#0a1628] to-[#0d1d35]">
        <div className="container px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-bold text-[#00d9ff] mb-2">150+</div>
              <div className="text-gray-300">Miles Coastal Coverage</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#00d9ff] mb-2">24/7</div>
              <div className="text-gray-300">Operations Center</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#00d9ff] mb-2">1B+</div>
              <div className="text-gray-300">Position Records/Month</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#00d9ff] mb-2">365</div>
              <div className="text-gray-300">Days Historical Tracking</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Technologies */}
      <section id="technology" className="relative py-20 bg-[#0a1628]">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#00d9ff] mb-4">
              Integrated VTS Technology Stack
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Proven maritime surveillance combining AIS, radar, thermal imaging, IoT sensors, and cloud-based analytics for comprehensive port security and vessel management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* AIS Technology */}
            <div className="bg-gradient-to-br from-[#0d1d35] to-[#0a1628] border border-[#00d9ff]/30 p-8 hover:border-[#00d9ff] transition-all duration-300">
              <div className="w-16 h-16 bg-[#00d9ff]/10 flex items-center justify-center mb-6">
                <Radio className="w-8 h-8 text-[#00d9ff]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Automatic Identification System (AIS)</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Real-time vessel tracking with satellite and terrestrial AIS coverage. 20-30 km range per antenna, integrated with GPS and gyrocompass for collision avoidance.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Satellite-AIS (S-AIS) for remote coverage</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>20 terrestrial antenna installations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Safety message broadcast to vessels</span>
                </li>
              </ul>
            </div>

            {/* Radar Integration */}
            <div className="bg-gradient-to-br from-[#0d1d35] to-[#0a1628] border border-[#00d9ff]/30 p-8 hover:border-[#00d9ff] transition-all duration-300">
              <div className="w-16 h-16 bg-[#00d9ff]/10 flex items-center justify-center mb-6">
                <Radar className="w-8 h-8 text-[#00d9ff]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Radar Integration</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Primary collision avoidance through integrated radar systems. Supplements AIS data with real-time target detection and tracking across port approaches.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Existing radar system interfaces</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>High-volume data acquisition</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Multi-sensor fusion analytics</span>
                </li>
              </ul>
            </div>

            {/* IoT Sensor Network */}
            <div className="bg-gradient-to-br from-[#0d1d35] to-[#0a1628] border border-[#00d9ff]/30 p-8 hover:border-[#00d9ff] transition-all duration-300">
              <div className="w-16 h-16 bg-[#00d9ff]/10 flex items-center justify-center mb-6">
                <Activity className="w-8 h-8 text-[#00d9ff]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">LoRa IoT Network</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Low-power wide-area network (LPWAN) with LoRaWAN™ certified technology. 10+ year battery life, 15 km range, penetrates walls and underground.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>20 LoRa gateway installations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Ultra-low power consumption</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Smart port/city infrastructure</span>
                </li>
              </ul>
            </div>

            {/* Thermal Cameras */}
            <div className="bg-gradient-to-br from-[#0d1d35] to-[#0a1628] border border-[#00d9ff]/30 p-8 hover:border-[#00d9ff] transition-all duration-300">
              <div className="w-16 h-16 bg-[#00d9ff]/10 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-[#00d9ff]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Long-Range Thermal Cameras</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Pan/tilt multi-sensor security cameras with cooled thermal detectors. 14X optical zoom for perimeter intrusion detection in darkness, dust, and haze.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Long-range surveillance capability</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>24/7 operation in all conditions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Perimeter intrusion detection</span>
                </li>
              </ul>
            </div>

            {/* Cloud Platform */}
            <div className="bg-gradient-to-br from-[#0d1d35] to-[#0a1628] border border-[#00d9ff]/30 p-8 hover:border-[#00d9ff] transition-all duration-300">
              <div className="w-16 h-16 bg-[#00d9ff]/10 flex items-center justify-center mb-6">
                <Cloud className="w-8 h-8 text-[#00d9ff]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Cloud-Based SaaS Platform</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Established web-based system supporting 1 billion+ position records per month. Global vessel tracking with historical analysis and predictive analytics.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Hot backup disaster recovery</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>5 years historical data storage</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Animated playback & analysis</span>
                </li>
              </ul>
            </div>

            {/* VHF Communications */}
            <div className="bg-gradient-to-br from-[#0d1d35] to-[#0a1628] border border-[#00d9ff]/30 p-8 hover:border-[#00d9ff] transition-all duration-300">
              <div className="w-16 h-16 bg-[#00d9ff]/10 flex items-center justify-center mb-6">
                <Satellite className="w-8 h-8 text-[#00d9ff]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">VHF Radio & VSAT</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Remote marine communication with 20 VHF antennas and redundant VSAT/fiber connectivity. Direct wheelhouse communication and safety broadcasts.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>20 VHF antenna installations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Redundant VSAT + fiber links</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#ffb627] mt-1">▸</span>
                  <span>Software-based radio technology</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Control Center Features */}
      <section className="relative py-20 bg-gradient-to-b from-[#0d1d35] to-[#0a1628]">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#00d9ff] mb-4">
              24/7 Command & Control Centers
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Modern operations centers with video walls, ergonomic workstations, biometric security, and redundant power/network infrastructure for high-availability vessel management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
            {/* Physical Infrastructure */}
            <div className="bg-[#0a1628] border border-[#00d9ff]/30 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-8 h-8 text-[#00d9ff]" />
                <h3 className="text-2xl font-bold text-white">Physical Infrastructure</h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>24/7 controlled access with biometric security</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>Video display wall with multiple monitors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>6 ergonomic workstations per center</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>LED alert bars for collision warnings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>Acoustically optimized environment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>Climate controlled with monitoring</span>
                </li>
              </ul>
            </div>

            {/* Power & Network */}
            <div className="bg-[#0a1628] border border-[#00d9ff]/30 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-8 h-8 text-[#00d9ff]" />
                <h3 className="text-2xl font-bold text-white">Power & Network Redundancy</h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>UPS + backup generator power systems</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>Redundant fiber + VSAT internet</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>Firewall, encryption, VPN security</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>Cloud + off-site backup storage</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>99.9% uptime high-availability design</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00d9ff] mt-1">✓</span>
                  <span>Energy-efficient LCD technologies</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Software Capabilities */}
          <div className="bg-gradient-to-br from-[#0d1d35] to-[#0a1628] border border-[#00d9ff]/30 p-8 max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Globe2 className="w-8 h-8 text-[#00d9ff]" />
              <h3 className="text-2xl font-bold text-white">Advanced Software Capabilities</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-gray-300">
              <div>
                <h4 className="text-[#00d9ff] font-semibold mb-3">Real-Time Monitoring</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Event-based vessel logging</li>
                  <li>• Google Maps + satellite imagery</li>
                  <li>• Nautical chart overlays</li>
                  <li>• Point-and-click weather data</li>
                  <li>• User-defined geofencing</li>
                  <li>• Automatic email/text alerts</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[#00d9ff] font-semibold mb-3">Historical Analysis</h4>
                <ul className="space-y-2 text-sm">
                  <li>• 5 years position data storage</li>
                  <li>• 365-day vessel track history</li>
                  <li>• Animated playback capability</li>
                  <li>• Voyage change reports</li>
                  <li>• Arrival/departure logs</li>
                  <li>• Zone transit analysis</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[#00d9ff] font-semibold mb-3">Port Operations</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Congestion algorithms</li>
                  <li>• Port efficiency index</li>
                  <li>• Terminal utilization tracking</li>
                  <li>• Fleet management tools</li>
                  <li>• ETA/distance calculator</li>
                  <li>• Collaborative alert logging</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Performance */}
      <section className="relative py-20 bg-[#0a1628]">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Proven Maritime Infrastructure Delivery
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              IPXCOM has delivered comprehensive Vessel Traffic Management Systems for major ports including the Port of Berbera (Somaliland), supporting 150+ miles of coastal coverage with integrated AIS, radar, thermal imaging, and IoT sensor networks.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-[#0d1d35] border border-[#00d9ff]/30 p-6">
                <div className="text-3xl font-bold text-[#00d9ff] mb-2">20</div>
                <div className="text-gray-300">Antenna Installations</div>
              </div>
              <div className="bg-[#0d1d35] border border-[#00d9ff]/30 p-6">
                <div className="text-3xl font-bold text-[#00d9ff] mb-2">3</div>
                <div className="text-gray-300">Command Centers</div>
              </div>
              <div className="bg-[#0d1d35] border border-[#00d9ff]/30 p-6">
                <div className="text-3xl font-bold text-[#00d9ff] mb-2">15km</div>
                <div className="text-gray-300">Range Per Antenna</div>
              </div>
            </div>
            <Link href="/past-performance" className="inline-flex items-center gap-2 text-[#00d9ff] hover:text-[#00ff87] font-semibold text-lg">
              View Complete Past Performance
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#0d1d35] via-[#0a1628] to-[#0d1d35]">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #00d9ff 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>
        
        <div className="container relative z-10 px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Modernize Your Port Operations?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Contact IPXCOM to discuss your Vessel Traffic Management and maritime surveillance requirements.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[#00d9ff] text-[#0a1628] px-8 py-4 text-lg font-bold hover:bg-[#00ff87] transition-all">
              Schedule VTS Consultation
            </Link>
            <a href="#" className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 text-lg font-bold hover:bg-white hover:text-[#0a1628] transition-all">
              Download VTS Technical Brief
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
