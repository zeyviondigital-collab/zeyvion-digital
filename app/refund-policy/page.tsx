import Link from "next/link";

export const metadata = {
  title: "Refund & Cancellation Policy | Zeyvion Digital",
  description: "How project cancellations and refund requests are handled by Zeyvion Digital.",
};

export default function RefundPolicy() {
  return (
    <main className="min-h-screen bg-[#050716] px-4 py-14 text-white sm:px-6 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <Link href="/" className="text-xs font-semibold text-[#29D9FF] transition hover:text-white">← Back to Zeyvion Digital</Link>
        <p className="mt-12 text-[10px] font-semibold uppercase tracking-[.25em] text-[#29D9FF]">Legal & transparency</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Refund & Cancellation Policy</h1>
        <p className="mt-4 text-xs text-white/40">Effective date: December 25, 2026</p>
        <p className="mt-8 text-sm leading-7 text-white/65">We aim to agree the project scope, deliverables, milestones and payment schedule before work begins. This policy applies alongside any project-specific written agreement and any mandatory consumer rights that may apply.</p>
        <div className="mt-10 space-y-8">
          <section className="border-t border-white/10 pt-6"><h2 className="text-lg font-semibold">01 / Before work begins</h2><p className="mt-3 text-sm leading-7 text-white/60">A cancellation request received within 24 hours before project work begins qualifies for a full refund of amounts paid for that project, subject to any non-refundable third-party costs already approved and incurred.</p></section>
          <section className="border-t border-white/10 pt-6"><h2 className="text-lg font-semibold">02 / After work has started</h2><p className="mt-3 text-sm leading-7 text-white/60">If custom design or development work has begun, any eligible refund is assessed against completed work, approved milestones and costs already incurred. Work completed up to the cancellation date may be deducted from the refundable balance.</p></section>
          <section className="border-t border-white/10 pt-6"><h2 className="text-lg font-semibold">03 / Delivered work and third-party costs</h2><p className="mt-3 text-sm leading-7 text-white/60">Completed and delivered files are non-refundable, except where required by applicable law or agreed otherwise in writing. Domain, hosting, paid software, licences, subscriptions and other third-party charges are subject to the relevant provider's refund terms.</p></section>
          <section className="border-t border-white/10 pt-6"><h2 className="text-lg font-semibold">04 / How to request a refund</h2><p className="mt-3 text-sm leading-7 text-white/60">Send your request and project details to <a className="text-[#9DEBFF] hover:underline" href="mailto:osama@zeyviondigital.com">osama@zeyviondigital.com</a>. Approved refunds are normally processed within 5–7 business days; the time for funds to appear depends on the payment provider or bank.</p></section>
        </div>
        <p className="mt-10 text-xs leading-6 text-white/35">This policy is general website information. The accepted project agreement and applicable law may provide additional rights or terms.</p>
      </article>
    </main>
  );
}
