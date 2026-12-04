export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#060e1a] pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="inline-block px-4 py-1.5 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
          <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">IPXCOM / SECURITY POSTURE</span>
        </div>
        <h1 className="text-4xl font-['Orbitron'] font-bold text-white mb-2">Security</h1>
        <p className="text-gray-500 text-sm mb-10 font-['Fira_Code']">Zero Breaches · 25+ Years · 100 Countries</p>

        {/* Zero Breach Record */}
        <div className="p-6 mb-10 border border-[#00d9ff]/30 bg-[#00d9ff]/05">
          <div className="flex items-center gap-4">
            <div className="text-5xl font-['Orbitron'] font-black text-[#00d9ff]">0</div>
            <div>
              <div className="text-white font-bold text-lg">Security Breaches</div>
              <div className="text-gray-400 text-sm">Across 25+ years of operations, 100 countries, and 250+ mission-critical deployments — IPXCOM has maintained a perfect zero-breach security record.</div>
            </div>
          </div>
        </div>

        <div className="space-y-10 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">Our Security Philosophy</h2>
            <p>Security is not a feature at IPXCOM — it is a foundational operating principle. Every infrastructure system we design, deploy, and operate is built with defense-in-depth principles from the ground up. Our clients include sovereign governments, multinational energy companies, and defense organizations that require the highest levels of operational security.</p>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">Physical Security</h2>
            <ul className="space-y-3 pl-4 border-l-2 border-[#00d9ff]/30">
              <li><strong className="text-white">Perimeter surveillance systems</strong> — IP camera networks, motion detection, and 24×7 recording at all managed sites</li>
              <li><strong className="text-white">Access control</strong> — Biometric and card-based access systems for critical infrastructure facilities</li>
              <li><strong className="text-white">Intrusion detection</strong> — Multi-layer alarm systems integrated with IPXCOM NOC for immediate response</li>
              <li><strong className="text-white">Hardened enclosures</strong> — IEC 60529 IP-rated equipment housings for all field deployments</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">Cybersecurity</h2>
            <ul className="space-y-3 pl-4 border-l-2 border-[#00d9ff]/30">
              <li><strong className="text-white">Network segmentation</strong> — OT/IT separation with air-gapped SCADA networks where required</li>
              <li><strong className="text-white">Encrypted communications</strong> — AES-256 encryption for all data in transit and at rest</li>
              <li><strong className="text-white">VPN and secure tunneling</strong> — All remote access via enterprise-grade VPN with multi-factor authentication</li>
              <li><strong className="text-white">Continuous monitoring</strong> — 24×7 SOC monitoring with anomaly detection and automated threat response</li>
              <li><strong className="text-white">Patch management</strong> — Structured vulnerability assessment and patching program across all managed systems</li>
              <li><strong className="text-white">Incident response</strong> — Documented IR procedures with defined RTO/RPO targets for all critical systems</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">Operational Security (OPSEC)</h2>
            <ul className="space-y-3 pl-4 border-l-2 border-[#00d9ff]/30">
              <li><strong className="text-white">Need-to-know access controls</strong> — Role-based access management across all client systems</li>
              <li><strong className="text-white">Personnel vetting</strong> — Background screening for all IPXCOM staff with access to sensitive client environments</li>
              <li><strong className="text-white">Confidentiality agreements</strong> — NDAs and confidentiality obligations for all staff, subcontractors, and partners</li>
              <li><strong className="text-white">Secure communications</strong> — Encrypted channels for all sensitive client communications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">Compliance &amp; Standards</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {['IEC 62443 (OT Security)', 'NIST Cybersecurity Framework', 'ISO 27001 Aligned', 'NERC CIP (Energy)', 'API 1164 (Pipeline)', 'DoD OPSEC Standards'].map(std => (
                <div key={std} className="p-3 bg-[#0a1628] border border-[#00d9ff]/15 text-sm text-gray-300 font-['Fira_Code']">{std}</div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">Reporting a Security Issue</h2>
            <p>If you discover a security vulnerability in IPXCOM systems or this website, please report it responsibly to our security team. We commit to acknowledging all reports within 24 hours and resolving confirmed vulnerabilities promptly.</p>
            <div className="mt-4 p-4 bg-[#0a1628] border border-[#00d9ff]/20 rounded font-['Fira_Code'] text-sm">
              <p className="text-white">Security Team</p>
              <p><a href="mailto:engineering@ipxcom.com" className="text-[#00d9ff]">engineering@ipxcom.com</a></p>
              <p className="text-gray-500 text-xs mt-2">Subject line: [SECURITY] Vulnerability Report</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
