export type LeedCategory = {
  code: string;
  title: string;
  headline: string;
  intro: string;
  paragraphs: string[];
  bullets?: string[];
};

export const leedIntro = [
  "Projects pursuing LEED certification earn points for green building strategies across several categories. Based on the number of points achieved, a project earns one of four LEED rating levels: Certified, Silver, Gold or Platinum.",
  "Using Spartan to build a SIP building structure earns points in the categories below — because the performance the credits are measuring is built into the envelope, the glazing, the lighting and the controls from the start, rather than added afterwards.",
];

export const leedCategories: LeedCategory[] = [
  {
    code: "LEED-01",
    title: "Building Envelope",
    headline: "SIP building advantages",
    intro:
      "SIPs are the key to energy-efficient building. This is why architects and builders use them.",
    paragraphs: [
      "A SIP structure replaces the cavity wall: the insulation is continuous, the joints are few and the airtightness is inherent to the panel rather than dependent on site labour.",
    ],
    bullets: [
      "SIP buildings use approximately half the energy of conventional buildings",
      "SIPs can be used for virtually any building design, and are particularly useful when open designs with long roof spans are desired",
      "SIPs can be erected three times faster than conventional building",
      "SIPs are an engineered product that can be designed to meet the required loads, and are inherently stronger than conventional framing",
      "Owners report less interior noise, fewer drafts and more consistent interior temperatures because of the continuous foam core inside every SIP",
      "Because of their inherent airtightness, SIPs make control of indoor air quality possible — incoming air can be filtered and stale air expelled in a controlled manner",
      "SIP buildings may be insured for less, specifically in high-wind areas, because of their superior strength",
      "Building with SIPs helps earn LEED points",
    ],
  },
  {
    code: "LEED-02",
    title: "Windows & Doors",
    headline: "Thermal performance, impact resistance and daylight",
    intro:
      "Energy-efficient window technologies and design for maximum service life of the installation play an essential part in ensuring the sustainability of windows.",
    paragraphs: [
      "The best strategy for durability is to employ good design practices that ensure the maximum service life of the installation. Energy efficiency is maximised with low-E coatings, low-conductance frames and other technologies that improve the thermal efficiency of the window system. Windows built by manufacturers rather than on site can be designated as qualifying for ENERGY STAR, the government-backed programme that promotes energy efficiency.",
      "Spartan supplies high-performing windows and doors that conserve energy, increase thermal performance and reduce noise. The source of nearly 48% of the world's greenhouse gas emissions is buildings — windows and doors are key to dramatically increasing energy efficiency and decreasing wasted energy. SIP buildings can be designed to take the best window glass and install it into SIP walls easily, custom made from the factory.",
    ],
    bullets: [
      "Impact windows — hurricane-rated glazing built to resist the impact of flying debris, which with the correct approval for the specific zone can eliminate the need for additional window or door coverings",
      "Intruder resistance — a would-be intruder would need special equipment and considerable effort to gain access",
      "Noise reduction — outdoor sound transmittance is reduced for a quieter interior",
      "Solar control and passive low-E glass — a microscopically thin transparent coating reflects exterior heat in warm temperatures and holds heat in during cold temperatures",
      "Extended HVAC life, added home value, improved security and better curb appeal",
    ],
  },
  {
    code: "LEED-03",
    title: "Lighting",
    headline: "23 points in the rating system",
    intro:
      "As a primary building system, lighting has a critical role to play in sustainable buildings.",
    paragraphs: [
      "Sustainable lighting encompasses the satisfaction of the lighting system's design intent for the lowest life-cycle environmental impact. It has also become associated with quality lighting practices that do not directly save energy but relate to occupant satisfaction, such as providing access to daylight and views.",
      "Lighting relates directly to 23 points in the Green Building Design & Construction rating system, most of them tied to energy savings compared against ASHRAE 90.1-2007.",
    ],
    bullets: [
      "Indoor fixtures should be energy-efficient — the baseline rating is an ENERGY STAR rating of 69",
      "LEED offers credit for lights with a luminance of less than 2,500 candelas per square metre, controlling glare and light pollution",
      "All lighting in shared spaces must have a mid-level or dimming option",
      "Turning off lights is controlled easily by motion activation as part of the automation system, and results in money savings",
      "Recessed LED lighting makes a room look larger and more open, including through wall washing",
      "Outdoor lighting — according to the International Dark-Sky Association, at least 10% of all outdoor lighting creates light pollution, so LEED incorporates credits to reduce light trespass, improve nighttime visibility and reduce the impact on nocturnal ecology",
    ],
  },
  {
    code: "LEED-04",
    title: "Automated Shading & Dimming",
    headline: "Daylight without glare",
    intro:
      "Designing with daylight is a double-edged sword: useful daylight regulates circadian rhythms and improves mood, satisfaction and how quickly people learn and heal — but glare causes discomfort and damages productivity.",
    paragraphs: [
      "Studies such as Measuring the Daylighting Impact of Automated and Manually Operated Shades, funded through the California Emerging Technologies Coordinating Council, concluded that the unpredictable control of manual shades — and the likelihood that shades are pulled down even when diffuse ambient daylight exists — undermines the original intent of the design and diminishes the positive impact useful daylight can have in a space.",
      "The intent of this optimisation credit is to encourage automated shading systems, so the interior is protected from glare when direct and overly intense daylight conditions exist, and usable daylight is admitted whenever it is available.",
    ],
    bullets: [
      "The credit requires the lighting system to dim or switch off when a space is unoccupied or when sufficient daylight is available",
      "Automated shading maximises usable daylight, so the potential energy savings are significant",
      "Coordinating electric light and daylight in a space with automated shading can reduce daytime lighting energy use by 65% or more",
    ],
  },
  {
    code: "LEED-05",
    title: "Innovative Plumbing",
    headline: "Water efficiency without giving anything up",
    intro:
      "Part of Spartan's mission has been to look for the greenest building products available and to share that knowledge, to build more livable, more efficient and healthier buildings.",
    paragraphs: [
      "People like a clean flush and a long shower, but water is getting scarcer. Selecting the right building products can meet both needs: a toilet that does not make you think, a urinal that does not smell, a faucet that wets your hands rather than bouncing water off them, and a hot, luxurious shower.",
      "Plumbing fixtures and accessories have come a long way. Even as some project teams continue to install ultra-luxurious, ultra-wasteful baths, it is now more common to see efficient, easy choices that satisfy both first-world sensibilities and sustainability objectives.",
    ],
  },
  {
    code: "LEED-06",
    title: "Landscape",
    headline: "Site, water and habitat",
    intro:
      "LEED Landscape Certification verifies that a building was designed and built using strategies friendly to the environment and to human health — including sustainable site development, water savings, natural pest control, responsible materials selection and outdoor environmental quality.",
    paragraphs: [
      "Use less water, and less turf means less mowing: removing turf reduces emissions from gas mowers, blowers and weed whackers, and is a huge step in reducing a property's carbon footprint. Native plants love living on your property — they need less care and less water, resist disease and pests naturally, and provide berries, nuts and seeds for animals and nectar for hummingbirds and insects.",
      "Managing stormwater runoff is a key element of LEED landscaping. One way to prevent excess water on a property is to capture it, then reuse it: commercial properties such as apartment buildings, shopping centres and office buildings, with their large flat roofs, are well suited to rainwater harvesting. When rain falls onto a roof, a system of gutters and pipes channels it into storage — then it is used to flush toilets, do laundry, water the property and wash vehicles.",
    ],
  },
  {
    code: "LEED-07",
    title: "Automation Systems",
    headline: "Where the credits are actually earned",
    intro:
      "Every one of the credits above depends on a control system that keeps performing after commissioning.",
    paragraphs: [
      "Shading and dimming, lighting schedules, HVAC staging, water metering and the reporting that LEED requires all sit on the same automation platform. This is why Spartan treats smart building integration as a design-phase decision, not an afterthought — the credits, the comfort and the operating cost all follow from it.",
    ],
  },
];

export const leedLevels = [
  { level: "Certified", note: "The base award, earned by meeting the prerequisite and minimum point thresholds." },
  { level: "Silver", note: "Achieved with a moderate additional point count across the categories." },
  { level: "Gold", note: "Requires strong performance across energy, water, materials and indoor environmental quality." },
  { level: "Platinum", note: "The highest level, requiring exemplary performance across the rating system." },
];
