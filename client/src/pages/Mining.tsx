import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Mining() {
  return (
    <div className="min-h-screen bg-[#0a1628]">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/xKItKIsPUMHXrcMd.png')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/80 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 text-white">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Dependable Connectivity <span className="text-[#00d9ff]">Wherever You Dig</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Mining operations demand resilient infrastructure that performs in the most challenging environments. 
              IPXCOM delivers connectivity solutions engineered for remote sites, extreme conditions, and mission-critical operations.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-[#00d9ff] hover:bg-[#00b8dd] text-[#0a1628] font-semibold">
                Schedule Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mining Phases Section */}
      <section className="py-20 bg-[#0f1f35]">
        <div className="container">
          <h2 className="text-4xl font-bold text-center text-white mb-16" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Connectivity Across <span className="text-[#ffb627]">Every Mining Phase</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Exploration Phase */}
            <div className="bg-[#0a1628] border border-[#00d9ff]/20 rounded-lg overflow-hidden hover:border-[#00d9ff]/60 transition-all duration-300">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/tDKIgeDudrrvAjgx.png"
                  alt="Exploration Phase"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#00d9ff] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Exploration
                </h3>
                <p className="text-gray-300 mb-4">
                  Rapid deployment of portable connectivity solutions for remote survey teams. 
                  Satellite backhaul and mobile infrastructure enable real-time data transmission from exploration sites.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start">
                    <span className="text-[#00ff87] mr-2">✓</span>
                    <span>Portable VSAT terminals</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ff87] mr-2">✓</span>
                    <span>Mobile mesh networks</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ff87] mr-2">✓</span>
                    <span>Rapid deployment kits</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Production Phase */}
            <div className="bg-[#0a1628] border border-[#ffb627]/20 rounded-lg overflow-hidden hover:border-[#ffb627]/60 transition-all duration-300">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663048247780/hJxHFHnVWtlpBHrb.png"
                  alt="Production Phase"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#ffb627] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Production
                </h3>
                <p className="text-gray-300 mb-4">
                  Permanent fiber infrastructure supporting operational technology, safety systems, and enterprise IT. 
                  Converged networks handle autonomous equipment, real-time monitoring, and workforce connectivity.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start">
                    <span className="text-[#00ff87] mr-2">✓</span>
                    <span>Fiber optic backbone</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ff87] mr-2">✓</span>
                    <span>Industrial Ethernet</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ff87] mr-2">✓</span>
                    <span>Redundant architecture</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Reclamation Phase */}
            <div className="bg-[#0a1628] border border-[#00ff87]/20 rounded-lg overflow-hidden hover:border-[#00ff87]/60 transition-all duration-300">
              <div className="h-64 bg-gradient-to-br from-[#0a1628] to-[#0f1f35] flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">🌱</div>
                  <h3 className="text-2xl font-bold text-[#00ff87]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    Reclamation
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#00ff87] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Reclamation
                </h3>
                <p className="text-gray-300 mb-4">
                  Environmental monitoring networks track remediation progress and regulatory compliance. 
                  Low-power IoT sensors and long-range wireless links provide persistent oversight.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start">
                    <span className="text-[#00ff87] mr-2">✓</span>
                    <span>IoT sensor networks</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ff87] mr-2">✓</span>
                    <span>LoRaWAN infrastructure</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ff87] mr-2">✓</span>
                    <span>Solar-powered nodes</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connected Mine Architecture */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Connected Mine <span className="text-[#00d9ff]">Architecture</span>
            </h2>
            <p className="text-xl text-gray-300">
              Modern mining operations require converged infrastructure that simultaneously supports operational technology, 
              information technology, safety systems, and workforce connectivity—all with different performance and security requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#0f1f35] border border-[#00d9ff]/20 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-[#00d9ff] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Operational Technology (OT)
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Autonomous haul truck coordination</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Drilling and blasting control systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Conveyor and processing automation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Real-time equipment telemetry</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#0f1f35] border border-[#ffb627]/20 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-[#ffb627] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Safety & Compliance
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Personnel tracking and proximity detection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Environmental monitoring (gas, dust, vibration)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Emergency communication systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Video surveillance and incident recording</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#0f1f35] border border-[#00ff87]/20 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-[#00ff87] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Enterprise IT
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>ERP and supply chain management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Workforce productivity applications</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Remote desktop and collaboration tools</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Cloud service connectivity</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#0f1f35] border border-[#00d9ff]/20 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-[#00d9ff] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Workforce Connectivity
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Wi-Fi in offices, camps, and common areas</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Mobile device management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Voice and video communication</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Recreational internet access</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Network and SCADA Integration */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Network and SCADA <span className="text-[#00d9ff]">for Mining Operations</span>
            </h2>
            <p className="text-xl text-gray-300">
              Comprehensive integration of field systems delivering real-time operational intelligence, 
              safety monitoring, and environmental compliance across your mining operation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Worker Safety */}
            <div className="bg-[#0f1f35] border border-[#00d9ff]/20 rounded-lg p-8 hover:border-[#00d9ff]/60 transition-all duration-300">
              <div className="text-4xl mb-4">👷</div>
              <h3 className="text-2xl font-bold text-[#00d9ff] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Worker Safety
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Wearable location tracking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Gas exposure monitoring</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Collision avoidance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Fatigue detection</span>
                </li>
              </ul>
            </div>

            {/* Equipment Monitoring */}
            <div className="bg-[#0f1f35] border border-[#ffb627]/20 rounded-lg p-8 hover:border-[#ffb627]/60 transition-all duration-300">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-2xl font-bold text-[#ffb627] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Equipment Monitoring
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Vibration & thermal analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Oil debris sensors</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Motor current signature</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Conveyor condition monitoring</span>
                </li>
              </ul>
            </div>

            {/* Geotechnical Stability */}
            <div className="bg-[#0f1f35] border border-[#00ff87]/20 rounded-lg p-8 hover:border-[#00ff87]/60 transition-all duration-300">
              <div className="text-4xl mb-4">🏔️</div>
              <h3 className="text-2xl font-bold text-[#00ff87] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Geotechnical Stability
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Slope movement detection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Microseismic monitoring</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Tailings pressure sensors</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Fiber optic strain sensing</span>
                </li>
              </ul>
            </div>

            {/* Environmental Compliance */}
            <div className="bg-[#0f1f35] border border-[#00d9ff]/20 rounded-lg p-8 hover:border-[#00d9ff]/60 transition-all duration-300">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-2xl font-bold text-[#00d9ff] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Environmental Compliance
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Dust emissions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Water quality</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Weather monitoring</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Methane emissions</span>
                </li>
              </ul>
            </div>

            {/* Ore Intelligence */}
            <div className="bg-[#0f1f35] border border-[#ffb627]/20 rounded-lg p-8 hover:border-[#ffb627]/60 transition-all duration-300">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-2xl font-bold text-[#ffb627] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Ore Intelligence
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Conveyor elemental analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Drill hardness telemetry</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Slurry density & particle size</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Grade control automation</span>
                </li>
              </ul>
            </div>

            {/* Integrated Systems */}
            <div className="bg-[#0f1f35] border border-[#00ff87]/20 rounded-lg p-8 hover:border-[#00ff87]/60 transition-all duration-300">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="text-2xl font-bold text-[#00ff87] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Integrated Platform
              </h3>
              <p className="text-gray-300 mb-4">
                All field systems converge into a unified operations platform providing:
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Real-time dashboards</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Predictive analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Automated alerts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#00ff87] mr-2 mt-1">→</span>
                  <span>Historical reporting</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0a1628] via-[#0f1f35] to-[#0a1628]">
        <div className="container text-center">
          <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Ready to Build <span className="text-[#00d9ff]">Connected Mine Infrastructure?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our mining infrastructure specialists to discuss your connectivity requirements.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-[#00d9ff] hover:bg-[#00b8dd] text-[#0a1628] font-semibold text-lg px-8">
              Schedule Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
