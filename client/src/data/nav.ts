export type NavChild = { label: string; href: string; note?: string };

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const navItems: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Sustainability Consulting",
        href: "/services/sustainability-consulting",
        note: "Code-based compliance for owners and AEC teams",
      },
      {
        label: "LEED Certification",
        href: "/services/leed-certification",
        note: "Design and Construction Phase documentation",
      },
      {
        label: "SIP Building Envelope",
        href: "/services/sip-building-envelope",
        note: "Factory-built structural insulated panels",
      },
      {
        label: "Smart Buildings",
        href: "/services/smart-buildings",
        note: "Graduated automation and integrated subsystems",
      },
      {
        label: "3D Architecture",
        href: "/services/3d-architecture",
        note: "SketchUp, AutoCAD and Lumion 3D walkthroughs",
      },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Solar Panels",
        href: "/products/solar-panels",
        note: "450 W to 720 W, bifacial dual glass",
      },
      {
        label: "Battery Units",
        href: "/products/battery-units",
        note: "5.12 kWh wall units to 51.2 kWh cabinets",
      },
      {
        label: "Wind",
        href: "/products/wind",
        note: "1500 W turbines and wind + solar hybrids",
      },
      {
        label: "Packages & Systems",
        href: "/products/packages",
        note: "Off-grid, hybrid, telecom and utility scale",
      },
    ],
  },
  { label: "Process", href: "/process" },
  { label: "Film", href: "/film" },
  { label: "Certifications", href: "/certifications" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about", note: "Systems integration and consulting" },
      { label: "Certifications", href: "/certifications", note: "LEED, ENERGY STAR, verification" },
      { label: "FAQ", href: "/faq", note: "Answers on SIPs, storage and certification" },
      { label: "Contact", href: "/contact", note: "Houston, Texas" },
    ],
  },
];

export const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "Sustainability Consulting", href: "/services/sustainability-consulting" },
      { label: "LEED Certification", href: "/services/leed-certification" },
      { label: "SIP Building Envelope", href: "/services/sip-building-envelope" },
      { label: "Smart Buildings", href: "/services/smart-buildings" },
      { label: "3D Architecture", href: "/services/3d-architecture" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Solar Panels", href: "/products/solar-panels" },
      { label: "Battery Units", href: "/products/battery-units" },
      { label: "Wind", href: "/products/wind" },
      { label: "Packages & Systems", href: "/products/packages" },
      { label: "Product Index", href: "/products" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Who We Are", href: "/about" },
      { label: "Film", href: "/film" },
      { label: "Process", href: "/process" },
      { label: "Certifications", href: "/certifications" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "Request a Quote", href: "/quote" },
    ],
  },
];
