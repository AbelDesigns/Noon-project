import { ArrowRight } from "@/components/icons";
import Pill from "@/components/ui/Pill";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import StaggerReveal from "@/components/ui/StaggerReveal";
import { AREAS, type OpportunityArea } from "@/lib/content/opportunities";

function AreaCard({ area }: { area: OpportunityArea }) {
  return (
    <article className="relative flex h-[223px] flex-col justify-between rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] p-[29px]">
      <div className="flex items-start justify-between">
        <h3 className="text-[21px] font-semibold leading-[28px] text-[#e8edf7]">
          {area.title}
        </h3>
        <a
          href="#"
          className="flex size-[36px] items-center justify-center rounded-[8px] border bg-[rgba(9,9,9,0.4)] transition-colors hover:bg-[rgba(9,9,9,0.7)]"
          style={{ borderColor: area.accent }}
        >
          <ArrowRight className="size-[16px] text-[#e8edf7]" />
        </a>
      </div>
      <p className="text-[14px] leading-[22px] text-[#888]">
        {area.description}
      </p>
      <div className="flex flex-wrap gap-[8px]">
        {area.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex h-[28px] items-center rounded-[8px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.4)] px-[11px] text-[12px] leading-[19px] text-[#e8edf7]/85"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function AreasGrid() {
  return (
    <section id="areas" className="relative mx-auto w-[1440px]">
      <div className="px-[156px] py-[40px]">
        <RevealOnScroll className="mb-[40px] flex flex-col gap-[14px]" y={20}>
          <div className="w-fit">
            <Pill>Areas</Pill>
          </div>
          <h2 className="text-[24px] font-semibold leading-[28.32px] text-[#e8edf7]">
            Four ways to work with Noon
          </h2>
          <p className="w-[560px] text-[14px] leading-[24px] text-[#888]">
            Each path uses the same contact route. The category just tells Noon
            which conversation to start from.
          </p>
        </RevealOnScroll>

        <StaggerReveal className="grid grid-cols-2 gap-[18px]" stagger={0.1} y={24}>
          {AREAS.map((area) => (
            <AreaCard key={area.title} area={area} />
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
