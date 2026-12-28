import Link from "next/link";

export const metadata = {
  title: "Terms of Service | Zeyvion Digital",
  description: "Service, project scope, payment and delivery terms for Zeyvion Digital.",
};

const sections = [
  { title: "Services and project scope", body: "Zeyvion Digital LLC provides website design and development, e-commerce, brand identity, automation and related digital services. The deliverables, milestones, responsibilities, timeline and acceptance criteria for a project should be confirmed in a written proposal or agreement before work begins." },
  { title: "Pricing and third-party costs", body: "Website prices may be displayed in PKR or USD and are starting estimates unless a written proposal says otherwise. Final pricing depends on confirmed scope. Domain registration, hosting, premium themes or plugins, paid APIs, email services, taxes and payment-provider fees are separate unless expressly included in the written quotation. Third-party renewals remain payable to the relevant provider." },
  { title: "Payment arrangements", body: "The payment schedule, currency, payment method and any required advance or milestone payments will be stated in the accepted proposal or invoice. Work begins after the agreed commencement requirements are met. Any change to scope, deliverables or timeline may require a revised quotation." },
  { title: "Client responsibilities", body: "The client is responsible for providing accurate project information, required content, timely feedback and lawful rights to materials supplied for the project. Delays in receiving required materials or approvals may affect delivery dates." },
  { title: "Ownership and third-party materials", body: "Unless the written agreement states otherwise, ownership of custom final deliverables transfers to the client after all project invoices have been paid. Third-party software, fonts, stock assets, open-source components and platform services remain subject to their respective licences and terms." },
  { title: "Communication and support", body: "Included revisions, post-launch support and ongoing maintenance are limited to the items and periods stated in the accepted package or proposal. New features, additional pages, substantial redesigns and ongoing services may require a separate agreement." },
  { title: "Contact and governing law", body: "These terms are governed by the laws of the State of Wyoming, United States, subject to any mandatory laws that apply. Questions about a project or these terms may be sent to osama@zeyviondigital.com." },
];

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-[#050716] px-4 py-14 text-white sm:px-6 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <Link href="/" className="text-xs font-semibold text-[#29D9FF] transition hover:text-white">← Back to Zeyvion Digital</Link>
        <p className="mt-12 text-[10px] font-semibold uppercase tracking-[.25em] text-[#29D9FF]">Legal & transparency</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Terms of Service</h1>
        <p className="mt-4 text-xs text-white/60">Effective date: December 25, 2026</p>
        <p className="mt-8 text-sm leading-7 text-white/65">By using this website or engaging Zeyvion Digital LLC for services, you agree to these terms and any project-specific written agreement accepted by both parties. If a signed proposal conflicts with these general terms, the project-specific agreement will govern that project.</p>
        <div className="mt-10 space-y-8">{sections.map((section,index)=><section key={section.title} className="border-t border-white/10 pt-6"><h2 className="text-lg font-semibold">{String(index+1).padStart(2,"0")} / {section.title}</h2><p className="mt-3 text-sm leading-7 text-white/60">{section.body}</p></section>)}</div>
        <p className="mt-10 text-xs leading-6 text-white/60">These website terms are general information and do not replace a project-specific contract or legal advice.</p>
      </article>
    </main>
  );
}
