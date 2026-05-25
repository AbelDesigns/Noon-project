import StaggerReveal from "@/components/ui/StaggerReveal";

export default function StatementWithGrid() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="flex h-[562px] items-center justify-center">
        <StaggerReveal
          className="flex flex-col items-center gap-[36px] text-center"
          stagger={0.15}
          y={20}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666]">
            Actual results
          </p>
          <h2 className="w-[551px] text-[40px] font-semibold leading-[48px] tracking-tight text-[#e8edf7]">
            We don&apos;t build software. We solve business problems with code.
          </h2>
          <p className="w-[440px] text-[14px] leading-[21px] text-[#888]">
            Let Maxwell audit your idea and generate a preliminary technical
            roadmap in minutes. No commitments, just real engineering.
          </p>
        </StaggerReveal>
      </div>
    </section>
  );
}
