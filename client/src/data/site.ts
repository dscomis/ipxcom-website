export const company = {
  name: "Spartan Buildings",
  legal: "Spartan Buildings LLC",
  parent: "IPXCOM",
  parentNote: "A wholly owned subsidiary of IPXCOM — Operational Infrastructure",
  tagline: "Integrated Green Building Systems",
  positioning:
    "Spartan Buildings designs, engineers, supplies and certifies high-performance building envelopes, clean power systems and smart building technology for owners, designers and contractors who cannot afford to guess.",
  shortDescription:
    "Spartan Buildings is a systems integration and technology consulting company that aims to help solve sustainability challenges. We deliver smart building technologies, with the objective to apply the most modern smart building concepts and net zero energy innovations towards LEED Certification.",
  email: "Sales@ipxcom.com",
  engineeringEmail: "engineering@ipxcom.com",
  phone: "+1 (713) 299-9928",
  phoneHref: "tel:+17132999928",
  base: "Houston, Texas",
  parentUrl: "https://www.ipxcom.com",
} as const;

export const metrics = [
  { value: "55%", label: "Framing labour reduced with SIPs", note: "BASF study" },
  { value: "2/3", label: "Less jobsite waste", note: "Factory prefabrication" },
  { value: "6,500", label: "Battery cycles at 90% DOD", note: "LiFePO4, 25°C" },
  { value: "48 hr", label: "Preliminary design response", note: "Design, sizing and BOM" },
] as const;

export const topBar = [
  "LEED Documentation",
  "SIP Rapid Build",
  "Net Zero Energy",
  "Solar · Battery · Wind",
  "A Subsidiary of IPXCOM",
] as const;

export const capabilityAreas = [
  {
    id: "discovery",
    index: "01",
    title: "Discovery",
    summary:
      "The project always begins with a discovery process. We listen to our clients' needs and desires before a single line is drawn.",
    detail:
      "Spartan has developed smart systems to build you smart buildings. Discovery defines the programme, the site, the budget frame and the certification ambition — so that every later decision has a reference point.",
  },
  {
    id: "architecture",
    index: "02",
    title: "Architecture",
    summary:
      "Our system design team defines all aspects of the project's functionality for each room and area, and produces the drawing set that shows it graphically.",
    detail:
      "An extensive set of project drawings is created for every discipline so the building envelope, the services and the interiors are coordinated before fabrication begins.",
  },
  {
    id: "engineering",
    index: "03",
    title: "Engineering",
    summary:
      "Our engineering team plans and produces the documents and drawings for the installation of the technical solutions.",
    detail:
      "Documents and drawings are produced not only to meet client needs, but to ensure reliability and ease of use for the life of the installation.",
  },
  {
    id: "system-design",
    index: "04",
    title: "System Design",
    summary:
      "Our systems make choices for you, and your ability to review the final results on your own lets you play with the numbers and reach a final plan quickly.",
    detail:
      "Power demand, storage sizing, envelope performance and automation levels are modelled together, so the options you compare are engineering options, not sales options.",
  },
  {
    id: "implementation",
    index: "05",
    title: "Implementation",
    summary:
      "Once rough and trim phase engineering documentation is complete, we install the infrastructure — conduit, low voltage wiring and enclosure.",
    detail:
      "We purchase all AV equipment and assemble it as appropriate in our office or at the job site. The length of this phase depends on the construction timeframe.",
  },
  {
    id: "service-support",
    index: "06",
    title: "Service & Support",
    summary:
      "A complete set of as-built documentation is delivered to every client at final project sign-off.",
    detail:
      "By delivering as-built documentation and programming source code to our clients, we ensure that the investment they have made into their home is protected and may be serviced for life with accuracy and diligence.",
  },
] as const;

export const audiences = [
  {
    title: "Owners",
    body: "Single point of accountability for envelope, power, controls and certification documentation.",
  },
  {
    title: "Designers",
    body: "Coordinated engineering that keeps the design intent intact through fabrication and installation.",
  },
  {
    title: "Contractors",
    body: "Factory-numbered panels, trained erection crews and on-site technical support for rapid construction.",
  },
] as const;

export const certifications = [
  {
    name: "LEED Certification",
    body: "Leadership in Energy and Environmental Design — a green building rating system developed by the U.S. Green Building Council to promote energy savings, water efficiency, reduced carbon emissions, reduced landfill waste, improved indoor air quality, protection of natural resources and responsible site selection. Spartan documents Design and Construction Phase credits and exhibits and makes the path to Silver, Gold and Platinum levels practical for the owner.",
  },
  {
    name: "ENERGY STAR",
    body: "A SIP envelope helps a home earn an ENERGY STAR rating, which can qualify the owner for an energy-efficient mortgage programme through the federal government.",
  },
  {
    name: "Third-Party Verification",
    body: "Earning points — and certification — requires verification by a designated third party. A LEED for Homes Provider or Green Rater confirms that the work has been carried out as documented. Certification is not a claim; it is an audit.",
  },
  {
    name: "Tax Credits and Incentives",
    body: "Homeowners may be eligible for federal tax credits for energy-efficient homes that achieve 50% energy savings over the 2003 International Energy Conservation Code, with at least one fifth of the savings from improved envelope insulation and air sealing. Commercial building owners may be eligible for a credit of up to $1.80 per square foot where a 50% heating, cooling, water heating and interior lighting saving is demonstrated against ASHRAE 90.1-2001. Partial credits are also available.",
  },
  {
    name: "Battery and Inverter Safety",
    body: "Supplied storage and conversion equipment is certified to IEC 62619, UL 1973, UN 38.3, UL 9540A, IEC 62477-1, IEC 61000-6-1/-3 and UL 1642 as applicable to each product.",
  },
] as const;

export const faqs = [
  {
    q: "What exactly does Spartan Buildings deliver?",
    a: "Four things under one contract: the engineering and documentation, the factory-built SIP building envelope, the energy and smart-systems equipment, and the certification documentation. We are a systems integration and technology consulting company — we specify, supply, coordinate and document, and we stay with the building after handover.",
  },
  {
    q: "How is a SIP building envelope different from stick framing?",
    a: "A SIP is a structural panel: an expanded polystyrene foam core bonded between two skins of oriented strand board. It contains the framing, the sheathing and the insulation in one factory-made component. Panels arrive pre-cut with lumber pre-installed, electrical wire chases, plumbing and openings pre-cut, and window and door bucks finished. There is no site-built cavity to fill, and far fewer joints for air to leak through.",
  },
  {
    q: "How much labour and waste does prefabrication actually save?",
    a: "According to a BASF study, structural insulated panels minimise framing labour by up to 55%. Factory prefabrication also allows roof, wall and floor panels to be installed without cutting, framing and trimming excess lumber, which can reduce jobsite material waste by up to two-thirds compared with dimensional lumber and conventional framing.",
  },
  {
    q: "Do SIPs meet building codes and fire requirements?",
    a: "Panels are bonded in the factory under strict quality control to make building-code-compliant panels. The International Building Code and International Residential Code require that foam plastic insulation be separated from the interior by an approved 15-minute thermal barrier — typically 1/2 inch gypsum wall board or an equivalent. The APA has reported that 23/32 inch western species plywood or OSB meets the 15-minute thermal barrier, and 15/32 inch plywood or OSB prescriptively meets it for roof assemblies. Always confirm the accepted material with your local building code or inspector.",
  },
  {
    q: "Can a SIP envelope survive hurricane conditions?",
    a: "SIP structures are more impact resistant than conventional framing, and a robust, correctly fastened envelope is an effective first line of defence in vulnerable areas. Panel thickness and connection design are engineered to the project's wind loads and exposure.",
  },
  {
    q: "Which power products does Spartan supply?",
    a: "Solar modules from 450 W to 720 W including bifacial dual-glass lines, LiFePO4 battery units from 5.12 kWh wall-mounted units to 51.2 kWh industrial cabinets and containerised commercial storage, 1500 W wind turbines, and off-grid, hybrid and high-voltage inverters. Specifications and models are listed on the product pages.",
  },
  {
    q: "Why lithium iron phosphate rather than lead-acid?",
    a: "LiFePO4 delivers a far longer cycle life — our supplied units are rated at 6,500 cycles at 90% depth of discharge — with no thermal runaway risk, a usable depth of discharge approaching the full capacity, and no maintenance. Lead-acid gives up usable capacity at high discharge rates, needs ventilation and topping up, and is replaced several times over the life of a lithium bank.",
  },
  {
    q: "Do you integrate wind with solar?",
    a: "Yes. Wind is the complementary resource to solar — it produces at night and in winter. The choice of inverter architecture matters: DC-coupled modular platforms such as Victron integrate wind natively and are field-proven in off-grid, mobile, military and marine duty, while AC-coupled utility-grade platforms such as SMA suit grid and hybrid sites and need external control for wind integration.",
  },
  {
    q: "How do I get pricing?",
    a: "Send us the site, the load profile and the timeline. We respond within 48 hours with a preliminary design, storage sizing, budgetary pricing and a component BOM. Project pricing is issued per configuration because mounting, autonomy and logistics vary by site.",
  },
  {
    q: "Where does Spartan operate?",
    a: "Spartan Buildings operates as part of the IPXCOM platform, with 25 years of mission-critical infrastructure delivery across 100 countries. Inquiries are handled by the IPXCOM engineering team in Houston, Texas.",
  },
] as const;

export const processSteps = [
  {
    n: "01",
    title: "Discovery",
    body: "Our architects and general contractor meet you and present a preliminary design of your needs — a 50,000 ft view.",
  },
  {
    n: "02",
    title: "Engagement",
    body: "Once you agree that is what you want, you make a progress payment and engage our architectural team.",
  },
  {
    n: "03",
    title: "Design",
    body: "Our architects finish your digital blueprint designs and 3D walkthrough views as progress payments are made, and we send your plans to the factory.",
  },
  {
    n: "04",
    title: "Fabrication",
    body: "The SIP factory finishes all the individual panels. They are numbered to coincide with the building plans, wrapped and shipped to your site.",
  },
  {
    n: "05",
    title: "Erection",
    body: "When the panels are on site, Spartan provides trained and certified building crews and on-the-ground technical support to complete rapid construction.",
  },
  {
    n: "06",
    title: "Handover",
    body: "As-built documentation and programming source code are delivered at final sign-off, so the building can be serviced for life.",
  },
] as const;

export const tenStepProcess = [
  "3D Architecture and Engineering Design",
  "Storm Windows",
  "Green Roofing",
  "SIP Building Envelope",
  "Ventilation and HVAC",
  "Net Zero Energy",
  "Home Automation",
  "Points for Lighting",
  "Landscape Design",
  "Interior Designers",
] as const;

export const stepZero = {
  id: "SP-Z0 · STEP ZERO",
  title: "Spartan Step Zero — free, and no cost to you",
  body: "Define the building envelope using smart software before anything is ordered or paid for. Submit your desired plan to Spartan and begin the Spartan LEED process: the envelope, the glazing, the services and the automation levels are modelled together, so you can see what the building will do before it is built.",
} as const;

export const sectors = [
  "Owner-occupied homes",
  "Multi-family and modular housing",
  "Smart schools and classrooms",
  "Smart agriculture and ag centres",
  "Data centres and executive offices",
  "Smart telemedicine facilities",
  "Modular low-cost housing",
  "Telecom and VSAT sites",
  "Oil, gas and remote field operations",
  "Humanitarian and rural electrification",
] as const;
