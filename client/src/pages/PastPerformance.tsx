import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import {
  Award, Globe, Shield, Satellite, Phone,
  CheckCircle2, ArrowRight, MapPin, Calendar,
} from "lucide-react";

const TROPHY_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_lA5c2x_image_e5aa300f.png";
const NG10_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/pasted_file_nIR4d1_NG10_834eb1a1.jpg";
const CLIENTS_LOGO_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663048247780/YN8Q6rhaLnbX2kFKG4vuZz/rId7_a5dba512.png";

const stats = [
  { value: "25+", label: "Years of Operations", icon: Calendar },
  { value: "100", label: "Countries Served", icon: Globe },
  { value: "248", label: "UN CTBTO Sites Installed", icon: Satellite },
  { value: "50M+", label: "Emergency Calls / Year", icon: Phone },
  { value: "3,000+", label: "Competitors Beaten (NG Award)", icon: Award },
  { value: "7 Yrs", label: "US Army BFT Contractor", icon: Shield },
];

const timeline = [
  {
    year: "2001",
    era: "Founding",
    color: "#00d9ff",
    events: [
      "IPX Communications Corp. founded — Washington DC & Houston TX",
      "First VOIP Call Centers installed in Jeddah, Saudi Arabia — first VOIP deployment in the Middle East",
      "IT contracts executed for Saudi Arabia & Dubai — Middle East Broadcasting Company",
    ],
  },
  {
    year: "2003",
    era: "West Africa & Germany NOC",
    color: "#22c55e",
    events: [
      "IPX signs West Africa Oil Initiative with Intelsat Corp.",
      "Network Operations Center established in Fuchstadtt, Germany",
      "VSAT & IP telephony projects completed in Gabon and Congo for Marathon Oil upstream operations",
      "Trafigura selected IPX for global infrastructure — $86B assets, largest private oil trading company",
    ],
  },
  {
    year: "2004",
    era: "Iraq Reconstruction",
    color: "#f59e0b",
    events: [
      "Codan HF radio project installed in Baghdad for the UN Oil for Food Program",
      "Iraqi Media Network — largest TV station in Iraq: VOIP systems installed",
      "300-man Baghdad compound: VSAT, network infrastructure & VOIP delivered",
      "US Troops Baghdad — IPX VOIP phone systems deployed for calling home",
    ],
  },
  {
    year: "2005",
    era: "Iraq & Africa Scale-Up",
    color: "#8b5cf6",
    events: [
      "Baghdad Police Academy: VSAT & VOIP delivered",
      "Contracts with DynCorp, Louis Berger Group, Parsons, and Lucent Technologies — Iraq",
      "Linkway Trafigura Africa VSAT Satellite Hub Infrastructure installed in Germany",
      "Major oil companies in Gabon: Video Conferencing systems deployed",
    ],
  },
  {
    year: "2007",
    era: "Military & Emergency Services",
    color: "#ffb627",
    events: [
      "Blue Force Tracking (BFT) systems provided for US Army via Comtech",
      "Largest Call & Data Center in Lagos installed — 911 emergency calls, 50M+ calls/year",
      "Call Centers installed for Advanced Diagnostic Medical",
    ],
  },
  {
    year: "2008",
    era: "Enterprise Systems",
    color: "#22c55e",
    events: [
      "Microsoft CRM systems installed for client relationship management",
      "Resell agreements formalized with Dell, HP, Cisco, Sonicwall",
      "IPX managing 80% of oil & gas companies in Gabon on internet & networks",
    ],
  },
  {
    year: "2009",
    era: "Network Expansion",
    color: "#00d9ff",
    events: [
      "VOIP long-distance calling system developed in MS SQL — interfaces to PBX for billing",
      "Wireless infrastructure deployed across Gabon, Congo, and Nigeria",
      "Radius Server technology implemented — 500-user wireless login system",
    ],
  },
  {
    year: "2010",
    era: "Major US Government Wins",
    color: "#f59e0b",
    events: [
      "Blue Force Tracking (BFT) contract won with Viasat — $10M",
      "230-foot oilfield telecom tower installed for Addax Petroleum in Africa",
      "$20M Howard County BTOP program won — Fiber Supply & Logistics Management for rural fiber",
    ],
  },
  {
    year: "2012",
    era: "Northrop Grumman & LTE",
    color: "#ffb627",
    events: [
      "Long-term BFT contract won with Northrop Grumman — $25M",
      "Ericsson LTE Tower upgrades won — 55 towers upgraded across BAWA region",
      "Bechtel LTE Tower Upgrade Project won — 35 towers upgraded",
    ],
  },
  {
    year: "2013",
    era: "Infrastructure & Fiber",
    color: "#22c55e",
    events: [
      "SAP Client Server Accounting System installed for Howard County",
      "Ciena Fiber Network expanded to 100 Mbps for Africa operations",
      "Lisbon POP upgraded — linked to ACE Submarine Cable and East Africa fiber networks",
      "LEED Green designs developed for Africa Data Centers using Structured Insulated Panels",
    ],
  },
  {
    year: "2014",
    era: "Supplier Excellence Award",
    color: "#ffb627",
    events: [
      "2014 Supplier Excellence Award recognition — Northrop Grumman, for BFT Systems",
      "Hughes African Development Bank contract won — 35 sites across Africa",
      "VOIP Call Centers, SQL Server & Microsoft CRM deployed for Skye Bank Africa offices",
    ],
  },
  {
    year: "2015",
    era: "SpaceX, Shell & Ciena",
    color: "#8b5cf6",
    events: [
      "SpaceX VSAT Infrastructure Project delivered in Gabon — all space launches across Indian & Atlantic Oceans",
      "Shell Skype for Business Unified Communications — 17 sites in EU and Africa",
      "First Ciena Carrier Ethernet Network in Gabon — 100MB links to Houston, Portugal, Libreville & Port Gentil",
      "4 Cisco TelePresence Video Conference Systems installed in Gabon jungle for Shell",
    ],
  },
  {
    year: "2016",
    era: "Smart Cities & Telemedicine",
    color: "#22c55e",
    events: [
      "High-technology center installed at Trinity College Dublin — Wireless, Big Data, VOIP, IPTV, VMware Data Center",
      "Telemedicine system deployed on IPX Fiber Net — Houston Medical Center to Libreville",
      "Wood Group Oil & Gas — Shell Oil infrastructure & outsource project, Africa",
      "Shopping Mall proximity marketing & location analytics deployed in Cleveland",
    ],
  },
  {
    year: "2017",
    era: "UN CTBTO & IBM Watson",
    color: "#8b5cf6",
    events: [
      "UN Nuclear Test Ban Treaty (CTBTO) bid designed — IPX as Hughes exclusive bid partner",
      "IBM Watson AI platform agreement signed — Big Data & Telecom optimization",
      "Cisco Meraki wireless networks installed in Cleveland Mall with Purple Software",
      "Lawful Intercept Systems integrated from VIAVI, A10, and AQCSCOM",
    ],
  },
  {
    year: "2018",
    era: "UN CTBTO 248 Global Sites",
    color: "#00d9ff",
    events: [
      "Program Director for Hughes–UN CTBTO project: MPLS, VPN, GSM/4G LTE, Cisco, UPS, VSAT & BGAN — 248 sites globally",
      "Blockchain systems deployed using Nvidia & AMD GPUs — 12 graphics cards per chassis, Ethereum",
      "FireEye Cyber Security Systems installed — protection against phishing, trojans & malware",
      "Remote Management Systems deployed — monitoring all PCs, laptops, servers & Cisco gear",
    ],
  },
  {
    year: "2019",
    era: "Cloud & CTBTO Completion",
    color: "#22c55e",
    events: [
      "Michigan oil & gas applications migrated to AWS Cloud — smartphone-optimized web access",
      "248 global CTBTO installs successfully completed for Hughes Networks — switched to maintenance mode",
      "Lambda Energy — AWS-hosted online systems maintained by IPX programming team",
    ],
  },
  {
    year: "2020",
    era: "Africa & Global Renewals",
    color: "#f59e0b",
    events: [
      "Lagos State Government 767 Program won — 911 Call Center, 5-year renewal & upgrade",
      "Comtech Command & Control — Field maintenance for all US Army BFT VSAT equipment",
      "117-site Preventative Maintenance Program executed for Hughes Networks / UN CTBTO",
      "Shell Vivo Call Centers upgraded across 18 African countries",
      "New partnerships signed: Speedcast (Australia), Mexico, Spanish, Japan (10 remote sites) & India SCADA teams",
    ],
  },
  {
    year: "2021",
    era: "Lagos Upgrade & Microsoft Teams",
    color: "#8b5cf6",
    events: [
      "Lagos State 767 Project upgraded — new call center software, VMware servers, AudioCodes MK 2000",
      "240 encrypted digital E1 lines installed",
      "Microsoft Teams PBX systems deployed",
    ],
  },
  {
    year: "2022",
    era: "Smart Infrastructure",
    color: "#00d9ff",
    events: [
      "37 Cisco Meraki wireless & rack equipment systems installed at Crocker Park Mall",
      "Africa Data Center design initiated for Somaliland",
    ],
  },
  {
    year: "2023",
    era: "Somaliland Data Center",
    color: "#22c55e",
    events: [
      "Africa Data Center designed for Somaliland — strategic Horn of Africa hub",
    ],
  },
  {
    year: "2024–2026",
    era: "Global Maintenance & Next-Gen",
    color: "#ffb627",
    events: [
      "Hughes Networks: 128 sites maintained globally — VSAT, BGAN, GSM 4G/5G LTE, Starlink & terrestrial networks",
      "Engineering Library v2.0 released — 99 high-resolution graphics, 40+ countries, 250+ sites documented",
      "Spartan Buildings SIP construction division launched",
      "Multi-orbit VSAT (LEO + GEO) hybrid network architecture deployed",
    ],
  },
];

type ProjectCard = {
  anchor: string;
  client: string;
  project: string;
  period: string;
  region: string;
  regionColor: string;
  scope: string;
  tech: string[];
  award?: string;
};

const projectCards: ProjectCard[] = [
  {
    anchor: "blue-force-tracking",
    client: "US Army / Northrop Grumman",
    project: "Blue Force Tracking (BFT) — Iraq",
    period: "2004–2010",
    region: "Middle East",
    regionColor: "#f59e0b",
    scope:
      "IPX was chosen by Northrop Grumman, Comtech, and ViaSat to provide the initial installation of 17 Earth Stations globally to support the Blue Force Tracking Network. The system operates on a 7\u00d724\u00d7365 Support Model. After initial installs, IPX maintained 99.99% uptime for all locations and upgrades, providing engineers and local support personnel to maintain the satellite and military fort base equipment. BFT systems provide near real-time situational awareness to combat leaders at the tactical level — displaying friendly forces in blue, enemy in red, with GPS positioning, text messaging, and battlefield condition reporting.",
    tech: [
      "VSAT Hybrid Mesh/Star",
      "Auto-Deploy Terminals",
      "MILSPEC Trailers",
      "Vehicle-Mount",
      "Bandwidth on Demand",
      "99.999% Uptime",
    ],
    award: "Northrop Grumman Supplier Excellence Award",
  },
  {
    anchor: "baghdad-reconstruction",
    client: "Louis Berger Group",
    project: "Baghdad Reconstruction Compound",
    period: "2004–2006",
    region: "Iraq",
    regionColor: "#f59e0b",
    scope:
      "400-man compound full communications buildout. VSAT hub, structured wiring, wireless LAN, VOIP PBX, Cisco switching/routing, firewalls, long-range phones, UPS, and voltage stabilization.",
    tech: [
      "VSAT C-Band",
      "VOIP PBX",
      "Cisco Infrastructure",
      "Structured Wiring",
      "UPS Systems",
      "Voltage Stabilization",
    ],
  },
  {
    anchor: "lagos-767",
    client: "Lagos State Government",
    project: "767 Emergency Call Center",
    period: "2008–2023",
    region: "Nigeria",
    regionColor: "#22c55e",
    scope:
      "15-year operation of Nigeria's largest emergency call center. AltiGen call center platform. More than 50 million emergency calls a year. Never experienced downtime. Full Microsoft stack with IPX end-to-end support.",
    tech: [
      "AltiGen Call Center",
      "Microsoft Server",
      "SQL Server",
      "VMware / Hyper-V",
      "Office 365",
      "24/7 NOC Support",
    ],
  },
  {
    anchor: "ctbto-monitoring",
    client: "UN CTBTO",
    project: "Nuclear Test Ban Treaty Monitoring",
    period: "2017–Present",
    region: "Global (100 Countries)",
    regionColor: "#8b5cf6",
    scope:
      "248 seismic, hydroacoustic, and infrasound monitoring stations installed globally in 100 countries. Now in the 8th year of a 10-year contract. Hughes satellite backbone. 100+ IPX engineers deployed worldwide. CTBTO International Monitoring System (IMS) — the world's most sensitive seismic, hydroacoustic, infrasound, and radionuclide sensor network.",
    tech: [
      "Hughes VSAT",
      "Seismic Sensors",
      "Remote Power Systems",
      "Encrypted Data Links",
      "Global NOC",
      "Extreme Environment Install",
    ],
  },
  {
    anchor: "spacex-telemetry",
    client: "SpaceX",
    project: "Falcon 9 / Dragon Telemetry — Africa",
    period: "2012–2016",
    region: "Gabon, West Africa",
    regionColor: "#22c55e",
    scope:
      "IPX chosen as SpaceX Africa local partner. Fiber + VSAT redundant broadband at Port Gentil for telemetry download. Handoff from NASA Kennedy Space Center across Atlantic to Indian Ocean.",
    tech: [
      "Fiber Broadband",
      "VSAT Redundancy",
      "Telemetry Systems",
      "7x24x365 Support",
      "Data Center Link",
      "NASA Interface",
    ],
  },
  {
    anchor: "boad-vsat",
    client: "BOAD",
    project: "West African Development Bank — 8-Nation VSAT",
    period: "2006–2012",
    region: "West Africa (8 Nations)",
    regionColor: "#22c55e",
    scope:
      "Pan-African VSAT network connecting BOAD offices across 8 West African nations. VOIP, video conferencing, and secure data links for development bank operations.",
    tech: [
      "3.8M VSAT",
      "VOIP PBX",
      "Video Conferencing",
      "Cisco Networks",
      "8-Country Mesh",
      "Redundant Links",
    ],
  },
  {
    anchor: "trafigura-vsat",
    client: "Trafigura Ltd",
    project: "VSAT & VOIP — Commodity Trading Operations",
    period: "2005–2015",
    region: "Congo / Singapore / London",
    regionColor: "#22c55e",
    scope:
      "VSAT and VOIP network design and supply for Trafigura’s oil and commodity trading operations across Singapore, London, Congo and Nigeria. Mission-critical connectivity for commodity traders linking to all aspects of Trafigura databases and pricing software.",
    tech: [
      "VSAT",
      "VOIP PBX",
      "Wireless Backhaul",
      "Polycom Video",
      "Office Relocation",
    ],
  },
  {
    anchor: "dyncorp",
    client: "DynCorp International",
    project: "Presidential Palace & Uyo Nigeria",
    period: "2004–2008",
    region: "Iraq / Nigeria",
    regionColor: "#f59e0b",
    scope:
      "Baghdad Presidential Palace compound communications and DynCorp Uyo Nigeria airport project. VSAT, VOIP, Cisco networks, and support services for aviation services worldwide.",
    tech: [
      "VSAT",
      "VOIP",
      "Cisco Networks",
      "Airport Comms",
      "Compound Wiring",
      "Support Services",
    ],
  },
  {
    anchor: "shell-vivo",
    client: "Shell VIVO Energy Africa",
    project: "AltiGen Call Center — 17 HQ Locations",
    period: "2015–Present",
    region: "Africa (17 Countries)",
    regionColor: "#22c55e",
    scope:
      "IPXCOM supplies and supports AltiGen call center software for 17 Shell VIVO Energy HQ locations across Africa. Vivo Energy distributes and markets Shell-branded fuels and lubricants from 2,400 service stations. Locations include Uganda, Botswana, Ghana, Morocco, Guinea, Burkina Faso, Kenya, Madagascar, Mali, Mauritius, Namibia, Cabo Verde, Ivory Coast, Senegal, Cape Town, and UK. Also includes Microsoft Lync/Skype for Business deployment for enterprise collaboration.",
    tech: [
      "AltiGen UCaaS",
      "Microsoft Lync",
      "Skype for Business",
      "Call Center ACD",
      "17-Country Rollout",
      "Enterprise PBX",
    ],
  },
  {
    anchor: "african-development-bank",
    client: "African Development Bank (Hughes)",
    project: "32-Site VSAT Upgrades — Pan-Africa",
    period: "2013",
    region: "Africa (32 Nations)",
    regionColor: "#22c55e",
    scope:
      "IPX completed 32 African Development Bank VSAT upgrades and preventative maintenance site visits across Africa. Secured local IT Manager sign-off at each site. All sites completed successfully. Supported sites included Algeria, Angola, Benin, Burkina Faso, Burundi, Cameroon, Chad, Cote d'Ivoire, D.R. Congo, Djibouti, Egypt, Equatorial Guinea, Ethiopia, Gabon, Ghana, Guinea, Guinea-Bissau, Kenya, Malawi, Mali, Mauritania, Morocco, Mozambique, Congo, Rwanda, Senegal, Sierra Leone, South Africa, Sudan, Tanzania, Togo, Tunisia, Uganda, Zambia, and Zimbabwe.",
    tech: [
      "Hughes VSAT",
      "Preventative Maintenance",
      "32-Country Rollout",
      "Local IT Coordination",
      "Pan-African Network",
      "Field Engineering",
    ],
  },
  {
    anchor: "lambda-energy",
    client: "Lambda Energy",
    project: "Merit-to-Lambda Systems Transition",
    period: "Energy Operations",
    region: "Michigan / Houston, USA",
    regionColor: "#f59e0b",
    scope:
      "Following the Merit Energy acquisition, IPXCOM transferred data, systems, communications, and operational technology into the Lambda environment while protecting field continuity. The work covered system ownership, network connectivity, SCADA monitoring, data migration, and post-cutover support.",
    tech: [
      "SCADA Reconfiguration",
      "Data Migration",
      "VPN Connectivity",
      "VMware Infrastructure",
      "Backup & Recovery",
      "24/7 Monitoring",
    ],
  },
  {
    anchor: "caspian",
    client: "Frontera Resources",
    project: "Caspian Oilfield Infrastructure Rebuild",
    period: "1996–2001",
    region: "Azerbaijan / Georgia",
    regionColor: "#00d9ff",
    scope:
      "IPXCOM supported the reconstruction of oilfield communications and operating infrastructure in Azerbaijan and Georgia. The deployment restored power and connectivity, linked field operations with satellite, microwave, and voice systems, and digitized legacy records for operational use.",
    tech: [
      "VSAT Networks",
      "Microwave Links",
      "VOIP Communications",
      "Generator Power",
      "Field Networking",
      "Legacy Data Digitization",
    ],
  },
  {
    anchor: "middle-east",
    client: "Middle East Communications Portfolio",
    project: "Regional Telecom, Contact Center & Broadcast Advisory",
    period: "Since 2001",
    region: "Iraq / Saudi Arabia / Gulf",
    regionColor: "#f59e0b",
    scope:
      "Across regional engagements, IPXCOM delivered communications infrastructure, enterprise contact-center systems, and technology advisory for demanding operating environments. Work included Baghdad field infrastructure, a Saudi Arabia contact center deployment, and advisory support for broadcast and hybrid network architecture.",
    tech: [
      "VSAT & Field Communications",
      "Cisco Networks",
      "Contact Center Systems",
      "IP Telephony",
      "Hybrid Fiber / Satellite",
      "Technology Roadmaps",
    ],
  },
];

export default function PastPerformance() {
  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-transparent to-[#0a1628]" />
        <div className="container relative z-10 max-w-7xl mx-auto px-6">
          <div className="inline-block px-4 py-2 mb-6 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
            <span className="text-[#00d9ff] text-sm font-['Fira_Code'] tracking-wider">
              EST. 2001 — 25 YEARS OF MISSION-CRITICAL OPERATIONS
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-['Orbitron'] font-bold text-white mb-6 leading-tight">
            Past<br />
            <span className="text-[#00d9ff]">Performance</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mb-10 leading-relaxed">
            From Baghdad reconstruction to SpaceX telemetry in Gabon, from UN nuclear
            monitoring to Lagos emergency services — IPXCOM has delivered mission-critical
            communications in the world's most demanding environments for over 25 years.
          </p>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#0d1d35] border border-[#00d9ff]/20 p-4 text-center"
              >
                <stat.icon className="w-6 h-6 text-[#00d9ff] mx-auto mb-2" />
                <div className="text-3xl font-bold text-[#00d9ff] font-['Orbitron']">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400 mt-1 leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Northrop Grumman Award Feature */}
      <section className="py-20 bg-gradient-to-r from-[#0d1d35] to-[#0a1628] border-y border-[#ffb627]/20">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-3 py-1 mb-4 bg-[#ffb627]/20 border border-[#ffb627]/40">
                <span className="text-[#ffb627] text-xs font-['Fira_Code'] tracking-widest">
                  INDUSTRY RECOGNITION
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-['Orbitron'] font-bold text-white mb-6">
                Northrop Grumman<br />
                <span className="text-[#ffb627]">Supplier Excellence</span><br />
                Award
              </h2>
              <p className="text-gray-400 mb-5 leading-relaxed">
                Blue Force Tracking (BFT) is a military command-and-control system that provides real-time situational awareness on the battlefield. It integrates GPS receivers, satellite communications, onboard computers, and mapping software to show the location of friendly forces, enemy positions, and operational conditions on a digital map. Soldiers and commanders can use the system to track vehicles and units, exchange messages, and coordinate operations across the battlefield. By delivering near real-time information and improved communication, BFT significantly enhances decision-making, coordination, and combat effectiveness.
              </p>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                IPX Communications Corp. was selected by Northrop Grumman as their{" "}
                <strong className="text-white">Best Systems Supplier</strong> — beating over{" "}
                <strong className="text-[#ffb627]">3,000 competing suppliers</strong> — for
                outstanding performance on the US Army Blue Force Tracking (BFT) project in Iraq.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                IPX was chosen by <strong className="text-white">Northrop Grumman, Comtech, and ViaSat</strong> to provide the initial installation of <strong className="text-white">17 Earth Stations globally</strong> to support the Blue Force Tracking Network. The system operates on a <strong className="text-white">7×24×365 Support Model</strong>. After initial installs, IPX maintained <strong className="text-white">99.99% uptime</strong> for all locations and upgrades, providing engineers and local support personnel to maintain the satellite and military fort base equipment.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Years Contracted", value: "7" },
                  { label: "Competitors Beaten", value: "3,000+" },
                  { label: "Network Uptime", value: "99.999%" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="bg-[#0a1628] border border-[#ffb627]/30 p-4 text-center"
                  >
                    <div className="text-2xl font-bold text-[#ffb627] font-['Orbitron']">
                      {m.value}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-8 bg-[#ffb627]/10 blur-3xl rounded-full" />
                <img
                  src={TROPHY_URL}
                  alt="Northrop Grumman Supplier Excellence Award — IPX Communications Corp."
                  className="relative w-80 object-contain"
                  style={{ filter: "drop-shadow(0 0 50px rgba(255,182,39,0.4))" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* 25-Year Timeline */}
      <section className="py-20 bg-[#0d1d35]">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
              <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">
                2001 — PRESENT
              </span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              25 Years of{" "}
              <span className="text-[#00d9ff]">Global Deployments</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A chronological record of IPXCOM's mission-critical deployments across five
              continents.
            </p>
          </div>

          <div className="relative">
            {/* Vertical spine */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00d9ff]/60 via-[#00d9ff]/20 to-transparent" />

            <div className="space-y-12">
              {timeline.map((entry, idx) => (
                <div
                  key={entry.year}
                  className={`relative flex ${
                    idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } gap-8 items-start`}
                >
                  {/* Year node */}
                  <div
                    className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-2 flex items-center justify-center bg-[#0a1628] z-10"
                    style={{ borderColor: entry.color }}
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: entry.color }}
                    />
                  </div>

                  {/* Content card */}
                  <div
                    className={`ml-20 md:ml-0 md:w-5/12 ${
                      idx % 2 === 0
                        ? "md:mr-auto md:pr-8"
                        : "md:ml-auto md:pl-8"
                    }`}
                  >
                    <div
                      className="bg-[#0a1628] border p-6"
                      style={{ borderColor: `${entry.color}40` }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className="text-3xl font-bold font-['Orbitron']"
                          style={{ color: entry.color }}
                        >
                          {entry.year}
                        </span>
                        <span
                          className="text-sm font-semibold border px-2 py-0.5"
                          style={{
                            borderColor: `${entry.color}40`,
                            color: entry.color,
                          }}
                        >
                          {entry.era}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {entry.events.map((ev) => (
                          <li
                            key={ev}
                            className="flex items-start gap-2 text-sm text-gray-300"
                          >
                            <CheckCircle2
                              className="w-4 h-4 flex-shrink-0 mt-0.5"
                              style={{ color: entry.color }}
                            />
                            {ev}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Signature Projects Grid */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Signature <span className="text-[#00d9ff]">Projects</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Detailed profiles of IPXCOM's most significant deployments across defense,
              energy, government, and humanitarian sectors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projectCards.map((card) => (
              <div
                key={card.client}
                id={card.anchor}
                className="scroll-mt-28 bg-[#0d1d35] border border-[#00d9ff]/20 p-6 hover:border-[#00d9ff]/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div
                      className="text-xs font-['Fira_Code'] mb-1"
                      style={{ color: card.regionColor }}
                    >
                      {card.region} · {card.period}
                    </div>
                    <h3 className="text-lg font-bold text-white">{card.client}</h3>
                    <p className="text-[#00d9ff] text-sm">{card.project}</p>
                  </div>
                  {card.award && (
                    <div className="flex-shrink-0 ml-4">
                      <Award className="w-8 h-8 text-[#ffb627]" />
                    </div>
                  )}
                </div>

                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{card.scope}</p>

                <div className="flex flex-wrap gap-2">
                  {card.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 bg-[#0a1628] border border-[#00d9ff]/20 text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {card.award && (
                  <div className="mt-4 pt-4 border-t border-[#ffb627]/20 flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#ffb627]" />
                    <span className="text-xs text-[#ffb627] font-semibold">
                      {card.award}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients & Partners */}
      <section className="py-20 bg-[#0a1628] border-y border-[#00d9ff]/10">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 mb-4 border border-[#00d9ff]/30 bg-[#00d9ff]/10">
              <span className="text-[#00d9ff] text-xs font-['Fira_Code'] tracking-widest">
                CLIENTS & PARTNERS — 25 YEARS
              </span>
            </div>
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Organizations We've <span className="text-[#00d9ff]">Served</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From US Army defense contracts to United Nations global monitoring, from SpaceX telemetry
              to West African emergency services — a record of trusted partnerships across five continents.
            </p>
          </div>
          <div className="bg-white rounded-sm p-6 md:p-10">
            <img
              src={CLIENTS_LOGO_URL}
              alt="IPXCOM Client & Partner Organizations — Northrop Grumman, Shell, SpaceX, United Nations, Hughes, DynCorp, Parsons, Halliburton, Baker Hughes, World Bank, Transocean, Trafigura and more"
              className="w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* Geographic Footprint */}
      <section className="py-20 bg-[#0d1d35]">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Global <span className="text-[#00d9ff]">Footprint</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                region: "Middle East",
                color: "#f59e0b",
                countries: [
                  "Iraq (Baghdad, Tallil, Green Zone)",
                  "Saudi Arabia",
                  "Jordan",
                  "UAE",
                ],
                highlight: "US Army BFT · DynCorp · Louis Berger · Parsons",
              },
              {
                region: "West Africa",
                color: "#22c55e",
                countries: [
                  "Nigeria (Lagos, Uyo, Abuja)",
                  "Gabon (Libreville, Port Gentil)",
                  "Congo (Brazzaville, Pointe-Noire)",
                  "Equatorial Guinea (Malabo)",
                ],
                highlight: "SpaceX · Lagos 767 · Trafigura · DynCorp · BOAD",
              },
              {
                region: "East / Horn of Africa",
                color: "#22c55e",
                countries: [
                  "Somaliland (Berbera)",
                  "Malawi",
                  "Ghana",
                  "East Africa (UN Fleet)",
                ],
                highlight: "Port of Berbera · SomTel · Malawi Telecom · UN GPS",
              },
              {
region: "Global (UN CTBTO)",
        color: "#8b5cf6",
        countries: [
          "100 Countries",
          "Arctic Stations",
          "Pacific Islands",
          "Extreme Remote Sites",
        ],
                highlight:
                  "248 monitoring stations · 100 countries · 8th year of 10-year contract",
              },
            ].map((r) => (
              <div
                key={r.region}
                className="bg-[#0a1628] border p-6"
                style={{ borderColor: `${r.color}30` }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5" style={{ color: r.color }} />
                  <h3 className="font-bold text-white">{r.region}</h3>
                </div>
                <ul className="space-y-1 mb-4">
                  {r.countries.map((c) => (
                    <li
                      key={c}
                      className="text-sm text-gray-400 flex items-start gap-1"
                    >
                      <span style={{ color: r.color }}>›</span> {c}
                    </li>
                  ))}
                </ul>
                <div
                  className="text-xs text-gray-500 border-t pt-3"
                  style={{ borderColor: `${r.color}20` }}
                >
                  {r.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-4">
              Core <span className="text-[#00d9ff]">Capabilities</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive systems integration services honed through decades of experience
              in the world's most challenging environments.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "VSAT Consulting Services",
                desc: "40 years of satellite expertise. Business strategists, top engineers, and technical experts solving complex connectivity challenges worldwide.",
              },
              {
                title: "Wireless Engineering",
                desc: "Complete field deployment services including site acquisition, network design, radio engineering, and installation in extreme environments.",
              },
              {
                title: "Converged Solutions",
                desc: "Voice, data, and video integration. From simple telephone systems to advanced IP PBX with 24/7 emergency response capabilities.",
              },
              {
                title: "Video Systems",
                desc: "Leading products for video conferencing, streaming, and IP security cameras optimized for satellite and wireless networks.",
              },
              {
                title: "Project Management",
                desc: "Disciplined, rigorous process from planning through deployment, operation, and maintenance. Proven in hundreds of global projects.",
              },
              {
                title: "International Expertise",
                desc: "Deep understanding of social, economic, and political conditions affecting diverse regions. Knowledge of local telecommunications infrastructures.",
              },
            ].map((cap) => (
              <div
                key={cap.title}
                className="bg-[#0d1d35] border border-[#00d9ff]/20 p-6 hover:border-[#00d9ff]/40 transition-colors"
              >
                <CheckCircle2 className="w-7 h-7 text-[#00d9ff] mb-4" />
                <h3 className="text-lg font-bold text-[#00d9ff] mb-3">{cap.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0d1d35] border-t border-[#00d9ff]/20">
        <div className="container max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-['Orbitron'] font-bold text-white mb-6">
            Ready to Add Your Project<br />
            <span className="text-[#00d9ff]">to This Record?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            25 years of proven performance in the world's most demanding environments.
            Let's discuss your mission-critical communications requirement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00d9ff] text-[#0a1628] font-bold hover:bg-[#00b8d9] transition-colors"
            >
              Start a Conversation <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:7132999928"
              className="inline-flex items-center gap-2 px-8 py-4 border border-[#00d9ff]/40 text-[#00d9ff] hover:border-[#00d9ff] transition-colors"
            >
              <Phone className="w-5 h-5" /> 713-299-9928
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
