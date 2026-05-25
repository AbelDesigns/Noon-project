import Pill from "@/components/ui/Pill";
import NumberBadge from "@/components/ui/NumberBadge";
import StaggerReveal from "@/components/ui/StaggerReveal";
import { OPERATING_STEPS, BOUNDARIES } from "@/lib/content/about";
import { ACCENT } from "@/lib/tokens";

function CrossOutIcon() {
  return (
    <div className="flex size-[32px] items-center justify-center rounded-[8px] border border-[rgba(232,237,247,0.15)] bg-[rgba(9,9,9,0.4)]">
      <svg viewBox="0 0 12 12" fill="none" className="size-[12px]">
        <path
          d="M3 3l6 6M9 3l-6 6"
          stroke="#888"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function OperatingVsBoundaries() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[156px] py-[46px]">
        <StaggerReveal className="grid grid-cols-2 gap-[24px]" stagger={0.15}>
          {/* Left: Operating model */}
          <div className="rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] p-[32px]">
            <Pill>Operating model</Pill>
            <div className="mt-[65px] flex flex-col gap-[24px]">
              {OPERATING_STEPS.map((step) => (
                <div key={step.n} className="flex gap-[20px]">
                  <NumberBadge n={step.n} accent={ACCENT.blue} size="md" />
                  <div className="flex-1">
                    <h3 className="text-[20px] font-semibold leading-[28px] text-[#e8edf7]">
                      {step.title}
                    </h3>
                    <p className="mt-[8px] w-[298px] text-[14px] leading-[21px] text-[#888]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Boundaries */}
          <div className="rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] p-[32px]">
            <Pill>Boundaries</Pill>
            <div className="mt-[65px] flex flex-col gap-[24px]">
              {BOUNDARIES.map((label, i) => (
                <div key={i} className="flex items-center gap-[20px]">
                  <CrossOutIcon />
                  <span className="text-[16px] leading-[24px] text-[#e8edf7]/85">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </StaggerReveal>
      </div>
    </section>
  );
}
