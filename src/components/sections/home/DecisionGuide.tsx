import Pill from "@/components/ui/Pill";
import NumberBadge from "@/components/ui/NumberBadge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import StaggerReveal from "@/components/ui/StaggerReveal";
import { DECISION_ITEMS } from "@/lib/content/decision-guide";

export default function DecisionGuide() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[152px]">

        <RevealOnScroll className="ml-[66px] flex w-[573px] flex-col gap-[15px]">
          <div className="w-fit">
            <Pill>Decision guide</Pill>
          </div>
          <h2 className="text-[24px] font-semibold leading-[28.32px] text-[#e8edf7]">
            Which service do you need?
          </h2>
          <p className="text-[14px] leading-[23.8px] text-[#888]">
            Use this as a practical first filter. Noon can still adjust the
            route after reviewing the context.
          </p>
        </RevealOnScroll>

        <StaggerReveal className="mt-[54px] grid grid-cols-2 gap-x-[50px] gap-y-[42px]" stagger={0.12}>
          {DECISION_ITEMS.map((it) => (
            <div
              key={it.n}
              className="relative h-[198px] w-[539px] rounded-[10px] border border-[rgba(232,237,247,0.09)]"
            >
              <div className="px-[37px] pt-[42px]">
                <div className="flex items-center gap-[14px]">
                  <NumberBadge n={it.n} accent={it.accent} size="lg" />
                  <div
                    className="flex h-[44px] items-center rounded-[8px] border bg-[rgba(9,9,9,0.4)] px-[19px] text-[14px] font-medium text-[#e8edf7]"
                    style={{ borderColor: it.accent }}
                  >
                    {it.title}
                  </div>
                </div>
                <p className="mt-[29px] w-[421px] text-[14px] leading-[21px] text-[#888]">
                  {it.desc}
                </p>
              </div>
            </div>
          ))}
        </StaggerReveal>

      </div>
    </section>
  );
}
