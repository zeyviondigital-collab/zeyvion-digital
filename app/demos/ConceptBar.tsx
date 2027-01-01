import Link from "next/link";
import { similarBuildMessage, whatsappHref } from "../whatsapp";
import { SimilarBuildLink } from "../SimilarBuildLink";
import { concepts } from "../portfolio/concepts";

/** Closing strip shared by all five demos: honest label, plus the way to the contact form. */
export function ConceptBar({ slug }: { slug: string }) {
  const concept = concepts.find((item) => item.slug === slug);
  if (!concept) return null;

  return (
    <section aria-label="About this concept" className="bg-[#0D1530] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="inline-block rounded-full bg-[#29D9FF]/15 px-3 py-1 text-sm font-semibold text-[#9DEBFF]">Concept Demo</span>
          <p className="mt-3 text-2xl font-semibold tracking-tight">Want something like {concept.title.replace(/\.$/, "")}?</p>
          <p className="mt-2 max-w-xl text-[15px] leading-6 text-white/70">This is a fictional brand by Zeyvion Digital, not a client project. We can build a version around your business.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <SimilarBuildLink slug={slug} className="inline-flex min-h-12 items-center rounded-full bg-[#29D9FF] px-6 text-sm font-bold text-[#06101c] transition hover:bg-[#9DEBFF]">Request Similar Build</SimilarBuildLink>
          <a href={whatsappHref(similarBuildMessage(concept.title))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-[#25D366]/60 px-6 text-sm font-semibold text-[#7ff0a8] transition hover:border-[#25D366] hover:text-white">Ask on WhatsApp</a>
          <Link href="/portfolio" className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 text-sm font-semibold transition hover:border-[#29D9FF]">All concepts</Link>
        </div>
      </div>
    </section>
  );
}
