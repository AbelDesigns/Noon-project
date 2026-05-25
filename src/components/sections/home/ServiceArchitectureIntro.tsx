import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function ServiceArchitectureIntro() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[156px]">
        <RevealOnScroll className="relative h-[212px] w-[1128px] overflow-hidden rounded-[10px] border border-[rgba(232,237,247,0.09)]">
          <div className="absolute right-0 top-[25px] h-[162px] w-[435px]">
            <Image
              src="/figma/intro-decor.svg"
              alt=""
              fill
              sizes="435px"
              className="object-contain object-right-top"
              aria-hidden
            />
          </div>

          <SectionHeading
            pill="Offer"
            title="The service architecture"
            description="The order below is intentional: first define whether the work is a new build, an upgrade, ongoing support, or a diagnostic audit."
            className="relative z-10 ml-[64px] mt-[36px] w-[479px]"
          />
        </RevealOnScroll>
      </div>
    </section>
  );
}
