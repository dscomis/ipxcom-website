export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#060e1a] pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="inline-block px-4 py-1.5 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
          <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">LEGAL / PRIVACY POLICY</span>
        </div>
        <h1 className="text-4xl font-['Orbitron'] font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-10 font-['Fira_Code']">Effective Date: January 1, 2026 · Last Updated: March 2026</p>

        <div className="space-y-10 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">1. Introduction</h2>
            <p>IPXCOM LLC ("IPXCOM," "we," "our," or "us") is committed to protecting the privacy of individuals who interact with our website, services, and communications. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit <strong className="text-white">www.ipxcom.com</strong> or engage with our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">2. Information We Collect</h2>
            <p className="mb-3">We may collect the following categories of information:</p>
            <ul className="space-y-2 pl-4 border-l-2 border-[#00d9ff]/30">
              <li><strong className="text-white">Contact Information:</strong> Name, email address, phone number, company name, and job title provided through contact forms or direct communications.</li>
              <li><strong className="text-white">Project Information:</strong> Technical requirements, site details, and project specifications submitted through inquiry forms.</li>
              <li><strong className="text-white">Usage Data:</strong> IP address, browser type, pages visited, time spent on pages, and referring URLs collected automatically through standard web analytics.</li>
              <li><strong className="text-white">Communications:</strong> Records of correspondence, meeting notes, and proposal exchanges.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">3. How We Use Your Information</h2>
            <ul className="space-y-2 pl-4 border-l-2 border-[#00d9ff]/30">
              <li>To respond to inquiries and provide project proposals</li>
              <li>To deliver contracted services and manage client relationships</li>
              <li>To send relevant technical updates, engineering bulletins, and service announcements</li>
              <li>To improve our website and service offerings</li>
              <li>To comply with applicable laws and regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">4. Information Sharing</h2>
            <p>IPXCOM does not sell, trade, or rent your personal information to third parties. We may share information with:</p>
            <ul className="space-y-2 pl-4 border-l-2 border-[#00d9ff]/30 mt-3">
              <li>Trusted subcontractors and partners involved in delivering contracted services, under confidentiality obligations</li>
              <li>Legal authorities when required by law, court order, or governmental regulation</li>
              <li>Professional advisors (legal, accounting) under strict confidentiality</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">5. Data Security</h2>
            <p>IPXCOM maintains a zero-breach security record across 25+ years of operations. We implement industry-standard technical and organizational measures to protect your information, including encrypted communications, access controls, and regular security assessments. However, no transmission over the internet is 100% secure.</p>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">6. Data Retention</h2>
            <p>We retain personal information for as long as necessary to fulfill the purposes described in this policy, comply with legal obligations, resolve disputes, and enforce agreements. Project-related records are typically retained for 7 years in accordance with standard engineering and contracting practices.</p>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">7. Your Rights</h2>
            <p>Depending on your jurisdiction, you may have the right to access, correct, delete, or restrict the processing of your personal information. To exercise these rights, contact us at <a href="mailto:engineering@ipxcom.com" className="text-[#00d9ff] hover:underline">engineering@ipxcom.com</a>.</p>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">8. Cookies</h2>
            <p>Our website uses standard analytics cookies to understand visitor behavior and improve user experience. You may disable cookies through your browser settings; however, some features may not function properly.</p>
          </section>

          <section>
            <h2 className="text-xl font-['Orbitron'] font-bold text-[#00d9ff] mb-3">9. Contact</h2>
            <p>For privacy-related inquiries, contact IPXCOM at:</p>
            <div className="mt-3 p-4 bg-[#0a1628] border border-[#00d9ff]/20 rounded font-['Fira_Code'] text-sm">
              <p className="text-white">IPXCOM LLC</p>
              <p>Houston, Texas, USA</p>
              <p><a href="mailto:engineering@ipxcom.com" className="text-[#00d9ff]">engineering@ipxcom.com</a></p>
              <p><a href="tel:+17132999928" className="text-[#00d9ff]">+1 (713) 299-9928</a></p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
