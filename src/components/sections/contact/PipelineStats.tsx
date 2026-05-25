import StaggerReveal from "@/components/ui/StaggerReveal";
import { PIPELINE_STATS } from "@/lib/content/contact";

export default function PipelineStats() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[156px] py-[40px]">
        <StaggerReveal
          className="grid grid-cols-3 divide-x divide-[rgba(232,237,247,0.09)] rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)]"
          stagger={0.12}
          y={20}
        >
          {PIPELINE_STATS.map((stat) => (
            <div key={stat.label} className="px-[33px] py-[33px]">
              <h3 className="font-mono text-[13px] uppercase tracking-[0.14em] text-[#666]">
                {stat.label}
              </h3>
              <p className="mt-[16px] text-[28px] font-semibold leading-[32px] tracking-tight text-[#e8edf7]">
                {stat.value}
              </p>
              <p className="mt-[16px] w-[294px] text-[14px] leading-[22px] text-[#888]">
                {stat.description}
              </p>
            </div>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
