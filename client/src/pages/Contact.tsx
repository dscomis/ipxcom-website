import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { toast } from "sonner";

/**
 * Design Philosophy: Tactical Minimalism with Geospatial Intelligence Aesthetics
 * - Dark command center aesthetic (deep slate backgrounds)
 * - Tactical color coding: Electric cyan for active, amber for alerts
 * - Layered transparency with frosted glass cards
 * - Orbitron typography matching website branding
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    jobTitle: "",
    company: "",
    email: "",
    country: "",
    hearAbout: "",
    requirements: "",
    agreeToMarketing: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.jobTitle || 
        !formData.company || !formData.email || !formData.country) {
      toast.error("Please fill in all required fields");
      return;
    }

    // In production, this would send to a backend API
    console.log("Form submitted:", formData);
    toast.success("Thank you! We'll contact you within 24 hours.");
    
    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      jobTitle: "",
      company: "",
      email: "",
      country: "",
      hearAbout: "",
      requirements: "",
      agreeToMarketing: false,
    });
  };

  return (
    <div className="min-h-screen bg-[#0f1419] text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/50 to-[#0f1419]" />
        <div className="container relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 mb-6 text-sm font-medium rounded-full bg-[#00d9ff]/10 text-[#00d9ff] border border-[#00d9ff]/20">
            Get Started
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Transform Your Infrastructure with IPXCOM
          </h1>
          <p className="text-xl text-gray-300 mb-4">
            No-cost consultation to understand your site-specific needs and advise on your infrastructure deployment
          </p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            IPXCOM's Infrastructure Planning Consultation is a free, no commitment engagement with our technical experts to understand your existing network infrastructure and challenges and provide consultative advice on how a comprehensive deployment will integrate with your existing investments to provide connectivity that is beyond traditional methods.
          </p>
        </div>
      </section>

      {/* Key Services Section */}
      <section className="py-16 px-4 bg-[#0a1628]/30">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Our Consultation Process
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Discovery & Requirements",
                description: "Tailored audit of your unique business needs and environment in the context of comprehensive infrastructure deployment including VSAT, Fiber, LEO/MEO/GEO satellites, and Edge Networks.",
                icon: "🔍"
              },
              {
                title: "Preliminary Design",
                description: "Guided design process considering terrain, construction materials, signal interference, device density, environmental conditions, and operational requirements.",
                icon: "📐"
              },
              {
                title: "Infrastructure Recommendation",
                description: "Expert recommendations on infrastructure types and quantities required for your unique needs, ensuring extensive coverage and optimal performance across all environments.",
                icon: "🛰️"
              },
              {
                title: "Design & Cost Overview",
                description: "Comprehensive design documentation accompanied by ROM (Rough Order of Magnitude) cost estimates for complete transparency.",
                icon: "💰"
              },
              {
                title: "Roadmap Creation",
                description: "Detailed guidance on next steps for deploying your infrastructure, including timelines, milestones, and integration strategies.",
                icon: "🗺️"
              },
              {
                title: "Ongoing Support",
                description: "24/7 managed services with 100+ field engineers ready to support your operations from design through deployment and beyond.",
                icon: "🛠️"
              }
            ].map((service, index) => (
              <div
                key={index}
                className="p-6 rounded-lg bg-[#1a2332]/50 border border-[#00d9ff]/10 hover:border-[#00d9ff]/30 transition-all"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-[#00d9ff]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 px-4">
        <div className="container max-w-3xl mx-auto">
          <div className="bg-[#1a2332]/50 border border-[#00d9ff]/20 rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8 text-center" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Request Your Free Consultation
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName" className="text-gray-300">
                    First Name <span className="text-[#ffb627]">*</span>
                  </Label>
                  <Input
                    id="firstName"
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="mt-2 bg-[#0a1628] border-[#00d9ff]/20 text-white focus:border-[#00d9ff]"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-gray-300">
                    Last Name <span className="text-[#ffb627]">*</span>
                  </Label>
                  <Input
                    id="lastName"
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="mt-2 bg-[#0a1628] border-[#00d9ff]/20 text-white focus:border-[#00d9ff]"
                  />
                </div>
              </div>

              {/* Job Title and Company */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="jobTitle" className="text-gray-300">
                    Job Title <span className="text-[#ffb627]">*</span>
                  </Label>
                  <Input
                    id="jobTitle"
                    type="text"
                    required
                    value={formData.jobTitle}
                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                    className="mt-2 bg-[#0a1628] border-[#00d9ff]/20 text-white focus:border-[#00d9ff]"
                  />
                </div>
                <div>
                  <Label htmlFor="company" className="text-gray-300">
                    Company <span className="text-[#ffb627]">*</span>
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="mt-2 bg-[#0a1628] border-[#00d9ff]/20 text-white focus:border-[#00d9ff]"
                  />
                </div>
              </div>

              {/* Email and Country */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="email" className="text-gray-300">
                    Email Address <span className="text-[#ffb627]">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-2 bg-[#0a1628] border-[#00d9ff]/20 text-white focus:border-[#00d9ff]"
                  />
                </div>
                <div>
                  <Label htmlFor="country" className="text-gray-300">
                    Country <span className="text-[#ffb627]">*</span>
                  </Label>
                  <Select
                    required
                    value={formData.country}
                    onValueChange={(value) => setFormData({ ...formData, country: value })}
                  >
                    <SelectTrigger className="mt-2 bg-[#0a1628] border-[#00d9ff]/20 text-white">
                      <SelectValue placeholder="Please Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="au">Australia</SelectItem>
                      <SelectItem value="in">India</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* How did you hear about us */}
              <div>
                <Label htmlFor="hearAbout" className="text-gray-300">
                  How did you hear about us?
                </Label>
                <Textarea
                  id="hearAbout"
                  value={formData.hearAbout}
                  onChange={(e) => setFormData({ ...formData, hearAbout: e.target.value })}
                  className="mt-2 bg-[#0a1628] border-[#00d9ff]/20 text-white focus:border-[#00d9ff] min-h-[80px]"
                  placeholder="Search engine, referral, conference, etc."
                />
              </div>

              {/* Requirements */}
              <div>
                <Label htmlFor="requirements" className="text-gray-300">
                  Your Requirements?
                </Label>
                <Textarea
                  id="requirements"
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="mt-2 bg-[#0a1628] border-[#00d9ff]/20 text-white focus:border-[#00d9ff] min-h-[120px]"
                  placeholder="Please describe your infrastructure needs, challenges, and objectives..."
                />
              </div>

              {/* Privacy Checkbox */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="marketing"
                  checked={formData.agreeToMarketing}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, agreeToMarketing: checked as boolean })
                  }
                  className="mt-1 border-[#00d9ff]/20"
                />
                <Label htmlFor="marketing" className="text-sm text-gray-400 leading-relaxed cursor-pointer">
                  By submitting my email, I agree to receive marketing emails from IPXCOM and agree that IPXCOM will process my information in accordance with the IPXCOM privacy policy. An unsubscribe link is available in IPXCOM's marketing emails.
                </Label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-[#00d9ff] hover:bg-[#00b8d4] text-[#0a1628] font-bold py-6 text-lg"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                Request Consultation
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Details Section */}
      <section className="py-12 px-4 bg-[#060e1a] border-t border-[#00d9ff]/10">
        <div className="container max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-4">HEADQUARTERS</div>
              <p className="text-white font-bold text-lg mb-1">IPX Communications Corp.</p>
              <p className="text-gray-400">2100 West Loop South, Suite 800</p>
              <p className="text-gray-400 mb-4">Houston, Texas 77027</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-[#00d9ff] font-mono w-12">Main</span>
                  <a href="tel:+17132999928" className="text-white hover:text-[#00d9ff] transition-colors">+1 (713) 299-9928</a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#00d9ff] font-mono w-12">Cell</span>
                  <a href="tel:+17135451998" className="text-white hover:text-[#00d9ff] transition-colors">+1 (713) 545-1998</a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#00d9ff] font-mono w-12">Fax</span>
                  <span className="text-gray-400">+1 (713) 299-9928</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#00d9ff] font-mono w-12">Email</span>
                  <a href="mailto:Sales@ipxcom.com" className="text-white hover:text-[#00d9ff] transition-colors">Sales@ipxcom.com</a>
                </div>
              </div>
            </div>
            <div>
              <div className="text-[#00d9ff] text-xs font-mono tracking-[0.3em] uppercase mb-4">RESPONSE TIME</div>
              <p className="text-gray-300 leading-relaxed">Our engineering team responds to all inquiries within <strong className="text-white">24 hours</strong>. For urgent operational matters, call our main line directly — we maintain a 24×7×365 operations center.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 px-4 bg-[#0a1628]/30">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Why Choose IPXCOM?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-4xl font-bold text-[#00d9ff] mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                25+
              </div>
              <p className="text-gray-400">Years of Experience</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#00ff87] mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                0
              </div>
              <p className="text-gray-400">Security Breaches</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#ffb627] mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                24/7
              </div>
              <p className="text-gray-400">Global NOC Support</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
