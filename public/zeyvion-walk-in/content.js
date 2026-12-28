// Everything the walk says. Edit text, links and prices here; walk.js reads it.
const SITE = 'https://www.zeyviondigital.com';
const WHATSAPP = '13073461753';
const EMAIL = 'osama@zeyviondigital.com';

const SERVICES = [
  ['Custom web development', 'Business websites, landing pages and modern web applications.'],
  ['AI automation', 'AI-powered workflows, chatbots and productivity solutions.'],
  ['Digital marketing', 'SEO, content strategy and performance-focused campaigns.'],
  ['UI/UX design', 'Beautiful interfaces and user-friendly digital experiences.'],
  ['E-commerce development', 'Online stores and e-commerce experiences for brands.'],
  ['Brand identity design', 'Logos, visual identities and complete brand systems.'],
  ['Software solutions', 'Custom dashboards, web applications and business tools.'],
  ['Content creation', 'Professional social media creatives and digital content.'],
  ['Digital consulting', 'Digital strategy and technology guidance for businesses.'],
];

const WORK = [
  { img: 'shop', kind: 'E-commerce, 3D-feel', name: 'Commerce, considered.', url: '/demos/ecommerce', text: 'A calm storefront with product cards that tilt as you move, quick view and a sample checkout. The design can be built as a Shopify store.', tags: ['3D-tilt product cards', 'Shopify-ready design', 'Sample checkout'] },
  { img: 'estate', kind: 'Real estate experience', name: 'The Modern Estate', url: '/demos/real-estate', text: 'A photo-led property site with a villa tour, live search and a viewing request on the same page.', tags: ['Villa tour', 'Live search', 'Viewing request'] },
  { img: 'dashboard', kind: 'SaaS and dashboards', name: 'Clarity in every metric.', url: '/demos/saas-dashboard', text: 'A calm workspace concept bringing analytics, project activity and useful business signals into one interface.', tags: ['SaaS', 'Analytics', 'Dashboard UX'] },
  { img: 'automation', kind: 'AI and automation', name: 'Workflows that work smarter.', url: '/demos/ai-automation', text: 'An interactive concept showing how repeatable tasks and customer touchpoints can be mapped into a clearer process.', tags: ['AI workflows', 'Automation', 'Business systems'] },
  { img: 'brand', kind: 'Brand identity', name: 'A distinctive visual voice.', url: '/demos/brand-identity', text: "A hands-on playground for exploring a brand's visual language, colour, typography and logo direction.", tags: ['Identity', 'Art direction', 'Brand system'] },
];

// Keep these in step with app/Sections.tsx
const PACKAGES = [
  { tier: 'Starter Website', name: 'Starter Business Website', who: 'For new and local businesses', USD: '$99', PKR: 'Rs. 25,000', list: ['5 pages', 'Mobile-first design', 'WhatsApp ready'] },
  { tier: '3D Signature Store', name: '3D Signature Shopify / E-Commerce Store', who: 'For brands selling online', hot: true, USD: '$179', PKR: 'Rs. 45,000', list: ['Shopify or e-commerce store', 'Lightweight 3D-tilt product cards', 'Floating hero section', 'Fast mobile checkout'] },
  { tier: '3D Walk-In Studio', name: '3D Walk-In Studio Experience', who: 'For brands that want to be remembered', USD: '$349', PKR: 'Rs. 85,000', list: ['Full scroll-through 3D showcase', 'Built like the studio you are in now', 'Works on phone, tablet and desktop', '3 revisions included'] },
];

const BILLED_NOTE = 'Domain, hosting, and Shopify subscription billed separately at actual cost (or assisted setup available).';

// Smaller website jobs. Keep these below the Starter Website price.
const WEB_EXTRAS = [
  ['Landing Page', 'One focused page for a product or campaign. Need 5 pages? Choose the Starter Website.', '$59', 'Rs. 15,000'],
  ['Website Redesign', 'A fresh look for the website you already have. New pages or a full rebuild are quoted as a package.', '$79', 'Rs. 20,000'],
  ['Website Maintenance', 'Updates, backups and routine website care.', '$49 / month', 'Rs. 5,000 / month'],
];
const OTHER_EXTRAS = [
  ['Logo & Brand Identity', 'Professional logo, colors and brand identity.', '$149', 'Rs. 15,000'],
  ['AI & Business Automation', 'Automate repetitive business tasks and workflows.', '$499', 'Rs. 40,000'],
  ['SEO Management', 'Ongoing SEO improvements and reporting.', '$199 / month', 'Rs. 15,000 / month'],
  ['Social Media Management', 'Content planning and social media management.', '$299 / month', 'Rs. 25,000 / month'],
  ['Content Creation', 'Creative content for websites and digital platforms.', '$149', 'Rs. 15,000'],
  ['Domain & Hosting Setup', 'One-time setup fee. Domain and hosting are billed by the provider.', '$49', 'Rs. 5,000'],
];
const EXTRAS = [...WEB_EXTRAS, ...OTHER_EXTRAS];

const PRICE_NOTE = 'All prices are starting estimates, not a final invoice. Renewals, paid tools, taxes and payment fees are separate unless your quotation includes them. No work starts without your approval.';
