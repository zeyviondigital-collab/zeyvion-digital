/** Services and packages on /us. Prices match the USD prices in app/Sections.tsx, so change both together. */
export type Service = { name: string; text: string; price?: string };

export const QUOTED = "Quoted after your consultation";

export const SERVICE_GROUPS: { title: string; text: string; items: Service[] }[] = [
  {
    title: "Win the customer",
    text: "The pages people see before they call, visit, or buy.",
    items: [
      { name: "Professional websites", text: "A clear, mobile-first site that shows what you do and makes it easy to reach you.", price: "From $499" },
      { name: "E-commerce and Shopify", text: "An online store with product pages, a cart, and checkout on Shopify or another platform.", price: "From $999" },
      { name: "3D experiences", text: "Walk-through showrooms and 3D product displays, with a lighter version for older devices.", price: "From $1,799" },
      { name: "Branding", text: "Logo, colors, and type that stay consistent on your site, truck, and storefront.", price: "From $149" },
    ],
  },
  {
    title: "Get found",
    text: "Bring in people who are already looking for what you sell.",
    items: [
      { name: "Local SEO", text: "Work on your pages and business listings for searches in the areas you serve.", price: "From $199/month" },
      { name: "Google and Meta advertising", text: "Campaign setup, conversion tracking, and management. You pay ad spend directly to Google or Meta.", price: QUOTED },
      { name: "Social media management", text: "Content planning, posting, and account management.", price: "From $299/month" },
    ],
  },
  {
    title: "Save hours every week",
    text: "Tools that handle the follow-up, scheduling, and data entry.",
    items: [
      { name: "AI automation", text: "Automate repeat tasks, such as sorting inquiries and drafting replies.", price: "From $499" },
      { name: "Chatbots", text: "Answer common questions and collect contact details after hours.", price: QUOTED },
      { name: "CRM", text: "Keep every lead, quote, and follow-up in one place.", price: QUOTED },
      { name: "Appointment booking", text: "Let customers request or book a time from your website.", price: QUOTED },
      { name: "Custom software", text: "Dashboards, portals, and internal tools built around how you work.", price: QUOTED },
      { name: "Mobile apps", text: "iPhone and Android apps for your customers or your team.", price: QUOTED },
    ],
  },
];

export const AUDIENCES: { id: string; label: string; lead: string; picks: [string, string][] }[] = [
  {
    id: "contractors", label: "Contractors", lead: "Turn searches into estimate requests.",
    picks: [["Professional websites", "Show your services, service area, and photos of your work"], ["Local SEO", "Be easier to find in the cities you serve"], ["Appointment booking", "Take estimate requests while you're on a job"], ["CRM", "Follow up on every quote"]],
  },
  {
    id: "retailers", label: "Retailers", lead: "Sell online as well as in the store.",
    picks: [["E-commerce and Shopify", "Put your products online with a mobile checkout"], ["Google and Meta advertising", "Promote products and track the results"], ["3D experiences", "Let shoppers look around before they visit"], ["Social media management", "Keep your products in front of customers"]],
  },
  {
    id: "small-business", label: "Small businesses", lead: "Look established and spend less time on admin.",
    picks: [["Professional websites", "A site that explains your business in seconds"], ["Branding", "A consistent look everywhere customers see you"], ["AI automation", "Hand off repeat office work"], ["Chatbots", "Answer common questions after hours"]],
  },
];

export const PACKAGES = [
  {
    name: "Starter Business Website", price: "$499", bestFor: "New and local businesses that need a professional site.",
    includes: ["5 pages", "Mobile-first design", "Contact form and click-to-chat button", "2 revisions"], timeline: "3–5 days",
    scope: "Extra pages, online payments, and copywriting are quoted separately.",
  },
  {
    name: "3D Signature Store", price: "$999", bestFor: "Shops that want to sell online.", recommended: true,
    includes: ["Shopify or other e-commerce store", "Up to 25 products", "1 payment gateway", "3D-tilt product cards", "Floating hero section", "Fast mobile checkout", "2 revisions"], timeline: "3–5 days",
    scope: "More products or gateways are quoted separately. Your Shopify plan is separate, and the payment provider decides on approval.",
  },
  {
    name: "3D Walk-In Studio", price: "$1,799", bestFor: "Showrooms and brands that want a walk-through experience.",
    includes: ["Full scroll-through 3D showcase", "One scene from our standard kit", "Works on phone, tablet, and desktop", "3 revisions"], timeline: "7–10 days",
    scope: "Custom 3D models of your own products are quoted separately.", example: "/zeyvion-walk-in/index.html",
  },
];

export const COSTS: [string, string][] = [
  ["Your quote", "The prices here are starting prices. You get a written scope and a final quote, and no work starts until you approve it."],
  ["Payment schedule", "50% to start. The other 50% is due after you approve the finished site on a preview link, before launch and handover."],
  ["Payment methods", "You pay by bank transfer to our company account with Wise. The payment details are on your invoice. We never ask for card details in a form, email, or chat."],
  ["Timeline", "Delivery days count from the day we have both your first payment and your content. Your quote gives the delivery date."],
  ["Hosting and domain", "You pay the provider's own price for your domain and hosting. We can set them up for you from $49, one time."],
  ["Other third-party costs", "Shopify plans, paid apps and themes, ad spend, paid APIs, taxes, and payment processing fees are not included unless your quote says so."],
  ["Support", "Your quote states the support included after launch. Ongoing updates, backups, and routine care start at $79 a month."],
  ["Refunds", "Cancel at least 24 hours before work begins for a full refund, less any third-party costs you approved. Later refunds depend on the work completed."],
];

export const FAQS: [string, string][] = [
  ["What happens in the free consultation?", "We talk through your goals, what you have now, and your budget. You leave with a recommended starting point. There is no charge and no obligation."],
  ["Where are you located?", "Zeyviondigital LLC has a registered address in Sheridan, Wyoming. Our team works remotely, including from outside the United States. We do not have a Dallas office. We meet by phone or video at a time that works in your time zone."],
  ["Are the demos real client projects?", "No. They are working concepts for made-up businesses. They show how we design and build, not results we achieved for a client."],
  ["Can I ask for changes?", "Yes. The Starter Website and Signature Store include 2 revisions, and the Walk-In Studio includes 3. New pages or features outside the agreed scope are quoted separately."],
  ["Do you guarantee rankings, leads, or sales?", "No. Search engines, ad platforms, and your market decide those. We are responsible for the work described in your quote."],
  ["Who owns the finished website?", "Custom final deliverables transfer to you once all project invoices are paid, unless your agreement says otherwise. Third-party software, fonts, and stock images keep their own licenses."],
];
