import PrimaryButton from "@/components/ui/PrimaryButton";
import OutlineButton from "@/components/ui/OutlineButton";
import StaggerReveal from "@/components/ui/StaggerReveal";
import { ABOUT_HERO } from "@/lib/content/about";

export default function AboutHero() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <StaggerReveal
        className="flex flex-col items-center pt-[180px] pb-[80px]"
        stagger={0.15}
        y={24}
      >
        <h1 className="w-[844px] text-center text-[40px] font-bold leading-[48px] tracking-tight text-[#e8edf7]">
          {ABOUT_HERO.heading}
        </h1>
        <p className="mt-[46px] w-[463px] text-center text-[16px] leading-[24px] text-[#888]">
          {ABOUT_HERO.description}
        </p>
        <div className="mt-[46px] flex items-center gap-[16px]">
          <PrimaryButton href={ABOUT_HERO.primaryCta.href}>
            {ABOUT_HERO.primaryCta.label}
          </PrimaryButton>
          <OutlineButton href={ABOUT_HERO.secondaryCta.href}>
            {ABOUT_HERO.secondaryCta.label}
          </OutlineButton>
        </div>
      </StaggerReveal>
    </section>
  );
}
