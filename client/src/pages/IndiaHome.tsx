import { Link } from 'wouter';
import { ArrowRight, Code2, Cloud, Brain, Bot, CheckCircle, Users, Globe, Zap } from 'lucide-react';

const stats = [
  { value: '20+', label: 'Engineers On Staff' },
  { value: '100+', label: 'Projects Delivered' },
  { value: '10+', label: 'Years Partnership' },
  { value: '40+', label: 'Countries Served' },
];

const services = [
  {
    id: 'custom-software',
    tag: '01',
    icon: Code2,
    headline: 'Custom Software Development',
    tagline: 'Software Built Around Your Business — Not the Other Way Around',
    color: '#00d9ff',
    description:
      'IPXCOM India designs and builds software that fits your exact workflows, processes, and operational requirements. With a team of 20+ developers, data scientists, and architects, we deliver scalable, secure, and business-aligned products across every major technology stack.',
    capabilities: [
      'Enterprise Resource Planning (ERP)',
      'Customer Relationship Management (CRM)',
      'Supply Chain Management (SCM)',
      'Native Mobile Apps (iOS & Android)',
      'Cross-Platform Web Applications',
      'E-Commerce & CMS Platforms',
      'SCADA & Legacy Data Modernization',
      'Blockchain Applications',
      'Business Intelligence Dashboards',
      'Custom Web Portals & APIs',
    ],
    process: [
      { step: 'Discovery', desc: 'Deep dive into your vision, technical requirements, and business drivers.' },
      { step: 'Consultation & Planning', desc: 'Strategy, technology selection, value engineering, and product roadmap.' },
      { step: 'Wireframing & Design', desc: 'Collaborative UI/UX design following heuristic design principles.' },
      { step: 'Development', desc: 'Expert engineering with a focus on security, scalability, and code lifespan.' },
      { step: 'Quality Assurance', desc: 'Rigorous testing: test cases, automated testing, and penetration testing.' },
      { step: 'Deployment', desc: 'CI/CD practices and automated deployments for a smooth, reliable launch.' },
      { step: 'Maintenance & Growth', desc: 'Ongoing partnership for future releases, enhancements, and support.' },
    ],
  },
  {
    id: 'amazon-cloud',
    tag: '02',
    icon: Cloud,
    headline: 'Amazon Cloud Services',
    tagline: 'AWS-Certified Expertise — Migration, Management & Optimization',
    color: '#ff9900',
    description:
      'IPXCOM India is an AWS-certified partner delivering end-to-end cloud services from initial migration through ongoing managed operations. We help enterprises move to AWS, optimize their cloud spend, and maintain enterprise-grade security and compliance at every layer.',
    capabilities: [
      'AWS Cloud Migration & Lift-and-Shift',
      'Cloud Architecture & Infrastructure Design',
      'Managed Cloud Operations (24/7)',
      'Change Management & Configuration Management',
      'Premium AWS Support (24/7 Certified Experts)',
      'Cloud Security & Compliance',
      'Backup & Disaster Recovery as a Service (DRaaS)',
      'Cost Optimization & Resource Monitoring',
      'DevOps & CI/CD Pipeline Automation',
      'Multi-Region & Hybrid Cloud Deployments',
    ],
    process: [
      { step: 'Cloud Assessment', desc: 'Evaluate your current infrastructure, workloads, and migration readiness.' },
      { step: 'Migration Planning', desc: 'Phased migration strategy minimizing risk and business disruption.' },
      { step: 'Infrastructure Build', desc: 'AWS environment configured to best-practice security and performance standards.' },
      { step: 'Managed Operations', desc: '24/7 monitoring, incident response, and proactive optimization.' },
      { step: 'Cost Governance', desc: 'Continuous resource utilization analysis and waste elimination.' },
      { step: 'Security Hardening', desc: 'Implement latest cloud security technologies and data compliance frameworks.' },
      { step: 'DR & Business Continuity', desc: 'Proactive monitoring and seamless failover for mission-critical workloads.' },
    ],
  },
  {
    id: 'artificial-intelligence',
    tag: '03',
    icon: Brain,
    headline: 'Artificial Intelligence',
    tagline: 'Responsible, production-ready AI — strategy, secure integration, agents & continuous improvement',
    color: '#a855f7',
    description:
      'IPXCOM India helps organizations move AI from pilot to responsible production. Our team combines AI agent design, cloud architecture, DevOps, and enterprise integration to deliver useful systems with measurable outcomes, clear data boundaries, human oversight, and an operating model teams can sustain.',
    capabilities: [
      'AI Strategy & Roadmap Consulting',
      'Azure AI & OpenAI Integration',
      'Agentic AI Architecture Design',
      'Machine Learning Model Development',
      'Natural Language Processing (NLP)',
      'Computer Vision & Image Recognition',
      'AI-Powered Business Intelligence',
      'Predictive Analytics & Forecasting',
      'AI Governance, Compliance & Ethics Frameworks',
      'LLM Fine-Tuning & Prompt Engineering',
    ],
    process: [
      { step: 'AI Readiness Assessment', desc: 'Evaluate data assets, infrastructure, and organizational readiness for AI adoption.' },
      { step: 'Use Case Identification', desc: 'Identify highest-value AI opportunities aligned to your business objectives.' },
      { step: 'Architecture Design', desc: 'Design secure, scalable AI architectures suited to your cloud and data environment.' },
      { step: 'Model Development', desc: 'Build, train, and validate AI/ML models using your proprietary data.' },
      { step: 'Integration & Deployment', desc: 'Integrate AI into existing workflows, applications, and operational systems.' },
      { step: 'Governance Framework', desc: 'Establish training programs, cost management, and compliance readiness.' },
      { step: 'Ongoing Optimization', desc: 'Continuous model monitoring, retraining, and performance improvement.' },
    ],
  },
  {
    id: 'openclaw',
    tag: '04',
    icon: Bot,
    headline: 'OpenClaw — Autonomous AI Agents',
    tagline: 'Enterprise-Grade Autonomous AI Agent Deployment & Integration',
    color: '#22c55e',
    description:
      'OpenClaw is a self-hosted AI agent platform that connects large language models to everyday business tools — email, calendars, CRM, messaging platforms, file systems, and databases — executing multi-step workflows with minimal human oversight. IPXCOM India closes the gap between the open-source framework and production-ready enterprise deployment.',
    capabilities: [
      'Professional Discovery & Roadmap Sessions',
      'Full OpenClaw Setup on Mac Mini or VPS',
      'CRM, Email & Calendar Integration',
      'WhatsApp, Telegram, Slack & Signal Connectivity',
      'Custom Skill Development (ClawHub)',
      'Security Hardening & Compliance Configuration',
      'Multi-LLM Support (Anthropic, OpenAI, Local Models)',
      'Persistent Memory & Scheduled Task Automation',
      'Web Browsing, File Editing & Command Execution',
      'Training, Monitoring & Ongoing Support',
    ],
    process: [
      { step: 'Professional Discovery Chat', desc: 'Focused conversation about your business, workflows, and goals — clear roadmap before any work begins.' },
      { step: 'Written Roadmap & Prompt Package', desc: 'Tailored use cases and actionable prompts built around how your business actually works.' },
      { step: 'Full Setup & Implementation', desc: 'Complete OpenClaw deployment on dedicated hardware or VPS with all integrations configured.' },
      { step: 'Custom Skill Development', desc: 'Production-grade custom skills built for your exact operations and business processes.' },
      { step: 'Security Hardening', desc: 'Enterprise security configuration, access controls, and compliance readiness.' },
      { step: 'Team Training', desc: 'Hands-on training so your team can confidently manage and direct your AI assistant.' },
      { step: 'Ongoing Support & Optimization', desc: 'Performance monitoring, cost optimization, new skill development, and prompt refinement.' },
    ],
  },
 ];

const responsibleAiPrinciples = [
  {
    title: 'Value before novelty',
    detail: 'Start with a defined workflow, owner, baseline, and measurable outcome — such as faster analysis, better service, or less manual effort.',
  },
  {
    title: 'Security by design',
    detail: 'Set model access, data paths, privacy constraints, and deployment controls before systems connect to live operations.',
  },
  {
    title: 'Humans stay accountable',
    detail: 'Place review points, escalation paths, and auditability where decisions or actions have operational impact.',
  },
  {
    title: 'Adoption is engineered',
    detail: 'Pair delivery with training, documentation, observability, and continuous improvement so teams can operate confidently.',
  },
];

export default function IndiaHome() {
  return (
    <div className="min-h-screen bg-[#0f1419] text-white">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #00d9ff 0%, transparent 50%), radial-gradient(circle at 80% 20%, #a855f7 0%, transparent 50%)' }} />
        <div className="container relative z-10">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 border border-[#00d9ff]/30 bg-[#00d9ff]/5 rounded-sm">
              <Globe className="w-4 h-4 text-[#00d9ff]" />
              <span className="text-[#00d9ff] text-sm font-['Fira_Code'] tracking-wider uppercase">
                IPXCOM India — Global Engineering Hub
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-['Orbitron'] font-bold mb-6 leading-tight">
              IPXCOM India<br />
              <span className="text-[#00d9ff]">Custom Software</span><br />
              <span className="text-white/80 text-3xl md:text-4xl">World-Class Engineering. Global Scale.</span>
            </h1>

            <p className="text-lg text-white/70 max-w-3xl mb-10 leading-relaxed font-['Inter']">
              With more than a decade of partnership, 20+ engineers, and over 100 delivered projects across AI, web, mobile, and cloud platforms — IPXCOM India is the engineering backbone behind some of the most demanding operational technology deployments in the world.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              {stats.map((s) => (
                <div key={s.label} className="border border-white/10 bg-white/5 p-5 text-center">
                  <div className="text-3xl font-['Orbitron'] font-bold text-[#00d9ff] mb-1">{s.value}</div>
                  <div className="text-xs text-white/60 font-['Fira_Code'] uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Jump links */}
            <div className="flex flex-wrap gap-3">
              {services.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="flex items-center gap-2 px-5 py-2.5 border text-sm font-['Fira_Code'] tracking-wide transition-all"
                  style={{ borderColor: `${s.color}40`, color: s.color, backgroundColor: `${s.color}08` }}
                >
                  <s.icon className="w-4 h-4" />
                  {s.headline.split(' — ')[0]}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE SECTIONS ── */}
      {services.map((svc, idx) => (
        <section
          key={svc.id}
          id={svc.id}
          className={`py-24 ${idx % 2 === 1 ? 'bg-[#0a0f14]' : 'bg-[#0f1419]'}`}
        >
          <div className="container">
            {/* Section header */}
            <div className="flex items-start gap-6 mb-14">
              <div
                className="flex-shrink-0 w-16 h-16 flex items-center justify-center border-2"
                style={{ borderColor: svc.color, backgroundColor: `${svc.color}12` }}
              >
                <svc.icon className="w-7 h-7" style={{ color: svc.color }} />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className="text-xs font-['Fira_Code'] tracking-widest px-2 py-0.5"
                    style={{ color: svc.color, backgroundColor: `${svc.color}15`, border: `1px solid ${svc.color}40` }}
                  >
                    {svc.tag}
                  </span>
                  <span className="text-xs text-white/40 font-['Fira_Code'] uppercase tracking-wider">IPXCOM India</span>
                </div>
                <h2
                  className="text-3xl md:text-4xl font-['Orbitron'] font-bold mb-2"
                  style={{ color: svc.color }}
                >
                  {svc.headline}
                </h2>
                <p className="text-white/60 text-lg font-['Inter'] italic">{svc.tagline}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-14">
              {/* Description + Capabilities */}
              <div>
                <p className="text-white/75 leading-relaxed mb-8 font-['Inter'] text-base">
                  {svc.description}
                </p>
                {svc.id === 'artificial-intelligence' && (
                  <div className="mb-8 border border-[#a855f7]/30 bg-[#a855f7]/5 p-5">
                    <div className="text-xs text-[#d8b4fe] font-['Fira_Code'] uppercase tracking-[0.18em] mb-4">
                      Responsible AI delivery principles
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {responsibleAiPrinciples.map((principle) => (
                        <div key={principle.title} className="border-l-2 border-[#a855f7]/60 pl-3">
                          <div className="text-sm font-semibold text-white/90 mb-1 font-['Inter']">{principle.title}</div>
                          <p className="text-sm leading-relaxed text-white/55 font-['Inter']">{principle.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <h3 className="text-sm font-['Fira_Code'] uppercase tracking-widest mb-5" style={{ color: svc.color }}>
                  Capabilities
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {svc.capabilities.map((cap) => (
                    <div key={cap} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: svc.color }} />
                      <span className="text-white/70 text-sm font-['Inter']">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div>
                <h3 className="text-sm font-['Fira_Code'] uppercase tracking-widest mb-5" style={{ color: svc.color }}>
                  Engagement Process
                </h3>
                <div className="space-y-0">
                  {svc.process.map((p, i) => (
                    <div key={p.step} className="flex gap-4">
                      {/* Step number + connector */}
                      <div className="flex flex-col items-center">
                        <div
                          className="w-8 h-8 flex-shrink-0 flex items-center justify-center text-xs font-['Orbitron'] font-bold border"
                          style={{ borderColor: svc.color, color: svc.color, backgroundColor: `${svc.color}10` }}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </div>
                        {i < svc.process.length - 1 && (
                          <div className="w-px flex-1 mt-1 mb-1" style={{ backgroundColor: `${svc.color}25` }} />
                        )}
                      </div>
                      <div className="pb-5">
                        <div className="text-sm font-semibold text-white/90 mb-1 font-['Inter']">{p.step}</div>
                        <div className="text-sm text-white/50 font-['Inter'] leading-relaxed">{p.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA bar */}
            <div
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 border"
              style={{ borderColor: `${svc.color}30`, backgroundColor: `${svc.color}06` }}
            >
              <div>
                <div className="text-sm font-['Fira_Code'] uppercase tracking-wider mb-1" style={{ color: svc.color }}>
                  Start a Conversation
                </div>
                <div className="text-white/60 text-sm font-['Inter']">
                  Discuss your {svc.headline.split(' — ')[0].toLowerCase()} requirements with our India team.
                </div>
              </div>
              <Link
                href="/contact"
                className="flex items-center gap-2 px-6 py-3 text-sm font-['Fira_Code'] tracking-wide transition-all whitespace-nowrap"
                style={{ backgroundColor: svc.color, color: '#0f1419' }}
              >
                Contact IPXCOM India
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* ── CLOSING CTA ── */}
      <section className="py-20 bg-[#0a0f14] border-t border-white/10">
        <div className="container text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 border border-[#00d9ff]/30 bg-[#00d9ff]/5">
            <Users className="w-4 h-4 text-[#00d9ff]" />
            <span className="text-[#00d9ff] text-xs font-['Fira_Code'] uppercase tracking-wider">Global Delivery Model</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-['Orbitron'] font-bold mb-4">
            US Leadership.<br />
            <span className="text-[#00d9ff]">India Engineering Scale.</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto mb-8 font-['Inter'] leading-relaxed">
            IPXCOM's global delivery model pairs senior US engineering leadership with a 20+ person India-based team, delivering 24×7 NOC operations, software development, and AI consulting at enterprise scale — across 40+ countries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-[#00d9ff] text-[#0f1419] font-['Fira_Code'] text-sm tracking-wide font-bold"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/engineering-library"
              className="flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white/80 font-['Fira_Code'] text-sm tracking-wide"
            >
              Engineering Library
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
