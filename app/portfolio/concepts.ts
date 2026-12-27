export type ConceptCategory = "Real Estate" | "E-Commerce" | "SaaS" | "AI & Automation" | "Brand Identity";

export type Concept = {
  slug: string;
  number: string;
  category: ConceptCategory;
  title: string;
  address: string;
  problem: string;
  solution: string;
  href: string;
  tags: string[];
  /** Flat colour behind the device frames, taken from the concept's own palette. */
  stage: string;
  /** Extra framing for the featured card. Must be true of the demo itself. */
  highlight?: { label: string; text: string };
};

export const concepts: Concept[] = [
  {
    slug: "commerce-considered",
    number: "02",
    category: "E-Commerce",
    title: "Commerce, considered.",
    address: "atelier",
    problem: "Crowded stores where shoppers lose the product before they reach the bag.",
    solution: "A calm storefront with quick view, finish options and a checkout in one panel.",
    href: "/demos/ecommerce",
    tags: ["3D-tilt product cards", "Quick view", "Product options", "Sample checkout"],
    highlight: {
      label: "3D-feel, Shopify-ready design",
      text: "Product cards tilt as you move or scroll. We can build this design as your own Shopify store. Atelier is a made-up shop, not a live client store.",
    },
    stage: "#d9d2c4",
  },
  {
    slug: "modern-estate",
    number: "01",
    category: "Real Estate",
    title: "The Modern Estate",
    address: "zeyvion estates",
    problem: "Property listings that look alike and give buyers no feel for the home.",
    solution: "A photo-led villa tour, live search and a viewing request on the same page.",
    href: "/demos/real-estate",
    tags: ["Villa tour", "Live search", "Viewing request"],
    stage: "#2b2519",
  },
  {
    slug: "clarity-in-every-metric",
    number: "03",
    category: "SaaS",
    title: "Clarity in every metric.",
    address: "northstar",
    problem: "Numbers, projects and customers spread across separate tools.",
    solution: "One workspace that brings analytics, activity and reports together.",
    href: "/demos/saas-dashboard",
    tags: ["Analytics", "Projects", "Dashboard UX"],
    stage: "#12304a",
  },
  {
    slug: "workflows-that-work-smarter",
    number: "04",
    category: "AI & Automation",
    title: "Workflows that work smarter.",
    address: "flowstate",
    problem: "Teams repeating the same enquiry and follow-up steps by hand.",
    solution: "A visual workflow that shows each step, from new enquiry to reply.",
    href: "/demos/ai-automation",
    tags: ["AI workflows", "Automation", "Business systems"],
    stage: "#26244f",
  },
  {
    slug: "distinctive-visual-voice",
    number: "05",
    category: "Brand Identity",
    title: "A distinctive visual voice.",
    address: "brand identity lab",
    problem: "A logo on its own, with no system to keep the brand consistent.",
    solution: "A live playground for name, colour and type, with files to export.",
    href: "/demos/brand-identity",
    tags: ["Identity", "Art direction", "Brand system"],
    stage: "#3a3527",
  },
];

export const categories: ("All" | ConceptCategory)[] = ["All", "E-Commerce", "Real Estate", "SaaS", "AI & Automation", "Brand Identity"];

/** Opens the homepage contact form with the concept name filled in. */
export const similarBuildHref = (slug: string) => `/?concept=${slug}#contact`;
