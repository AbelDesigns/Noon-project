import Pill from "@/components/ui/Pill";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { EcosystemHouse } from "@/components/icons";
import { HOW_IT_WORKS } from "@/lib/content/opportunities";

export default function HowItWorks() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[156px] py-[80px]">
        <div className="grid grid-cols-[560px_1fr] items-center gap-[48px]">
          <RevealOnScroll className="flex flex-col gap-[20px]" y={28}>
            <div className="w-fit">
              <Pill>{HOW_IT_WORKS.pill}</Pill>
            </div>
            <h2 className="text-[24px] font-semibold leading-[28.32px] tracking-tight text-[#e8edf7]">
              {HOW_IT_WORKS.heading}
            </h2>
            <p className="text-[14px] leading-[23.8px] text-[#888]">
              {HOW_IT_WORKS.description}
            </p>
            <div className="mt-[16px] rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] px-[33px] py-[27px]">
              <p className="text-[16px] leading-[24px] text-[#e8edf7]/85">
                {HOW_IT_WORKS.note}
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="flex items-center justify-center" delay={0.25} y={16}>
            <EcosystemHouse className="h-[342px] w-[405px] text-[#e8edf7]/70" />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
