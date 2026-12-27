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
  { img: 'estate', kind: 'Real estate experience', name: 'The Modern Estate', url: '/demos/real-estate', text: 'A photo-led property site with a villa tour, live search and a viewing request on the same page.', tags: ['Villa tour', 'Live search', 'Viewing request'] },
  { img: 'shop', kind: 'E-commerce', name: 'Commerce, considered.', url: '/demos/ecommerce', text: 'A calm storefront with quick view, finish options and a sample checkout in one panel.', tags: ['Quick view', 'Product options', 'Sample checkout'] },
  { img: 'dashboard', kind: 'SaaS and dashboards', name: 'Clarity in every metric.', url: '/demos/saas-dashboard', text: 'A calm workspace concept bringing analytics, project activity and useful business signals into one interface.', tags: ['SaaS', 'Analytics', 'Dashboard UX'] },
  { img: 'automation', kind: 'AI and automation', name: 'Workflows that work smarter.', url: '/demos/ai-automation', text: 'An interactive concept showing how repeatable tasks and customer touchpoints can be mapped into a clearer process.', tags: ['AI workflows', 'Automation', 'Business systems'] },
  { img: 'brand', kind: 'Brand identity', name: 'A distinctive visual voice.', url: '/demos/brand-identity', text: "A hands-on playground for exploring a brand's visual language, colour, typography and logo direction.", tags: ['Identity', 'Art direction', 'Brand system'] },
];

// USD and PKR are [launch price, usual price]
const PACKAGES = [
  { tier: 'Launch', name: 'Launch Your Brand', who: 'For startups and small businesses', USD: ['$239', '$299'], PKR: ['Rs. 20,000', 'Rs. 25,000'], list: ['1–3 custom pages', 'Responsive website design', 'WhatsApp integration', 'Contact form', 'Basic SEO setup', 'Social media links', '1 revision round'] },
  { tier: 'Business Growth', name: 'Grow Your Business', who: 'For growing businesses', hot: true, USD: ['$479', '$599'], PKR: ['Rs. 44,000', 'Rs. 55,000'], list: ['Up to 7 custom pages', 'Premium website design', 'Lead generation forms', 'SEO foundation', 'Google Analytics setup', 'Speed optimization', '2 revision rounds'] },
  { tier: 'Professional', name: 'Build a Strong Brand', who: 'For established brands', USD: ['$799', '$999'], PKR: ['Rs. 76,000', 'Rs. 95,000'], list: ['Up to 12 custom pages', 'Premium UI/UX design', 'Blog and service pages', 'Advanced on-page SEO', 'Analytics and Search Console', 'Performance optimization', '30 days support'] },
  { tier: 'E-Commerce', name: 'Sell Online', who: 'For online stores', USD: ['$1,199', '$1,499'], PKR: ['Rs. 120,000', 'Rs. 150,000'], list: ['Online store setup', 'Up to 50 products', 'Shopping cart and checkout', { USD: 'Payment gateway setup', PKR: 'COD / available gateway setup' }, 'Order management', 'Shipping configuration', '30 days support'] },
  { tier: 'Custom Application', name: 'Build Your Own Platform', who: 'For advanced business needs', USD: ['$1,999', '$2,499'], PKR: ['Rs. 200,000', 'Rs. 250,000'], list: ['Custom web application', 'Full-stack development', 'Database and API integration', 'Admin dashboard', 'User authentication', 'Custom business features', 'Project-based support'] },
];

const STORE_PACKAGES = [
  { name: 'Essential Store', who: 'A premium first store for a small catalogue', USD: '$199', PKR: 'Rs. 29,900', limit: 'Up to 20 products', list: ['Premium responsive storefront', 'Product pages and categories', 'Cart with WhatsApp / COD order flow', 'Basic shipping rules'] },
  { name: 'Growth Store', who: 'More control as your catalogue grows', USD: '$349', PKR: 'Rs. 49,900', limit: 'Up to 50 products', hot: true, list: ['Everything in Essential', 'Collection filters and better discovery', 'Checkout and order setup', 'Basic analytics and SEO foundation'] },
  { name: 'Signature Store', who: 'A richer experience for ambitious brands', USD: '$649', PKR: 'Rs. 89,900', limit: 'Up to 100 products', list: ['Everything in Growth', 'Premium product storytelling', 'Enhanced search and merchandising', 'Gateway integration where supported', '30 days post-launch support'] },
];

const EXTRAS = [
  ['Logo & Brand Identity', 'Professional logo, colors and brand identity.', '$149', 'Rs. 15,000'],
  ['Landing Page', 'A focused landing page for your product or campaign.', '$149', 'Rs. 15,000'],
  ['Website Redesign', 'Refresh your existing website with a modern look.', '$249', 'Rs. 25,000'],
  ['AI & Business Automation', 'Automate repetitive business tasks and workflows.', '$499', 'Rs. 40,000'],
  ['SEO Management', 'Ongoing SEO improvements and reporting.', '$199 / month', 'Rs. 15,000 / month'],
  ['Social Media Management', 'Content planning and social media management.', '$299 / month', 'Rs. 25,000 / month'],
  ['Website Maintenance', 'Updates, backups and routine website care.', '$49 / month', 'Rs. 5,000 / month'],
  ['Content Creation', 'Creative content for websites and digital platforms.', '$149', 'Rs. 15,000'],
  ['Domain & Hosting Setup', 'One-time setup fee. Domain and hosting are billed by the provider.', '$49', 'Rs. 5,000'],
];

const PRICE_NOTE = 'All prices are starting estimates, not a final invoice. Domain, hosting, renewals, paid tools, taxes and payment fees are separate unless your quotation includes them. No work starts without your approval.';
