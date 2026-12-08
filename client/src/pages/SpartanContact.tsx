import { useState } from 'react';
import { Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { ArrowLeft, Download, FileText, Zap, Sun, Battery, Building2, CheckCircle2 } from 'lucide-react';

const PRICE_SHEET_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/SpartanBuildings_GreenEnergy_PriceSheet_5deab0c8.pdf';
const ZIP_PACKAGE_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/SpartanBuildings_GreenTech_Package_75565a35.zip';

const PROJECT_TYPES = [
  { id: 'residential', label: 'Residential & Remote', icon: '🏠', desc: '5–20 kW · Off-grid homes, cabins, remote sites' },
  { id: 'hybrid', label: 'Hybrid Site (Telecom/Camp)', icon: '📡', desc: '20–100 kW · Telecom towers, field camps, clinics' },
  { id: 'industrial', label: 'Off-Grid Industrial', icon: '⛏️', desc: '100–500 kW · Mining, oilfield, remote industrial' },
  { id: 'commercial', label: 'Commercial & Industrial', icon: '🏭', desc: '250 kW–1 MW · Factories, campuses, warehouses' },
  { id: 'utility', label: 'Utility-Scale Power Plant', icon: '⚡', desc: '1 MW–25 MW+ · Large-scale solar power plants' },
];

const COUNTRIES = [
  'United States', 'Nigeria', 'Ghana', 'Kenya', 'South Africa', 'Tanzania', 'Uganda', 'Ethiopia',
  'Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Oman', 'Iraq', 'Libya',
  'Brazil', 'Colombia', 'Peru', 'Mexico', 'Trinidad & Tobago', 'Guyana',
  'Indonesia', 'Philippines', 'Papua New Guinea', 'Australia',
  'United Kingdom', 'Germany', 'France', 'Netherlands',
  'Other (specify in message)',
];

export default function SpartanContact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: '',
    capacityKw: '',
    country: '',
    timeline: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const submitLead = trpc.spartan.submitLead.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setErrorMsg('');
    },
    onError: (err) => {
      setErrorMsg(err.message || 'Submission failed. Please try again or email engineering@ipxcom.com directly.');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProjectType = (id: string) => {
    setFormData(prev => ({ ...prev, projectType: id }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Split name into first/last
    const nameParts = formData.name.trim().split(' ');
    const firstName = nameParts[0] ?? 'Unknown';
    const lastName = nameParts.slice(1).join(' ') || 'Unknown';

    // Map old projectType IDs to new enum values
    const projectTypeMap: Record<string, 'residential_remote' | 'commercial_industrial' | 'utility_scale' | 'quick_power_station' | 'scada_smart_meters' | 'other'> = {
      residential: 'residential_remote',
      hybrid: 'residential_remote',
      industrial: 'commercial_industrial',
      commercial: 'commercial_industrial',
      utility: 'utility_scale',
    };
    const projectType = projectTypeMap[formData.projectType] ?? 'other';

    // Map timeline values
    const timelineMap: Record<string, 'immediate' | '1_3_months' | '3_6_months' | '6_12_months' | 'over_12_months' | 'planning'> = {
      immediate: 'immediate',
      '1-3': '1_3_months',
      '3-6': '3_6_months',
      '6-12': '6_12_months',
      '12+': 'over_12_months',
      planning: 'planning',
    };
    const timeline = timelineMap[formData.timeline] ?? 'planning';

    submitLead.mutate({
      firstName,
      lastName,
      email: formData.email,
      phone: formData.phone || undefined,
      company: formData.company || undefined,
      projectType,
      capacityKw: formData.capacityKw || undefined,
      country: formData.country,
      timeline,
      projectDescription: formData.message || undefined,
    });
  };

  return (
    <div className="min-h-screen bg-[#060e1a] pt-24 pb-20">
      {/* Background grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#22c55e0a 1px, transparent 1px), linear-gradient(90deg, #22c55e0a 1px, transparent 1px)',
          backgroundSize: '55px 55px',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Back nav */}
        <Link href="/spartan-buildings">
          <button className="flex items-center gap-2 text-gray-400 hover:text-[#22c55e] transition-colors text-sm mb-10">
            <ArrowLeft className="w-4 h-4" />
            Back to Green Technology
          </button>
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="inline-block border border-[#22c55e]/30 bg-[#22c55e]/10 px-4 py-1.5 mb-5">
            <span className="text-[#22c55e] text-xs font-['Fira_Code'] tracking-widest uppercase">
              Spartan Buildings — A Wholly Owned Subsidiary of IPXCOM
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-['Orbitron'] font-black text-white mb-4 leading-tight">
            Request Your<br />
            <span className="text-[#22c55e]">Green Energy Package</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Tell us about your project — we'll prepare a preliminary design, budgetary pricing, and component BOM within 48 hours. No obligation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-[#0a1628] border border-[#22c55e]/30 p-12 text-center">
                <CheckCircle2 className="w-16 h-16 text-[#22c55e] mx-auto mb-6" />
                <h2 className="text-2xl font-['Orbitron'] font-bold text-white mb-4">Request Received</h2>
                <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-md mx-auto">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Our engineering team will review your project details and respond within 48 hours with a preliminary design and budgetary pricing.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={PRICE_SHEET_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#22c55e] text-[#060e1a] px-6 py-3 font-bold text-sm tracking-wide hover:bg-[#16a34a] transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    Download Price Sheet
                  </a>
                  <a
                    href={ZIP_PACKAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-[#00d9ff]/40 text-[#00d9ff] px-6 py-3 font-bold text-sm tracking-wide hover:bg-[#00d9ff]/10 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download Full Package ZIP
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact info */}
                <div className="bg-[#0a1628] border border-[#ffffff]/5 p-6">
                  <h3 className="text-white font-['Orbitron'] font-bold text-sm tracking-wider uppercase mb-5 pb-3 border-b border-[#ffffff]/5">
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-400 font-['Fira_Code'] tracking-wider uppercase mb-2">Full Name *</label>
                      <input
                        type="text" name="name" value={formData.name} onChange={handleChange} required
                        className="w-full bg-[#060e1a] border border-[#ffffff]/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#22c55e]/60 transition-colors"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 font-['Fira_Code'] tracking-wider uppercase mb-2">Company / Organization *</label>
                      <input
                        type="text" name="company" value={formData.company} onChange={handleChange} required
                        className="w-full bg-[#060e1a] border border-[#ffffff]/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#22c55e]/60 transition-colors"
                        placeholder="Acme Energy Ltd."
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 font-['Fira_Code'] tracking-wider uppercase mb-2">Email Address *</label>
                      <input
                        type="email" name="email" value={formData.email} onChange={handleChange} required
                        className="w-full bg-[#060e1a] border border-[#ffffff]/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#22c55e]/60 transition-colors"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 font-['Fira_Code'] tracking-wider uppercase mb-2">Phone Number</label>
                      <input
                        type="tel" name="phone" value={formData.phone} onChange={handleChange}
                        className="w-full bg-[#060e1a] border border-[#ffffff]/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#22c55e]/60 transition-colors"
                        placeholder="+1 (713) 555-0100"
                      />
                    </div>
                  </div>
                </div>

                {/* Project type */}
                <div className="bg-[#0a1628] border border-[#ffffff]/5 p-6">
                  <h3 className="text-white font-['Orbitron'] font-bold text-sm tracking-wider uppercase mb-5 pb-3 border-b border-[#ffffff]/5">
                    Project Type *
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PROJECT_TYPES.map(pt => (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => handleProjectType(pt.id)}
                        className={`text-left p-4 border transition-all ${
                          formData.projectType === pt.id
                            ? 'border-[#22c55e] bg-[#22c55e]/10'
                            : 'border-[#ffffff]/8 bg-[#060e1a] hover:border-[#22c55e]/40'
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-xl">{pt.icon}</span>
                          <span className={`font-semibold text-sm ${formData.projectType === pt.id ? 'text-[#22c55e]' : 'text-white'}`}>
                            {pt.label}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 ml-9">{pt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project details */}
                <div className="bg-[#0a1628] border border-[#ffffff]/5 p-6">
                  <h3 className="text-white font-['Orbitron'] font-bold text-sm tracking-wider uppercase mb-5 pb-3 border-b border-[#ffffff]/5">
                    Project Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-xs text-gray-400 font-['Fira_Code'] tracking-wider uppercase mb-2">Target Capacity (kW / MW) *</label>
                      <input
                        type="text" name="capacityKw" value={formData.capacityKw} onChange={handleChange} required
                        className="w-full bg-[#060e1a] border border-[#ffffff]/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#22c55e]/60 transition-colors"
                        placeholder="e.g. 50 kW or 2 MW"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 font-['Fira_Code'] tracking-wider uppercase mb-2">Country / Region *</label>
                      <select
                        name="country" value={formData.country} onChange={handleChange} required
                        className="w-full bg-[#060e1a] border border-[#ffffff]/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#22c55e]/60 transition-colors"
                      >
                        <option value="">Select country...</option>
                        {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 font-['Fira_Code'] tracking-wider uppercase mb-2">Project Timeline</label>
                      <select
                        name="timeline" value={formData.timeline} onChange={handleChange}
                        className="w-full bg-[#060e1a] border border-[#ffffff]/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#22c55e]/60 transition-colors"
                      >
                        <option value="">Select timeline...</option>
                        <option value="immediate">Immediate (0–3 months)</option>
                        <option value="short">Short-term (3–6 months)</option>
                        <option value="medium">Medium-term (6–12 months)</option>
                        <option value="planning">Planning phase (12+ months)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 font-['Fira_Code'] tracking-wider uppercase mb-2">Project Description & Requirements</label>
                    <textarea
                      name="message" value={formData.message} onChange={handleChange} rows={5}
                      className="w-full bg-[#060e1a] border border-[#ffffff]/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#22c55e]/60 transition-colors resize-none"
                      placeholder="Describe your site, load requirements, grid connection status, existing infrastructure, and any specific technical requirements..."
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-4 border border-red-500/40 bg-red-500/10 text-red-400 text-sm font-['Fira_Code']">
                    ⚠ {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitLead.isPending || !formData.projectType}
                  className="w-full bg-[#22c55e] text-[#060e1a] py-4 font-['Orbitron'] font-bold text-sm tracking-widest uppercase hover:bg-[#16a34a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitLead.isPending ? 'Submitting...' : 'Submit Green Energy Request'}
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Downloads */}
            <div className="bg-[#0a1628] border border-[#22c55e]/20 p-6">
              <h3 className="text-[#22c55e] font-['Orbitron'] font-bold text-sm tracking-wider uppercase mb-5 pb-3 border-b border-[#22c55e]/20">
                Downloads
              </h3>
              <div className="space-y-3">
                <a
                  href={PRICE_SHEET_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#060e1a] border border-[#ffffff]/8 p-4 hover:border-[#22c55e]/40 transition-colors group"
                >
                  <FileText className="w-5 h-5 text-[#22c55e] flex-shrink-0" />
                  <div>
                    <div className="text-white text-sm font-semibold group-hover:text-[#22c55e] transition-colors">Product Price Sheet</div>
                    <div className="text-gray-500 text-xs">Spartan components · 25% margin applied · PDF</div>
                  </div>
                </a>
                <a
                  href={ZIP_PACKAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#060e1a] border border-[#ffffff]/8 p-4 hover:border-[#00d9ff]/40 transition-colors group"
                >
                  <Download className="w-5 h-5 text-[#00d9ff] flex-shrink-0" />
                  <div>
                    <div className="text-white text-sm font-semibold group-hover:text-[#00d9ff] transition-colors">Full Package ZIP</div>
                    <div className="text-gray-500 text-xs">Price sheet + presentation · ZIP archive</div>
                  </div>
                </a>
              </div>
            </div>

            {/* What we'll send */}
            <div className="bg-[#0a1628] border border-[#ffffff]/5 p-6">
              <h3 className="text-white font-['Orbitron'] font-bold text-sm tracking-wider uppercase mb-5 pb-3 border-b border-[#ffffff]/5">
                What You'll Receive
              </h3>
              <ul className="space-y-3">
                {[
                  { icon: Sun, text: 'Preliminary solar system design', color: '#ffb627' },
                  { icon: Battery, text: 'Storage sizing recommendation', color: '#22c55e' },
                  { icon: Zap, text: 'Budgetary pricing & BOM', color: '#00d9ff' },
                  { icon: Building2, text: 'Hybrid architecture options', color: '#a78bfa' },
                  { icon: FileText, text: 'Logistics & lead time estimate', color: '#fb923c' },
                ].map(({ icon: Icon, text, color }) => (
                  <li key={text} className="flex items-center gap-3">
                    <Icon className="w-4 h-4 flex-shrink-0" style={{ color }} />
                    <span className="text-gray-400 text-sm">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact direct */}
            <div className="bg-[#0a1628] border border-[#ffffff]/5 p-6">
              <h3 className="text-white font-['Orbitron'] font-bold text-sm tracking-wider uppercase mb-4 pb-3 border-b border-[#ffffff]/5">
                Direct Contact
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-xs text-gray-500 font-['Fira_Code'] tracking-wider uppercase mb-1">Email</div>
                  <a href="mailto:engineering@ipxcom.com" className="text-[#00d9ff] hover:text-white transition-colors">
                    engineering@ipxcom.com
                  </a>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-['Fira_Code'] tracking-wider uppercase mb-1">Phone</div>
                  <a href="tel:+17132999928" className="text-[#00d9ff] hover:text-white transition-colors">
                    +1 (713) 299-9928
                  </a>
                </div>
                <div className="pt-2 border-t border-[#ffffff]/5">
                  <div className="text-xs text-gray-600 leading-relaxed">
                    Spartan Buildings is a wholly owned subsidiary of IPXCOM. All inquiries are handled by the IPXCOM engineering team in Houston, TX.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
