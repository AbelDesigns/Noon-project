import ArrowLink from "@/components/ui/ArrowLink";
import StaggerReveal from "@/components/ui/StaggerReveal";
import { OPPORTUNITIES_HERO } from "@/lib/content/opportunities";

export default function OpportunitiesHero() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <StaggerReveal
        className="flex flex-col items-center pt-[180px] pb-[80px]"
        stagger={0.15}
        y={24}
      >
        <h1 className="w-[640px] text-center text-[40px] font-bold leading-[48px] tracking-tight text-[#e8edf7]">
          {OPPORTUNITIES_HERO.heading}
        </h1>
        <p className="mt-[46px] w-[560px] text-center text-[16px] leading-[24px] text-[#888]">
          {OPPORTUNITIES_HERO.description}
        </p>
        <div className="mt-[46px]">
          <ArrowLink
            href={OPPORTUNITIES_HERO.cta.href}
            variant="outline"
            accent="rgba(232,237,247,0.15)"
          >
            {OPPORTUNITIES_HERO.cta.label}
          </ArrowLink>
        </div>
      </StaggerReveal>
    </section>
  );
}
