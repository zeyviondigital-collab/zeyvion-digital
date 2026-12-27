import Image from "next/image";
import { TiltCard } from "../TiltCard";
import type { Concept } from "./concepts";

/** Desktop browser frame with a phone in front, both showing real screenshots of the demo. */
export function ConceptMockup({ concept, large, priority }: { concept: Concept; large: boolean; priority?: boolean }) {
  const frames = (
    <>
      <div className="relative w-[91%]">
        <div className="overflow-hidden rounded-[10px] bg-[#16181d] shadow-[0_24px_50px_-12px_rgba(0,0,0,.55)] ring-1 ring-black/20">
          <div className="flex h-7 items-center gap-1.5 px-3" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="ml-2 truncate rounded bg-white/10 px-3 py-0.5 text-[10px] leading-4 text-white/60">{concept.address}</span>
          </div>
          <Image
            src={`/concept-shots/${concept.slug}-desktop.jpg`}
            alt={`${concept.title} on a desktop browser`}
            width={1440}
            height={780}
            priority={priority}
            sizes={large ? "(max-width: 1024px) 85vw, 640px" : "(max-width: 768px) 85vw, 380px"}
            className="block h-auto w-full"
          />
        </div>
      </div>
      <div className="absolute bottom-[6%] right-[5%] w-[21%] overflow-hidden rounded-[12px] bg-[#0d0f13] p-[3px] shadow-[0_20px_40px_-8px_rgba(0,0,0,.65)] ring-1 ring-white/20 sm:rounded-[16px] sm:p-1">
        <Image
          src={`/concept-shots/${concept.slug}-mobile.jpg`}
          alt={`${concept.title} on a phone`}
          width={492}
          height={875}
          sizes="(max-width: 768px) 22vw, 150px"
          className="block h-auto w-full rounded-[9px] sm:rounded-[12px]"
        />
      </div>
    </>
  );
  const layout = "relative flex h-full items-center px-[6%] pb-[9%] pt-[7%]";

  return (
    <div className="h-full" style={{ backgroundColor: concept.stage }}>
      {concept.highlight ? <TiltCard className={layout}>{frames}</TiltCard> : <div className={layout}>{frames}</div>}
    </div>
  );
}
