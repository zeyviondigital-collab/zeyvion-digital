import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Zeyvion Digital",
  description: "How Zeyvion Digital handles information submitted through its website and project enquiries.",
};

const sections = [
  { title: "Information we receive", body: "When you submit a project enquiry, we receive the details you choose to provide, such as your name, email address, selected service or package, budget range, preferred currency and project message. Please do not submit passwords, payment card details or other sensitive information through the enquiry form." },
  { title: "How we use enquiry information", body: "We use enquiry details to review and respond to your request, communicate about a potential or active project, maintain relevant business records and provide the services you request." },
  { title: "Service providers", body: "Our website enquiry workflow uses HubSpot to store and manage contact and project enquiry information. An email service configured through SMTP may be used to send an acknowledgement to a new contact. These providers process information on our behalf under their own service terms and privacy practices." },
  { title: "Payments and financial information", body: "The website enquiry form does not request or collect payment card details and does not itself process a payment. If a project proceeds, payment instructions and any applicable third-party payment provider will be communicated separately." },
  { title: "Sharing and retention", body: "We do not sell personal information. We limit access to enquiry information to people and service providers who need it for the purposes described above, and retain it for as long as reasonably necessary for business, contractual, security or legal purposes." },
  { title: "Your choices and contact", body: "You may contact us to ask about, correct or request deletion of enquiry information, subject to applicable legal and business record-keeping requirements. We may need to verify your request before acting on it." },
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#050716] px-4 py-14 text-white sm:px-6 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <Link href="/" className="text-xs font-semibold text-[#29D9FF] transition hover:text-white">← Back to Zeyvion Digital</Link>
        <p className="mt-12 text-[10px] font-semibold uppercase tracking-[.25em] text-[#29D9FF]">Legal & transparency</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-xs text-white/60">Effective date: December 25, 2026</p>
        <p className="mt-8 text-sm leading-7 text-white/65">Zeyvion Digital LLC operates zeyviondigital.com. This policy explains how information submitted through this website is handled.</p>
        <div className="mt-10 space-y-8">
          {sections.map((section, index) => <section key={section.title} className="border-t border-white/10 pt-6"><h2 className="text-lg font-semibold">{String(index + 1).padStart(2, "0")} / {section.title}</h2><p className="mt-3 text-sm leading-7 text-white/60">{section.body}</p></section>)}
        </div>
        <section className="mt-10 rounded-2xl border border-[#29D9FF]/15 bg-[#0B1128] p-6"><h2 className="text-base font-semibold">Contact</h2><p className="mt-3 text-sm leading-7 text-white/60">Email: <a className="text-[#9DEBFF] hover:underline" href="mailto:osama@zeyviondigital.com">osama@zeyviondigital.com</a><br />Zeyvion Digital LLC, 30 N Gould St Ste R, Sheridan, WY 82801, USA.</p></section>
      </article>
    </main>
  );
}
