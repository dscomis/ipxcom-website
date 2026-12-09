export type Spec = { label: string; value: string };

export type ProductLine = {
  code: string;
  name: string;
  headline: string;
  summary: string;
  specs: Spec[];
  tags?: string[];
};

/* ------------------------------------------------------------------
   Solar panels — supplied module lines
   ------------------------------------------------------------------ */
export const panelLines: ProductLine[] = [
  {
    code: "PV-01",
    name: "Sunpal SP700M-66H",
    headline: "700 W",
    summary:
      "N-type TOPCon HJT bifacial dual-glass module. The 2025–2026 commercial standard for ground mounts, rooftops and remote compound arrays.",
    specs: [
      { label: "Rated power", value: "700 W" },
      { label: "Weight", value: "37.8 kg" },
      { label: "Dimensions", value: "2384 × 1303 × 33 mm" },
      { label: "Construction", value: "Bifacial dual glass, TOPCon HJT" },
      { label: "Warranty", value: "25 years" },
    ],
    tags: ["Bifacial", "Dual glass", "25-year warranty"],
  },
  {
    code: "PV-02",
    name: "Sunpal SP720M-66H",
    headline: "720 W",
    summary:
      "The high-output variant of the same bifacial dual-glass platform, for projects where land or roof area is the binding constraint.",
    specs: [
      { label: "Rated power", value: "720 W" },
      { label: "Weight", value: "37.8 kg" },
      { label: "Dimensions", value: "2384 × 1303 × 33 mm" },
      { label: "Construction", value: "Bifacial dual glass, TOPCon HJT" },
      { label: "Warranty", value: "25 years" },
    ],
    tags: ["Bifacial", "Dual glass", "25-year warranty"],
  },
  {
    code: "PV-03",
    name: "Bifacial dual-glass module",
    headline: "590–610 W",
    summary:
      "Dual-glass bifacial module line covering the 590–610 W band, for commercial rooftop and utility arrays where rear-side gain is available.",
    specs: [
      { label: "Rated power", value: "590–610 W" },
      { label: "Construction", value: "Bifacial, dual glass" },
      { label: "Application", value: "Commercial rooftop and utility-scale arrays" },
      { label: "Mounting", value: "Metal roof, flat concrete or tile-roof systems" },
    ],
    tags: ["Bifacial", "Dual glass"],
  },
  {
    code: "PV-04",
    name: "Vertex — Trina Solar",
    headline: "505 W",
    summary:
      "Monofacial module from a tier-one manufacturer, used where rear-side irradiance is limited or where roof loading is constrained.",
    specs: [
      { label: "Rated power", value: "505 W" },
      { label: "Manufacturer", value: "Trina Solar" },
      { label: "Certification", value: "IEC 61215, IEC 61730, ISO 9001 / 14001 / 45001" },
      { label: "Application", value: "Residential and commercial rooftops" },
    ],
  },
  {
    code: "PV-05",
    name: "BiHiKu6 / TOPHiKu6 — Canadian Solar",
    headline: "450 W",
    summary:
      "Half-cut cell module with a double-glass structure and a strong frame, engineered for commercial and utility-scale projects in harsh conditions.",
    specs: [
      { label: "Rated power", value: "450 W" },
      { label: "Panel efficiency", value: "22.0%" },
      { label: "Dimensions", value: '70.9" × 44.6" × 1.38" (35 mm)' },
      { label: "Weight", value: "50.7 lb" },
      { label: "Construction", value: "Double glass, half-cut cells" },
    ],
    tags: ["Half-cut cells", "Double glass"],
  },
  {
    code: "PV-06",
    name: "Bifacial module — Boviet",
    headline: "445 W",
    summary:
      "Bifacial module used in our hybrid home and mini-split kits, where energy harvesting from both faces improves year-round yield.",
    specs: [
      { label: "Rated power", value: "445 W" },
      { label: "Construction", value: "Bifacial" },
      { label: "Application", value: "Hybrid home systems and off-grid kits" },
    ],
  },
  {
    code: "PV-07",
    name: "Amersco BSP40-12",
    headline: "Industrial",
    summary:
      "Industrial SCADA-grade panel designed for telecom, oilfield and harsh environments — the panel we deploy on remote oilfield and VSAT sites.",
    specs: [
      { label: "Type", value: "Industrial SCADA-grade panel" },
      { label: "Frame", value: "Thick aluminium frame with reinforced glass" },
      { label: "Used in", value: "RTU, SCADA and telecom systems" },
      { label: "Field life", value: "Designed for years of service in the field" },
    ],
    tags: ["RTU / SCADA", "Telecom", "Harsh environments"],
  },
];

export const panelPricingNote =
  "Modules are supplied against project configuration. Indicative market context for the 450 W class: $154–$200 per panel retail in the USA (approximately $0.34–$0.44 per watt), $0.28–$0.36 per watt in pallet quantities of 31–36 panels, and $0.18–$0.26 per watt ($80–$115 per panel) at factory-direct container volume. Ask us for current pricing on the 700 W and 720 W lines.";

/* ------------------------------------------------------------------
   Battery units — supplied storage lines
   ------------------------------------------------------------------ */
export const batteryCabinets = [
  { modules: "4", capacity: "100 Ah", energy: "20.48 kWh", size: "548 × 584 × 1500 mm", weight: "235 kg", voltage: "204.8 V" },
  { modules: "6", capacity: "100 Ah", energy: "30.72 kWh", size: "548 × 584 × 1500 mm", weight: "394 kg", voltage: "307.2 V" },
  { modules: "8", capacity: "100 Ah", energy: "40.96 kWh", size: "548 × 584 × 1950 mm", weight: "425 kg", voltage: "409.6 V" },
  { modules: "10", capacity: "100 Ah", energy: "51.2 kWh", size: "548 × 584 × 2300 mm", weight: "510 kg", voltage: "512 V" },
];

export const batteryCabinetSpecs: Spec[] = [
  { label: "Battery type", value: "LFP (lithium iron phosphate)" },
  { label: "Standard charge current", value: "0.5C" },
  { label: "Standard discharge current", value: "1C" },
  { label: "Cycle life", value: "≥ 6,500 cycles at 90% DOD, 25°C" },
  { label: "Operating voltage range", value: "160–584 V" },
  { label: "IP protection", value: "IP 21" },
  { label: "Installation", value: "Cabinet holding" },
  { label: "Charging temperature", value: "0–60°C" },
  { label: "Discharge temperature", value: "−30–60°C" },
  {
    label: "BMS monitoring",
    value:
      "SOC, system voltage, current, cell voltage, cell temperature, PCBA temperature measurement",
  },
  { label: "Communication port", value: "RS485 / CAN" },
];

export const batteryWallUnits = [
  { model: "51.2 V / 100 Ah", energy: "5.12 kWh" },
  { model: "51.2 V / 200 Ah", energy: "10.24 kWh" },
  { model: "51.2 V / 280 Ah", energy: "14.34 kWh" },
  { model: "51.2 V / 314 Ah", energy: "16.08 kWh" },
];

export const batteryFormats = [
  {
    code: "BT-01",
    name: "Low-voltage stackable",
    range: "5–15 kWh class (5.12–16.08 kWh models)",
    body: "Stackable LiFePO4 units with an integrated BMS for solar systems, UPS and telecom duty. Supplied with an LCD screen.",
  },
  {
    code: "BT-02",
    name: "High-voltage wall mount",
    range: "5–15 kWh class (5.12–16.08 kWh models)",
    body: "Wall-mounted LiFePO4 battery with BMS for solar systems, UPS and telecom duty. Available with or without an LCD screen.",
  },
  {
    code: "BT-03",
    name: "Low-voltage wall mount",
    range: "2.56–10 kWh",
    body: "Compact wall-mounted unit for residential backup, load shifting and small hybrid systems.",
  },
  {
    code: "BT-04",
    name: "Modular wall unit",
    range: "4.8–10 kWh",
    body: "Modular wall unit with the same BMS platform, for installations where capacity is added over time.",
  },
];

export const batteryBmsFeatures = [
  "Long life and safety — 6,500 cycles with BMS, using high-quality prismatic battery cells",
  "Backup protection — automatic switching between power sources when the grid fails",
  "Intelligent — a wire-connect smart BMS that manages power output effectively",
  "Plug in and play — modular construction, easy to install and set up",
  "Compatibility — compatible with most of the available mainstream inverters",
  "Safety cert — certified to IEC 62619, UL 1973, UN 38.3, UL 9540A, IEC 62477-1, IEC 61000-6-1/-3 and UL 1642",
];

export const batteryCommercial = [
  { code: "BT-C1", name: "Outdoor cabinet ESS", capacity: "50 kW / 100 kWh", body: "All-in-one outdoor cabinet for PV, backup and peak shaving." },
  { code: "BT-C2", name: "Outdoor cabinet ESS", capacity: "100 kW / 215 kWh", body: "Solar battery storage system, outdoor cabinet, all in one." },
  { code: "BT-C3", name: "Liquid-cooled outdoor ESS", capacity: "125 kW / 261 kWh", body: "Liquid-cooled outdoor unit for commercial and industrial battery backup and peak shaving." },
  { code: "BT-C4", name: "Modular container ESS", capacity: "500 kW / 1,075 kWh", body: "20 ft modular container energy storage for commercial and industrial use." },
  { code: "BT-C5", name: "Container ESS", capacity: "1 MW / 2.15 MWh", body: "40 ft container energy storage for solar plus grid integration and industrial backup." },
];

export const batteryAdvantages = [
  { title: "Flexible capacity", body: "From 5 kWh to 2 MWh — for load balancing, emergency power or integration with PV systems." },
  { title: "All-in-one design", body: "Battery modules, BMS, inverter and EMS integrated in a compact, easy-to-deploy format." },
  { title: "Advanced safety", body: "Intelligent thermal management, fire suppression and multi-layered protection." },
  { title: "High compatibility", body: "Hybrid systems and multiple energy sources, with seamless PV-ESS integration and grid interaction." },
];

export const lithiumVsLeadAcid = [
  { aspect: "Usable depth of discharge", lithium: "Up to 90% DOD with full BMS protection", lead: "Roughly half the nameplate capacity before cycle life collapses" },
  { aspect: "Cycle life", lithium: "6,500 cycles at 90% DOD, 25°C", lead: "Typically 300–1,500 cycles depending on depth of discharge" },
  { aspect: "Maintenance", lithium: "None — sealed, no topping up, no ventilation required", lead: "Regular watering, ventilation and terminal maintenance" },
  { aspect: "Thermal behaviour", lithium: "LiFePO4 chemistry with no thermal runaway risk", lead: "Gassing during charging; requires a ventilated enclosure" },
  { aspect: "Weight and footprint", lithium: "A wall-mounted 5.12 kWh unit replaces a much larger lead-acid bank", lead: "Heavy, bulky and floor-standing" },
  { aspect: "Lifetime cost", lithium: "One bank across the life of the system", lead: "Replaced several times over the same period" },
];

/* ------------------------------------------------------------------
   Wind
   ------------------------------------------------------------------ */
export const windProducts = [
  {
    code: "WT-01",
    name: "FLYT 1500 W 48 V",
    headline: "1500 W · Horizontal axis",
    summary:
      "The FLYT 1500 W 48 V wind turbine offers an efficient and durable way to generate renewable energy at home. Its patented permanent-magnet generator design reduces torque for smoother performance, while the horizontal five-blade setup provides stable output even in variable winds.",
    bullets: [
      "Patented permanent-magnet generator with reduced torque",
      "Horizontal five-blade rotor for stable output in variable wind",
      "Quiet operation reported by owners in field use",
      "Low maintenance — appealing for owners reducing grid dependence",
      "48 V output compatible with DC-coupled battery systems",
    ],
  },
  {
    code: "WT-02",
    name: "Freedom Wind Turbine Kit",
    headline: "1500 W · Vertical axis",
    summary:
      "The Freedom Wind Turbine Kit is an efficient way to supplement or power an off-grid energy system. Its durable carbon-fibre or aluminium blades and high-output permanent-magnet generator provide reliable performance even in variable wind conditions.",
    bullets: [
      "Vertical-axis rotor — compact and low noise",
      "Carbon-fibre or aluminium blades",
      "High-output permanent-magnet generator",
      "Solid companion to a solar array, or standalone renewable source",
      "Suited to homes and small off-grid systems",
    ],
  },
];

export const inverterPhilosophy = [
  {
    brand: "SMA",
    style: "AC-coupled systems",
    bestFor: "Grid + hybrid systems",
    wind: "Needs external control for wind integration",
    reliability: "Utility-grade",
    flexibility: "Medium",
  },
  {
    brand: "Victron",
    style: "DC-coupled modular systems",
    bestFor: "Off-grid, mobile, wind + solar",
    wind: "Native integration flexibility",
    reliability: "Field-proven (military / marine)",
    flexibility: "Very high — best in class",
  },
];

/* ------------------------------------------------------------------
   Inverters
   ------------------------------------------------------------------ */
export const inverters: ProductLine[] = [
  {
    code: "INV-01",
    name: "Sunpal off-grid inverter",
    headline: "48 V / 5 kW",
    summary: "Off-grid inverter with a single MPPT, parallelable across one to six units.",
    specs: [
      { label: "Rated output", value: "48 V / 5 kW" },
      { label: "Output voltage", value: "230 Vac, single or three-phase when in parallel" },
      { label: "MPPT trackers", value: "1" },
      { label: "Parallel units", value: "1–6" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    code: "INV-02",
    name: "Sunpal off-grid inverter",
    headline: "48 V / 6 kW",
    summary: "Higher-output off-grid inverter with two MPPT trackers for split arrays.",
    specs: [
      { label: "Rated output", value: "48 V / 6 kW" },
      { label: "Output voltage", value: "230 Vac, single or three-phase when in parallel" },
      { label: "MPPT trackers", value: "2" },
      { label: "Parallel units", value: "1–6" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    code: "INV-03",
    name: "Sunpal off-grid inverter",
    headline: "48 V / 8–10 kW",
    summary: "Larger off-grid platform for whole-building and small commercial loads.",
    specs: [
      { label: "Rated output", value: "48 V / 8 kW and 48 V / 10 kW" },
      { label: "Output voltage", value: "230 Vac, single or three-phase when in parallel" },
      { label: "MPPT trackers", value: "2" },
      { label: "Parallel units", value: "1–6" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    code: "INV-04",
    name: "Sunpal hybrid inverter",
    headline: "IP65 · 5–6 kW",
    summary: "Weatherproof hybrid inverter for solar, battery and grid, with parallel support.",
    specs: [
      { label: "Rated output", value: "48 V / 5 kW and 48 V / 6 kW" },
      { label: "Protection", value: "IP65" },
      { label: "Parallel support", value: "Yes — maximum 6 units AC" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    code: "INV-05",
    name: "Sunpal hybrid inverter",
    headline: "IP65 · 10–12 kW",
    summary: "High-capacity hybrid inverter for larger homes, camps and commercial loads.",
    specs: [
      { label: "Rated output", value: "48 V / 10 kW and 48 V / 12 kW" },
      { label: "Protection", value: "IP65" },
      { label: "Parallel support", value: "Yes — maximum 6 units AC" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    code: "INV-06",
    name: "Deye hybrid inverter — low voltage",
    headline: "IP65 · 48 V / 5 kW",
    summary: "Field-proven low-voltage hybrid platform with wide parallel capability.",
    specs: [
      { label: "Rated output", value: "48 V / 5 kW" },
      { label: "Protection", value: "IP65" },
      { label: "Parallel support", value: "Yes — maximum 10 units AC" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    code: "INV-07",
    name: "Deye hybrid inverter — high voltage",
    headline: "IP65 · 160–700 V / 25 kW",
    summary: "High-voltage hybrid inverter for commercial arrays and containerised storage.",
    specs: [
      { label: "Rated output", value: "160–700 V / 25 kW high voltage" },
      { label: "Protection", value: "IP65" },
      { label: "Parallel support", value: "Yes — maximum 10 units AC" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    code: "INV-08",
    name: "EG4 12kPV hybrid bundle",
    headline: "12 kW · All-in-one",
    summary:
      "An all-in-one energy solution for homeowners seeking off-grid or hybrid solar capability, with seamless integration with EG4 lithium Powerwall batteries.",
    specs: [
      { label: "Inverter", value: "EG4 12kPV hybrid" },
      { label: "Storage", value: "EG4 lithium Powerwall batteries" },
      { label: "Modes", value: "Grid-tied and off-grid" },
      { label: "Monitoring", value: "Integrated monitoring interface" },
    ],
  },
  {
    code: "INV-09",
    name: "EG4 18kPV high-capacity hybrid kit",
    headline: "12 kW inverter · 4 × 48 V 100 Ah",
    summary:
      "A turnkey solar-plus-storage kit combining the EG4 18kPV inverter with four 48 V 100 Ah LiFePO4 server-rack batteries, designed for flexible expansion and reliable split-phase power.",
    specs: [
      { label: "Inverter", value: "EG4 18kPV" },
      { label: "Batteries", value: "4 × 48 V 100 Ah LiFePO4 server rack" },
      { label: "Battery options", value: "LifePower4 V2 or Rich Solar Alpha 5 PRO" },
      { label: "Output", value: "Split-phase, expandable" },
      { label: "Application", value: "Off-grid or hybrid home energy systems" },
    ],
  },
  {
    code: "INV-10",
    name: "EG4 12k hybrid solar mini-split kit",
    headline: "12k · R32 refrigerant",
    summary:
      "A hybrid solar-powered mini-split kit paired with bifacial panels, designed for efficient year-round heating and cooling independent of the grid.",
    specs: [
      { label: "System", value: "EG4 12k hybrid solar-powered mini split, R32" },
      { label: "Panels", value: "5 × Boviet 445 W bifacial" },
      { label: "Modes", value: "Off-grid or hybrid operation" },
      { label: "Use", value: "Quiet, low-consumption year-round comfort" },
    ],
  },
];

/* ------------------------------------------------------------------
   Packages
   ------------------------------------------------------------------ */
export const packages = [
  {
    code: "PKG-01",
    name: "Green Energy Starter",
    audience: "Small offices, homes, cabins, light remote use",
    includes: [
      "700–720 W solar panels",
      "48 V / 5 kW off-grid inverter",
      "5.12 kWh LiFePO4 battery",
      "Metal roof mounting kit",
      "PV cable and connectors",
    ],
  },
  {
    code: "PKG-02",
    name: "Hybrid Site Package",
    audience: "Businesses, telecom shelters, security compounds, remote comms nodes",
    includes: [
      "10–20 × 700 W panels",
      "48 V / 10–12 kW hybrid inverter",
      "10–20 kWh battery bank",
      "SCADA-compatible monitoring",
      "Remote visibility through the IPXCOM platform",
    ],
  },
  {
    code: "PKG-03",
    name: "Off-Grid Independence",
    audience: "Rural developments, agriculture, workforce camps, infrastructure sites",
    includes: [
      "20–40 × 720 W panels",
      "25 kW high-voltage hybrid inverter",
      "40–80 kWh LiFePO4 storage",
      "Concrete or ground mount structure",
      "Full telemetry and SCADA integration",
    ],
  },
  {
    code: "PKG-04",
    name: "Telecom Energy",
    audience: "VSAT, microwave, Starlink, LTE and rural connectivity sites",
    includes: [
      "Weatherproof panel arrays",
      "Hybrid inverter with grid fallback",
      "48–72 hour battery autonomy",
      "Remote monitoring via the IPXCOM NOC",
      "Surge protection and grounding",
    ],
  },
  {
    code: "PKG-05",
    name: "Oil & Gas Remote Power",
    audience: "Pumps, valves, instrumentation and remote operational assets",
    includes: [
      "IP65-rated inverter systems",
      "High-temperature LiFePO4 batteries",
      "SCADA-compatible I/O",
      "Explosion-zone compliant wiring",
      "Satellite monitoring integration",
    ],
  },
  {
    code: "PKG-06",
    name: "Humanitarian & Rural Electrification",
    audience: "Villages, clinics, schools and NGO-supported infrastructure",
    includes: [
      "Rapid-deploy panel kits",
      "Simple hybrid inverter setup",
      "Modular battery expansion",
      "Local technician training",
      "Remote support",
    ],
  },
];

export const utilityTiers = [
  { code: "UT-01", capacity: "250–500 kW", name: "Spartan C&I 250", body: "Warehouses, schools, clinics, processing sites and mid-sized industrial loads.", platform: "On-grid / hybrid" },
  { code: "UT-02", capacity: "1 MW", name: "Spartan C&I 1000", body: "Factories, campuses, large compounds and utility offset programmes.", platform: "On-grid / hybrid" },
  { code: "UT-03", capacity: "1–5 MW", name: "Spartan Hybrid MinePower", body: "Mining, remote industrial sites and field camps requiring solar, battery and genset integration.", platform: "Hybrid (solar + battery + genset)" },
  { code: "UT-04", capacity: "5–25 MW", name: "Spartan Utility Block", body: "Large private grids, industrial estates, rural electrification and infrastructure developers.", platform: "On-grid / off-grid / hybrid" },
  { code: "UT-05", capacity: "25 MW+", name: "Spartan Utility Plus", body: "Large-scale commercial generation and utility-adjacent development, published capability up to 100 MW.", platform: "On-grid / hybrid / storage" },
];

export const mountingSystems = [
  { roof: "Metal roof", scope: "MOQ 10 kW", warranty: "10 years" },
  { roof: "Flat concrete roof", scope: "MOQ 10 kW", warranty: "10 years" },
  { roof: "Tile roof", scope: "MOQ 10 kW", warranty: "10 years" },
];

export const balanceOfSystem = [
  { item: "Single-core PV cable", spec: "4 mm²", warranty: "10 years" },
  { item: "MC4 connector", spec: "Rated current 30 A, rated voltage 1000 VDC", warranty: "5 years" },
  { item: "PV mounting system", spec: "Aluminium alloy, metal roof", warranty: "10 years" },
  { item: "PV mounting system", spec: "Aluminium alloy, flat concrete roof", warranty: "10 years" },
  { item: "PV mounting system", spec: "Aluminium alloy, tile roof", warranty: "10 years" },
];

export const supplyTerms = [
  { label: "Port of origin", value: "Shanghai, China" },
  { label: "Packaging", value: "Standard export package, composite material box" },
  { label: "Lead time", value: "15 working days after receipt of payment" },
  { label: "Payment terms", value: "30% TT in advance, 70% before shipment" },
];
