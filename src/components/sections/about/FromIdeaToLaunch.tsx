import RevealOnScroll from "@/components/ui/RevealOnScroll";
import StaggerReveal from "@/components/ui/StaggerReveal";
import { LAUNCH_STEPS, TERMINAL_LINES } from "@/lib/content/about";

function Terminal() {
  return (
    <div className="h-[300px] overflow-hidden rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[#0a0a0a]">
      <div className="flex h-[25px] items-center justify-between border-b border-[rgba(232,237,247,0.09)] px-[20px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#666]">
          noon-pipeline ~ bash
        </span>
        <span className="font-mono text-[11px] text-[#666]">●●●</span>
      </div>
      <div className="flex h-[calc(100%-25px-33px)] flex-col gap-[8px] p-[25px] font-mono text-[12px] leading-[16px]">
        {TERMINAL_LINES.map((line, i) => {
          const color =
            line.type === "command"
              ? "text-[#e8edf7]"
              : line.type === "log"
                ? "text-[#45dec4]"
                : line.type === "success"
                  ? "text-[#7ed957]"
                  : line.type === "info"
                    ? "text-[#f0a127]"
                    : "text-[#666]";
          return (
            <div key={i} className={color}>
              {line.text}
            </div>
          );
        })}
      </div>
      <div className="flex h-[33px] items-center justify-between border-t border-[rgba(232,237,247,0.09)] px-[20px]">
        <span className="font-mono text-[11px] text-[#666]">
          ACTIVE_FLOW: STEP_1/4
        </span>
        <span className="font-mono text-[11px] text-[#666]">
          maxwell.noon.dev
        </span>
      </div>
    </div>
  );
}

export default function FromIdeaToLaunch() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[156px] py-[80px]">
        <RevealOnScroll className="mb-[48px] flex flex-col gap-[12px]" y={20}>
          <h2 className="text-[28px] font-semibold leading-[36px] tracking-tight text-[#e8edf7]">
            From idea to launch
          </h2>
          <p className="text-[14px] leading-[20px] text-[#888]">
            We combine advanced automated workflows and human expertise to build
            and deploy.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-[495px_1fr] gap-[32px]">
          <StaggerReveal className="flex flex-col gap-[16px]" stagger={0.08} y={18}>
            {LAUNCH_STEPS.map((step) => (
              <div
                key={step.n}
                className="flex h-[54px] items-center gap-[16px] rounded-[8px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] px-[17px]"
              >
                <span className="font-mono text-[14px] text-[#666]">
                  {step.n}
                </span>
                <span className="text-[14px] leading-[20px] text-[#e8edf7]">
                  {step.title}
                </span>
              </div>
            ))}
          </StaggerReveal>

          <RevealOnScroll delay={0.2} y={24}>
            <Terminal />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
