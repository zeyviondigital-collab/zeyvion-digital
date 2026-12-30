/** Everything priced on /us/ecommerce-solutions. Prices are starting prices in USD. */
export type PlanGroup = "repair" | "ecommerce" | "care";

export type Plan = {
  id: string;
  group: PlanGroup;
  name: string;
  price: number;
  monthly?: boolean;
  recommended?: boolean;
  bestFor: string;
  features: string[];
};

export const GROUPS: { id: PlanGroup; tab: string; service: string; intro: string }[] = [
  { id: "repair", tab: "Store Repair", service: "Store Repair", intro: "For a site or store that is live but not working the way it should." },
  { id: "ecommerce", tab: "E-Commerce", service: "E-Commerce", intro: "For a better-looking store, a new store, or one that runs with less manual work." },
  { id: "care", tab: "Monthly Care", service: "Monthly Care", intro: "For ongoing updates, backups, and small changes after your site is live." },
];

export const PLANS: Plan[] = [
  {
    id: "website-quick-fix", group: "repair", name: "Website Quick Fix", price: 149,
    bestFor: "One specific thing is broken and you know what it is.",
    features: ["One specific technical issue", "WordPress troubleshooting", "Plugin conflict resolution", "Functional testing", "3 days of bug-fix support"],
  },
  {
    id: "store-recovery", group: "repair", name: "Store Recovery", price: 349,
    bestFor: "Customers can't check out, or orders aren't coming through.",
    features: ["Website technical audit", "Up to 3 technical fixes", "Cart and checkout repair", "Existing payment gateway troubleshooting", "Order notification testing", "7 days of support"],
  },
  {
    id: "professional-redesign", group: "ecommerce", name: "Professional Redesign", price: 699,
    bestFor: "The site works, but it looks dated or is hard to use on a phone.",
    features: ["Premium visual redesign", "Up to 5 page templates", "Mobile optimization", "Product page redesign", "Speed optimization", "Basic SEO", "2 revision rounds", "14 days of support"],
  },
  {
    id: "dropshipping-pro", group: "ecommerce", name: "Dropshipping Pro", price: 999, recommended: true,
    bestFor: "You sell with CJ Dropshipping and want the store, pricing, and checkout set up together.",
    features: ["Professional store redesign", "Up to 5 page templates", "WooCommerce configuration", "CJ Dropshipping integration", "Up to 50 product connections", "Supported automatic pricing rules", "Profit markup configuration", "One eligible payment gateway setup", "Shipping configuration", "Checkout and sandbox order testing", "2 revision rounds", "30 days of bug-fix support"],
  },
  {
    id: "premium-ecommerce", group: "ecommerce", name: "Premium E-Commerce", price: 1499,
    bestFor: "You want a complete, custom-designed store with marketing tools in place.",
    features: ["Complete e-commerce store", "Up to 100 products", "Premium custom storefront", "Advanced product filtering", "Up to 2 eligible payment gateways", "Abandoned cart automation", "Analytics and Meta Pixel", "Email automation setup", "3 revision rounds", "45 days of support"],
  },
  {
    id: "advanced-automation", group: "ecommerce", name: "Advanced Automation", price: 2499,
    bestFor: "Stock, orders, and reporting take up too much of your week.",
    features: ["Everything in Premium E-Commerce", "Up to 200 products", "Inventory synchronization", "Up to 3 automated workflows", "CRM integration", "Sales reporting dashboard", "60 days of support"],
  },
  {
    id: "essential-care", group: "care", name: "Essential Care", price: 79, monthly: true,
    bestFor: "A site that rarely changes but has to stay up to date.",
    features: ["Updates, backups, and monitoring", "Up to 1 hour of work each month"],
  },
  {
    id: "business-care", group: "care", name: "Business Care", price: 149, monthly: true,
    bestFor: "A store that needs regular small changes.",
    features: ["Everything in Essential Care", "Up to 3 hours of work each month", "Performance monitoring"],
  },
  {
    id: "premium-care", group: "care", name: "Premium Care", price: 299, monthly: true,
    bestFor: "A busy store that needs priority attention.",
    features: ["Everything in Business Care", "Up to 6 hours of work each month", "Priority support and reporting"],
  },
];

export const FREE_REVIEW = "Free Initial Review";

export const usd = (value: number) => `$${value.toLocaleString("en-US")}`;
export const priceText = (plan: Plan) => `${usd(plan.price)}${plan.monthly ? "/month" : ""}`;
export const serviceOf = (plan: Plan) => GROUPS.find((group) => group.id === plan.group)!.service;
/** The value saved as the package in HubSpot. */
export const planValue = (plan: Plan) => `${plan.name} - from ${priceText(plan)} (USD)`;

/** A value per plan id. True means included, a missing id means not included. */
export type CompareRow = { label: string; values: Record<string, string | true> };

const all = (value: string | true, ...ids: string[]) => Object.fromEntries(ids.map((id) => [id, value]));

export const PROJECT_ROWS: CompareRow[] = [
  { label: "Technical fixes", values: { "website-quick-fix": "1 specific issue", "store-recovery": "Up to 3" } },
  { label: "Technical audit", values: all(true, "store-recovery") },
  { label: "Cart and checkout repair", values: all(true, "store-recovery") },
  { label: "Design", values: { ...all("Redesign, up to 5 page templates", "professional-redesign", "dropshipping-pro"), ...all("Custom storefront", "premium-ecommerce", "advanced-automation") } },
  { label: "Products", values: { "dropshipping-pro": "Up to 50 connections", "premium-ecommerce": "Up to 100", "advanced-automation": "Up to 200" } },
  { label: "Payment gateways", values: { "store-recovery": "Existing gateway", "dropshipping-pro": "1 eligible", ...all("Up to 2 eligible", "premium-ecommerce", "advanced-automation") } },
  { label: "CJ Dropshipping and pricing rules", values: all(true, "dropshipping-pro") },
  { label: "Abandoned cart and email automation", values: all(true, "premium-ecommerce", "advanced-automation") },
  { label: "Analytics and Meta Pixel", values: all(true, "premium-ecommerce", "advanced-automation") },
  { label: "Inventory sync", values: all(true, "advanced-automation") },
  { label: "Automated workflows", values: { "advanced-automation": "Up to 3" } },
  { label: "CRM and sales dashboard", values: all(true, "advanced-automation") },
  { label: "Revision rounds", values: { ...all("2", "professional-redesign", "dropshipping-pro"), ...all("3", "premium-ecommerce", "advanced-automation") } },
  { label: "Support after delivery", values: { "website-quick-fix": "3 days", "store-recovery": "7 days", "professional-redesign": "14 days", "dropshipping-pro": "30 days", "premium-ecommerce": "45 days", "advanced-automation": "60 days" } },
];

export const CARE_ROWS: CompareRow[] = [
  { label: "Updates, backups, and monitoring", values: all(true, "essential-care", "business-care", "premium-care") },
  { label: "Work included each month", values: { "essential-care": "Up to 1 hour", "business-care": "Up to 3 hours", "premium-care": "Up to 6 hours" } },
  { label: "Performance monitoring", values: all(true, "business-care", "premium-care") },
  { label: "Priority support and reporting", values: all(true, "premium-care") },
];
