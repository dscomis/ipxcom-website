import { greenRoofingService, windowsService } from "./services2";

export type ServiceSpec = { label: string; value: string };

export type ServiceDetail = {
  slug: string;
  id: string;
  kicker: string;
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
  body: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  specs?: ServiceSpec[];
  related: { label: string; href: string }[];
};

export const services: ServiceDetail[] = [
  {
    slug: "sustainability-consulting",
    id: "SP-S1",
    kicker: "Compliance · Documentation · Performance",
    title: "Sustainability Consulting",
    lede: "We help owners and AEC teams comply with code-based sustainability requirements.",
    image: "/manus-storage/async-images/eqAzLooWVKBV6c8GFF3L2i/image-2.webp",
    imageAlt: "LEED-certified building with a planted green roof photographed at dusk",
    body: [
      {
        heading: "A go-to resource, comprehensive or itemised",
        paragraphs: [
          "Our team operates as a go-to resource providing comprehensive or itemised services for third-party certification programmes and troubleshooting challenging high-performance projects.",
          "That means we can take the whole compliance programme off an owner's desk, or step in on a single credit that is blocking a project — an envelope that will not meet its air-tightness target, a mechanical design that misses its energy model, or documentation that a reviewer has rejected.",
        ],
      },
      {
        heading: "Who we work for",
        paragraphs: [
          "Owners, designers and contractors — the three parties whose decisions determine whether a high-performance building performs as designed.",
          "We are a team of architects, earth scientists, engineers, environmentalists and former home builders committed to providing homeowners and builders with a new model to create sustainable, durable and healthier buildings.",
        ],
      },
      {
        heading: "What compliance actually requires",
        paragraphs: [
          "Code-based sustainability requirements are demonstrated, not asserted. Each requirement has an owner, a piece of evidence and a point in the construction sequence at which it must be captured.",
        ],
        bullets: [
          "Code and programme mapping against the project's jurisdiction and target rating",
          "Envelope performance strategy — insulation, air sealing and thermal bridging",
          "Energy modelling inputs coordinated with the mechanical design",
          "Construction-phase evidence collection, photographs and commissioning records",
          "Reviewer response management through to award",
        ],
      },
    ],
    specs: [
      { label: "Third-party programmes", value: "LEED, ENERGY STAR, green home certification" },
      { label: "Service modes", value: "Comprehensive programme or itemised credit support" },
      { label: "Phases covered", value: "Design, construction and closeout" },
      { label: "Troubleshooting", value: "High-performance projects failing their targets" },
    ],
    related: [
      { label: "LEED Certification", href: "/services/leed-certification" },
      { label: "SIP Building Envelope", href: "/services/sip-building-envelope" },
      { label: "Certifications", href: "/certifications" },
    ],
  },
  {
    slug: "leed-certification",
    id: "SP-S2",
    kicker: "Design Phase · Construction Phase · Award",
    title: "LEED Certification Consulting",
    lede: "We provide Design and Construction Phase documentation services to complete all credits and exhibits required to demonstrate compliance with LEED certification requirements.",
    image: "/manus-storage/async-images/eqAzLooWVKBV6c8GFF3L2i/image-2.webp",
    imageAlt: "Green roof and planted facade on a certified commercial building at dusk",
    body: [
      {
        heading: "What LEED is",
        paragraphs: [
          "LEED stands for Leadership in Energy and Environmental Design. It is a green building rating system that the U.S. Green Building Council developed to promote — and provide tools and guidelines for achieving — energy savings, water efficiency, reduction in carbon emissions, reduction in waste sent to landfills, improved indoor air quality, protection of natural resources, and the choice of environmentally and socially responsible sites for the construction of new buildings.",
          "There are LEED certification programmes for commercial buildings and public facilities, as well as a programme for residential buildings known as LEED for Homes. Achieving certification is an involved process that requires a home or building to earn a certain number of points, and there are four available levels of certification.",
        ],
      },
      {
        heading: "Silver, Gold and Platinum, made practical",
        paragraphs: [
          "Spartan Buildings will make the process easy to achieve, with the practical levels explained to the owner — Silver, Gold and Platinum levels of comfort and performance.",
          "Earning points — and certification — requires verification by a designated third party, so you cannot simply claim that you followed LEED guidelines and be certified. A LEED for Homes Provider or Green Rater must confirm that the work has been carried out as documented.",
        ],
      },
      {
        heading: "What we deliver",
        paragraphs: [
          "Design and Construction Phase documentation that completes every credit and exhibit the programme requires.",
        ],
        bullets: [
          "Credit strategy and points target set against the certification level",
          "Design Phase submittals, calculations and narratives",
          "Construction Phase evidence, photographs and product documentation",
          "Commissioning and envelope verification records",
          "Third-party verifier coordination and reviewer responses",
        ],
      },
      {
        heading: "What certification is worth",
        paragraphs: [
          "Whether or not you go through the process of getting certified, following LEED guidelines as you build a new home or renovate an existing property can mean significant energy and money savings. It also lessens the building's negative impact on the environment and creates a healthier space.",
          "If you do obtain LEED certification, that can mean good things for resale value and potential tax incentives.",
        ],
      },
    ],
    specs: [
      { label: "Rating system", value: "LEED for Homes and commercial programmes" },
      { label: "Certification levels", value: "Certified, Silver, Gold, Platinum" },
      { label: "Verification", value: "LEED for Homes Provider or Green Rater" },
      { label: "Spartan scope", value: "Design and Construction Phase documentation" },
    ],
    related: [
      { label: "Sustainability Consulting", href: "/services/sustainability-consulting" },
      { label: "Certifications", href: "/certifications" },
      { label: "Request a Quote", href: "/quote" },
    ],
  },
  {
    slug: "sip-building-envelope",
    id: "SP-S3",
    kicker: "Structural Insulated Panels · Rapid Build",
    title: "SIP Building Envelope",
    lede: "Ready-to-assemble structural insulated panels — factory-finished, numbered to your plans and erected by trained crews.",
    image: "/manus-storage/async-images/BDlGEmap6AfrPN3f319OPJ/image-2.webp",
    imageAlt: "Factory-finished structural insulated panels stacked on steel racks",
    body: [
      {
        heading: "What arrives on site",
        paragraphs: [
          "Structural insulated panels are prefabricated in a member quality-controlled facility. They arrive on your site pre-cut with all the lumber pre-installed, electrical wire chases, plumbing and openings pre-cut, and finished with window and door bucks.",
          "According to a BASF study, structural insulated panels minimise framing labour by up to 55%.",
        ],
      },
      {
        heading: "How a panel works",
        paragraphs: [
          "SIPs achieve their structural integrity with an I-beam effect: rigid sheets of oriented strand board act as the flanges of the I beam and a rigid plastic foam core acts as the web. The key to this performance is that the EPS core keeps the OSB skins from buckling by holding them in plane. The thicker the panel, the more load it carries and the greater its insulation value.",
          "SIPs are an evolution of stick construction. They use dimensional lumber for corner connections, plates, window and door framing point loads and sub-fascia, and they are sized to work with standard lumber — 2x4 through 2x12. Compared with stick framing, construction with SIPs eliminates many steps: the panel contains the framing, the sheathing and the insulation in a product assembled in one step.",
        ],
      },
      {
        heading: "Performance you can measure",
        paragraphs: [
          "When compared with buildings framed with dimensional lumber, SIPs cover greater surfaces with far fewer gaps in the walls and roofs, and offer owners better indoor air quality, smaller HVAC system requirements and superior indoor temperature control. SIP buildings stay cooler in summer and warmer in winter.",
        ],
        bullets: [
          "Superior R-values — one of the best measures of whole-wall energy efficiency was developed by Oak Ridge National Laboratory, and considers energy losses for structural members, corners, joints and around windows as well as the R-value of the insulation",
          "Up to two-thirds less jobsite waste than buildings constructed with dimensional lumber and framing materials",
          "Quieter interiors — the dense foam restricts sound transmission far more than conventional insulation",
          "Greater impact resistance and moisture control, which stops the transfer that causes rust and corrosion in solid core buildings",
          "Factory tolerances far more precise than wood framing, with panels fabricated under controlled conditions",
        ],
      },
      {
        heading: "Sustainability of the panel itself",
        paragraphs: [
          "SIPs elevate the social, economic and environmental responsibility of homes and buildings, making a significant contribution toward true sustainability. They are made from thick EPS foam cores sandwiched between OSB panel faces. The OSB is made from fast-growing trees and produced in a way that yields a large percentage from every tree. On nail-base panels the EPS foam core is made from partially recycled material, and all SIPs are 100% recyclable. Scrap EPS generated during manufacturing is recycled into new EPS products.",
          "Oriented strand board is manufactured from fast-growing, underutilised and often less expensive wood species grown in carefully managed forests. The production process uses small wood strands and highly automated machinery, making it a very efficient use of raw materials: about 85–90% of a log can be used to make high-quality structural panels, and the remainder — bark, saw trim and sawdust — can be converted into energy, pulp chips or bark dust.",
        ],
      },
      {
        heading: "Fire performance and code",
        paragraphs: [
          "The International Building Code and International Residential Code specify that SIPs shall only be used on buildings of combustible construction (Type V), and that any foam plastic insulation must be separated from the interior of the building by an approved 15-minute thermal barrier consisting of 1/2 inch gypsum wall board or an equivalent.",
          "The APA has reported that 23/32 inch western species plywood or OSB meets the 15-minute thermal barrier requirement, and that 15/32 inch plywood or OSB prescriptively meets it for roof assemblies. Other materials such as tongue-and-groove decking may also qualify. Before proceeding, consult your local building code or inspector — the final decision on materials not specifically listed in the code is usually made case by case within each jurisdiction.",
        ],
      },
      {
        heading: "Strength, storms and hurricane survivability",
        paragraphs: [
          "Spartan's objective is to raise the quality of the building you want — through automation, LEED standards and hurricane survivability. A SIP envelope is a continuous, fastened structural assembly rather than a series of separately braced walls, which is why it performs so well under wind and impact loading.",
          "Panels are bonded in the factory under strict quality control to make building-code-compliant panels, and panel thickness and connection design are engineered to the project's wind loads and exposure. Because the skin is a full sheet of oriented strand board rather than individual boards, the sheathing is continuous across the panel and the fastening pattern is uniform — the assembly resists racking and impact far more effectively than dimensional lumber framing.",
          "In practice, a robust, correctly fastened envelope is the building's first line of defence in hurricane-prone and high-wind areas, and it can be detailed to meet the impact requirements of the specific compliance zone for the project.",
        ],
        bullets: [
          "Panel thickness and connection design engineered to the project's wind loads and exposure",
          "Continuous OSB skins and a uniform fastening pattern, with far fewer joints than stick framing",
          "Greater impact resistance than conventional framing",
          "Panels bonded under factory quality control to make building-code-compliant panels",
          "Can be detailed to meet the impact requirements of the project's compliance zone",
        ],
      },
      {
        heading: "Erection",
        paragraphs: [
          "Switching from stick-built to SIP is a relatively easy process that requires only a few changes. Many standard carpentry tools are still used. Power lifting equipment is required, as a SIP can weigh up to 800 pounds, and SIPs use special fasteners and foam recessing equipment if field modifications are required.",
          "To aid in learning the process, Spartan Buildings SIP Services offers on-site installation crew training, or can provide contacts for expert and cost-effective SIP erection.",
        ],
      },
    ],
    specs: [
      { label: "Panel construction", value: "EPS foam core bonded between OSB skins" },
      { label: "Factory delivery", value: "Pre-cut, lumber pre-installed, chases and openings cut, bucks fitted" },
      { label: "Framing labour", value: "Reduced by up to 55% (BASF study)" },
      { label: "Jobsite waste", value: "Up to two-thirds less than dimensional lumber framing" },
      { label: "Whole-wall testing", value: "Method developed by Oak Ridge National Laboratory" },
      { label: "Panel weight", value: "Up to 800 lb — power lifting equipment required" },
      { label: "Recyclability", value: "100% recyclable; scrap EPS returned to new EPS products" },
      { label: "Thermal barrier", value: "15-minute barrier required by IBC / IRC" },
      { label: "Wind and storm", value: "Panel thickness and connections engineered to project wind loads and exposure" },
      { label: "Impact resistance", value: "Greater than conventional framing; hurricane survivability is a core design objective" },
      { label: "Clear spans", value: "Up to 100 ft wide and 24 ft tall" },
    ],
    related: [
      { label: "Process", href: "/process" },
      { label: "3D Architecture", href: "/services/3d-architecture" },
      { label: "Certifications", href: "/certifications" },
    ],
  },
  {
    slug: "smart-buildings",
    id: "SP-S4",
    kicker: "Automation · Integration · Operational Data",
    title: "Smart Buildings",
    lede: "We integrate the fundamental components of building technologies into graduated automation levels.",
    image: "/manus-storage/async-images/BDlGEmap6AfrPN3f319OPJ/image-3.webp",
    imageAlt: "Building management dashboards displayed across a dark control room",
    body: [
      {
        heading: "Useful services, not gadgets",
        paragraphs: [
          "Smart buildings deliver useful building services that make occupants productive — light and illumination, thermal comfort, air quality, physical security, water efficiency and energy conservation.",
          "The best part is that building owners achieve these comfort and efficiency outcomes at the lowest cost and environmental impact over the building lifecycle. Reaching that vision requires adding intelligence from the beginning of the design phase, via the integrative process, through to the end of the building's useful life.",
        ],
      },
      {
        heading: "Integration is the whole point",
        paragraphs: [
          "Smart buildings use wireless and automation technology to connect subsystems which typically operate independently, so that these systems can share information and optimise total building performance.",
          "A smart building can be considered an integrated system of interconnected building subsystems — compared to the internet of things, which connects computers and appliances into one larger super-network. In a smart building, the integration of systems such as lights, HVAC, solar and battery utilisation reduces operating costs.",
        ],
      },
      {
        heading: "Measured against the world",
        paragraphs: [
          "Smart buildings look beyond the equipment within their four walls and allow building operators and occupants to control and monitor the facility and compare its operations with online databases of similar-sized buildings worldwide. LEED certification requires this type of detailed results reporting.",
        ],
      },
      {
        heading: "Where we deploy it",
        paragraphs: [
          "Spartan has integrated smart buildings across the sectors where energy performance and operational visibility matter most.",
        ],
        bullets: [
          "Smart schools — business incubation and classroom environments",
          "Smart agriculture — energy-efficient ag centres that roll out farming solutions",
          "Data centres and executive offices — the IT environment",
          "Smart telemedicine — improved healthcare services, delivering visits anytime and anywhere",
          "Modular low-cost housing — accelerating deployment schedules and lowering total cost of ownership",
        ],
      },
      {
        heading: "Graduated automation",
        paragraphs: [
          "Automation is delivered in levels rather than as a single switch. A building can start with monitoring and metering, add lighting and thermal control, then move to full subsystem integration and net zero energy operation as the owner's budget and operating model allow.",
        ],
      },
    ],
    specs: [
      { label: "Systems integrated", value: "Lighting, HVAC, solar, battery storage, security, water" },
      { label: "Automation model", value: "Graduated levels from monitoring to full integration" },
      { label: "Connectivity", value: "Wireless and wired subsystems sharing operational data" },
      { label: "Benchmarking", value: "Comparison against similar buildings worldwide" },
      { label: "Certification link", value: "Operational data supports LEED results reporting" },
    ],
    related: [
      { label: "Battery Units", href: "/products/battery-units" },
      { label: "Solar Panels", href: "/products/solar-panels" },
      { label: "Sustainability Consulting", href: "/services/sustainability-consulting" },
    ],
  },
  {
    slug: "3d-architecture",
    id: "SP-S5",
    kicker: "SketchUp · AutoCAD · Lumion 3D",
    title: "3D Architecture & Engineering Design",
    lede: "Standard building techniques combined with advanced 3D models and architectural visualisations that define all aspects of the building.",
    image: "/manus-storage/async-images/BDlGEmap6AfrPN3f319OPJ/image-4.webp",
    imageAlt: "Architectural workstation displaying a photorealistic 3D building rendering",
    body: [
      {
        heading: "Design it before you build it",
        paragraphs: [
          "Spartan building consultants use modern 3D rendering software specifically chosen to help our customers and our architects quickly design and visualise the building's outcome before a nail is driven.",
          "Our experts use SketchUp and AutoCAD to lay out the project, then Lumion 3D to model and bring your green building design to life.",
        ],
      },
      {
        heading: "Walk through the building first",
        paragraphs: [
          "Our architects use Lumion to convey the beauty of your design by unveiling it in its full, detail-rich context. The idea is to reduce the effort needed to create beautiful, compelling renders — so you work in an intuitive, stress-free environment that streamlines the process of creating the final green building envelope that makes up your LEED-certified outcome.",
          "If you already have an architectural design and wish to execute it, our Lumion 3D models fit perfectly into your plans, allowing us to develop breathtaking walk-through rendering views of your building.",
        ],
      },
      {
        heading: "Interoperable by design",
        paragraphs: [
          "Lumion is compatible with all CAD and 3D modelling software programmes, and this seamless interoperability with virtually any CAD package allows fast design iterations and model changes.",
        ],
        bullets: [
          "SketchUp — concept massing and rapid layout",
          "AutoCAD — construction drawings and coordination",
          "Lumion 3D — photorealistic renders and walk-through views",
          "Model-derived shop drawings that feed the SIP factory directly",
        ],
      },
      {
        heading: "From model to factory",
        paragraphs: [
          "The SIP fabrication process begins with a CAD drawing of the building. CAD drawings are converted into shop drawings that can be plugged directly into the SIP factory fabrication machine, or used to measure and cut panels by hand. Chases or channels for electrical wiring are cut or formed into the foam core, and the core is recessed around the edges to accept connection splines or dimensional lumber.",
          "By fabricating under factory-controlled conditions, SIPs achieve tolerances far more precise than wood framing — which is why the model has to be right.",
        ],
      },
    ],
    specs: [
      { label: "Software", value: "SketchUp, AutoCAD, Lumion 3D" },
      { label: "Deliverables", value: "3D models, renders, walk-through views, construction drawings" },
      { label: "Interoperability", value: "Compatible with all CAD and 3D modelling software" },
      { label: "Factory output", value: "Shop drawings feeding SIP fabrication" },
      { label: "Clear spans", value: "Larger clear spans up to 100 ft wide and 24 ft tall" },
    ],
    related: [
      { label: "SIP Building Envelope", href: "/services/sip-building-envelope" },
      { label: "Process", href: "/process" },
      { label: "Request a Quote", href: "/quote" },
    ],
  },
];

export const allServices: ServiceDetail[] = [...services, greenRoofingService, windowsService];

export const serviceBySlug = (slug: string) =>
  allServices.find((s) => s.slug === slug);
