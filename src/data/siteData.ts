export const COMPANY = {
  brandName: "Selvi's Catering",
  legalName: "Selvi's Catering Private Limited",
  tagline: "Corporate Catering & Facilities Services",
  subTagline: "Specialists in Institutions & Industries Catering",
  domain: "selviscatering.in",
  establishedYear: 1990,
  yearsLabel: "Since 1990",
  sitesLabel: "20+ Sites",
  clientsLabel: "18+ Clients",
  revenueLabel: "INR 20 Cr+",
  // Official details from Selvis_Catering_Letterhead_Final.pdf
  phoneDisplay: "+91 97908 53377",
  phoneHref: "tel:+919790853377",
  whatsappHref:
    "https://wa.me/919790853377?text=Hello%20Selvi's%20Catering%2C%20I%20would%20like%20to%20inquire%20about%20catering%20services.",
  email: "selviscatering2017@gmail.com",
  emailHref: "mailto:selviscatering2017@gmail.com",
  gstin: "33AAYCS9651A1Z0",
  registeredOffice: {
    label: "Registered Office",
    name: "Selvi's Catering Private Limited",
    lines: [
      "30/1, Ayyankaliammankovil Street,",
      "O. Siruvayal Road, Kalanivasal,",
      "Karaikudi, Sivaganga – 630002",
      "Tamil Nadu, India",
    ],
    phone: "+91 97908 53377",
  },
  vision:
    "To provide quality food services that exceed the expectation of our esteemed customers.",
  mission: [
    "To serve every customer with safe, hygienic, and quality food on time.",
    "To consistently meet the evolving expectations and needs of our clients and diners.",
  ],
  aboutHighlights: [
    "Over three decades of dedicated operation supplying well-prepared, nutritious, quality, and healthy meals at competitive prices to institutions and industries.",
    "Established in 1990 with steady, dependable growth across India.",
    "Operating 20+ active catering sites across educational campuses, PSUs, and industrial facilities.",
    "Partnering with prestigious national institutions and industry leaders over the years.",
    "Built lasting relationships through specialized catering, mess management, and hospitality services.",
  ],
};

export const WHY_PILLARS = [
  {
    number: "01",
    title: "Personal Relationships",
    description:
      "Direct, lasting partnerships with clients, diners, and trusted suppliers built on accountability and care.",
    icon: "handshake" as const,
  },
  {
    number: "02",
    title: "No Compromise on Quality",
    description:
      "Stringent food safety, fresh sourcing, and hygienic preparation protocols across every kitchen and shift.",
    icon: "shield" as const,
  },
  {
    number: "03",
    title: "Industry-Ready Operations",
    description:
      "Modern catering processes and up-to-date food service standards scaled for high-volume daily dining.",
    icon: "trending" as const,
  },
  {
    number: "04",
    title: "Flexible Menu Design",
    description:
      "Thoughtfully crafted menus tailored to diverse company budgets, nutritional needs, and regional tastes.",
    icon: "menu" as const,
  },
];

export const LEADERSHIP_PILLARS = [
  {
    title: "Experienced Leadership",
    description:
      "Promoted by leadership with 20+ years of exposure across Institutional, Industrial, Healthcare, Retail, Food Court, Oil Field, and Remote Site Facilities Planning & Management — both across India and internationally.",
  },
  {
    title: "Operational Agility",
    description:
      "Capable of establishing temporary project kitchens and dedicated support offices in conjunction with clients wherever project needs arise — nationally or internationally.",
  },
  {
    title: "Lean & Responsive Infrastructure",
    description:
      "Adequate licensing arrangements allow us to rise to every operational demand while keeping costs competitive — without burdening clients with bloated non-operational overhead.",
  },
  {
    title: "Empowered On-Site Management",
    description:
      "Headed by mature, experienced managers who make fast, precise decisions on the ground. Strict operational standards pair with empowered local teams unencumbered by restrictive bureaucracy.",
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "institutional",
    title: "Institutional & Campus Mess Catering",
    category: "Universities & Colleges",
    summary:
      "Complete hostel mess and dining hall management for premier engineering institutes, universities, and colleges — balancing nutrition, regional variety, and punctual meal delivery.",
    highlights: [
      "Multi-cycle vegetarian & non-vegetarian menus",
      "Consistent daily service for thousands of students & faculty",
      "Strict kitchen hygiene & site-level FSSAI compliance",
    ],
    image: "/images/service-campus.jpg",
  },
  {
    id: "industrial",
    title: "Industrial & Factory Canteens",
    category: "Manufacturing & Plants",
    summary:
      "High-volume round-the-clock canteen operations engineered for industrial shifts, factories, and manufacturing corridors with reliable cost control and zero downtime.",
    highlights: [
      "Shift-aligned breakfast, lunch, dinner & refreshment service",
      "Nutritious, energy-rich meals tailored for plant workforces",
      "Statutory compliance including ESI, PF & food safety audits",
    ],
    image: "/images/service-industrial.jpg",
  },
  {
    id: "corporate",
    title: "Corporate Catering & Facilities",
    category: "Offices & Tech Parks",
    summary:
      "End-to-end corporate cafeteria operations, executive dining, and hospitality support designed to keep teams energized and workspaces welcoming.",
    highlights: [
      "Custom cafeterias, pantry services & executive buffets",
      "Event, conference & leadership meeting catering",
      "Dedicated on-site supervisors & responsive client reporting",
    ],
    image: "/images/about-spread.jpg",
  },
  {
    id: "centralized",
    title: "Centralized Kitchens & Bulk Dispatch",
    category: "Multi-Site Supply",
    summary:
      "High-capacity centralized food preparation, hygienic cooking, and temperature-controlled despatch to serve distributed corporate offices, plants, and institutions efficiently.",
    highlights: [
      "Standardized recipes & batch quality checks",
      "Hygienic bulk packaging & timely scheduled delivery",
      "Backup kitchen capacity for peak demand & special events",
    ],
    image: "/images/services-kitchen.jpg",
  },
  {
    id: "healthcare-retail",
    title: "Healthcare, Retail & Food Courts",
    category: "Specialized Venues",
    summary:
      "Thoughtful dining solutions for hospitals, healthcare campuses, and multi-counter retail food courts where cleanliness, diet awareness, and fast turnaround matter most.",
    highlights: [
      "Hygienic, patient- & visitor-friendly meal planning",
      "Food court counter setup & vendor-level consistency",
      "Trained uniformed staff with regular medical & hygiene checks",
    ],
    image: "/images/hero-banquet.jpg",
  },
  {
    id: "remote-sites",
    title: "Remote Site & Project Kitchens",
    category: "Temporary & Turnkey Setups",
    summary:
      "Rapid mobilization of temporary project kitchens and field support teams for infrastructure builds, energy/oil field projects, and remote camps.",
    highlights: [
      "Need-based setup & wind-down without excess fixed overhead",
      "Experienced mobile personnel trained for responsive delivery",
      "Proven remote facilities planning & supply-chain coordination",
    ],
    image: "/images/cta-spread.jpg",
  },
];

export interface ClientGroup {
  groupTitle: string;
  subtitle: string;
  clients: { name: string; shortCode: string; detail: string }[];
}

export const CLIENT_GROUPS: ClientGroup[] = [
  {
    groupTitle: "Premier Educational & Research Institutions",
    subtitle: "Universities, IITs, NITs, and national technical institutes",
    clients: [
      {
        name: "IIT Tirupati",
        shortCode: "IIT-T",
        detail: "Indian Institute of Technology Tirupati",
      },
      {
        name: "NIT Warangal",
        shortCode: "NITW",
        detail: "National Institute of Technology Warangal",
      },
      {
        name: "NIT Karnataka, Surathkal",
        shortCode: "NITK",
        detail: "National Institute of Technology Karnataka",
      },
      {
        name: "VIT",
        shortCode: "VIT",
        detail: "Vellore Institute of Technology",
      },
      {
        name: "Adhiyamaan College of Engineering",
        shortCode: "ACE",
        detail: "Autonomous Institution, Hosur",
      },
      {
        name: "Kovai Kalaimagal College of Arts and Science",
        shortCode: "KKCAS",
        detail: "Educational Institution, Coimbatore",
      },
      {
        name: "CIPET",
        shortCode: "CIPET",
        detail: "Central Institute of Plastics Engineering & Technology",
      },
    ],
  },
  {
    groupTitle: "Government, PSU & Transit Organizations",
    subtitle: "Railways, metro rail, research centers, and public enterprises",
    clients: [
      {
        name: "Southern Railway",
        shortCode: "SR",
        detail: "Indian Railways — Serves the South",
      },
      {
        name: "Chennai Metro Rail Limited",
        shortCode: "CMRL",
        detail: "Urban Transit Infrastructure, Chennai",
      },
      {
        name: "IGCAR",
        shortCode: "IGCAR",
        detail: "Indira Gandhi Centre for Atomic Research",
      },
      {
        name: "ESIC Chennai",
        shortCode: "ESIC",
        detail: "Employees' State Insurance Corporation, Chennai",
      },
      {
        name: "Shipping Corporation of India Ltd.",
        shortCode: "SCI",
        detail: "A Government of India Enterprise",
      },
      {
        name: "TNPL",
        shortCode: "TNPL",
        detail: "Tamil Nadu Newsprint and Papers Limited",
      },
    ],
  },
  {
    groupTitle: "Industrial & Corporate Enterprises",
    subtitle: "Manufacturing plants, engineering leaders, and energy brands",
    clients: [
      {
        name: "OBO Bettermann",
        shortCode: "OBO",
        detail: "Electrical & Infrastructure Systems",
      },
      {
        name: "Prabha Engineering Pvt. Ltd.",
        shortCode: "PEPL",
        detail: "Precision Engineering & Manufacturing",
      },
      {
        name: "Relicell",
        shortCode: "RLC",
        detail: "Reliable Energy Storage Solutions",
      },
      {
        name: "Micro CNC Technologies",
        shortCode: "MCT",
        detail: "Precision Machining & Engineering",
      },
      {
        name: "Genau Extrusions Ltd.",
        shortCode: "GEL",
        detail: "ISO/TS 16949 Certified Manufacturer",
      },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Business Name & Corporate Registration",
    detail:
      "Duly registered entity operating under Selvi's Catering Private Limited with full statutory compliance.",
  },
  {
    title: "Goods & Services Tax (GST)",
    detail: "Registered under GST — GSTIN/UIN: 33AAYCS9651A1Z0.",
  },
  {
    title: "MSME Registration",
    detail:
      "Registered under the Ministry of Micro, Small & Medium Enterprises (MSME).",
  },
  {
    title: "NSIC Registration",
    detail: "Registered with the National Small Industries Corporation (NSIC).",
  },
  {
    title: "ISO 22000 Food Safety Management",
    detail:
      "Food Safety Management System scoped for Institutional Catering Services including Food Preparation, Cooking, and Despatch.",
  },
  {
    title: "ESI & PF Statutory Compliance",
    detail:
      "Full Employees' State Insurance (ESI) and Provident Fund (PF) compliance across deployed catering staff.",
  },
  {
    title: "FSSAI Site-Wise Food Safety Licenses",
    detail:
      "Active FSSAI & Food Safety Licenses maintained individually for operational catering sites.",
  },
  {
    title: "IPCA-Certified Pest Control",
    detail:
      "Regular, documented pest control management carried out by an IPCA-certified agency.",
  },
];

export const LOCATIONS = [
  {
    badge: "Headquarters",
    title: "Registered Office — Karaikudi",
    addressLines: [
      "Selvi's Catering Private Limited",
      "30/1, Ayyankaliammankovil Street,",
      "O. Siruvayal Road, Kalanivasal,",
      "Karaikudi, Sivaganga – 630002",
    ],
    phone: "+91 97908 53377",
    email: "selviscatering2017@gmail.com",
  },
  {
    badge: "Operations",
    title: "Operations Office — Karaikudi",
    addressLines: [
      "Flat No C2, 3rd Floor, Sri Vaari Apartments,",
      "Sekkalai Kottai (Near Water Tank),",
      "Karaikudi – 630002",
    ],
    phone: "+91 97908 53377",
  },
  {
    badge: "Regional Office",
    title: "Admin Office — Chennai",
    addressLines: [
      "No 52 (113), Ankur Plaza,",
      "GN Chetty Road, T. Nagar,",
      "Chennai – 600017",
    ],
    phone: "+91 97908 53377",
  },
  {
    badge: "Centralized Kitchen",
    title: "Sriperumbudur Kitchen — Kancheepuram",
    addressLines: [
      "No 14/15, Gowtham Nagar 4th Extension,",
      "Vallam Village, Vallakottai,",
      "Sriperumbudur Main Road, Kancheepuram – 602105",
    ],
  },
  {
    badge: "Centralized Kitchen",
    title: "Hosur Kitchen — SIPCOT Industrial Hub",
    addressLines: [
      "No 9/176, Govindha Agragaram,",
      "Near PUP School, Begapalli SIPCOT – 1,",
      "Hosur – 635126",
    ],
  },
  {
    badge: "Pan-India Coverage",
    title: "On-Site & Temporary Project Kitchens",
    addressLines: [
      "Active across 20+ institutional, PSU,",
      "and industrial sites nationwide.",
      "Rapid turnkey mobilization wherever",
      "client projects demand.",
    ],
  },
];

export const GALLERY_SLIDES = [
  {
    src: "/images/hero-banquet.jpg",
    caption: "Corporate & institutional buffet presentation",
  },
  {
    src: "/images/about-spread.jpg",
    caption: "Fresh South Indian & contemporary spreads",
  },
  {
    src: "/images/services-kitchen.jpg",
    caption: "Hygienic commercial kitchen & uniformed service teams",
  },
  {
    src: "/images/service-campus.jpg",
    caption: "High-volume campus & university dining halls",
  },
  {
    src: "/images/service-industrial.jpg",
    caption: "Organized industrial & factory canteen operations",
  },
  {
    src: "/images/cta-spread.jpg",
    caption: "Rich traditional flavors crafted at scale",
  },
];
