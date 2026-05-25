import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import Hero from "@/components/sections/home/Hero";
import ServiceArchitectureIntro from "@/components/sections/home/ServiceArchitectureIntro";
import Services from "@/components/sections/home/Services";
import Statement from "@/components/sections/home/Statement";
import DecisionGuide from "@/components/sections/home/DecisionGuide";
import MaxwellCTABanner from "@/components/sections/shared/MaxwellCTABanner";

export default function Home() {
  return (
    <div className="relative w-full overflow-x-hidden">
      <SiteHeader current="/" />
      <div className="flex flex-col gap-24">
        <Hero />
        <ServiceArchitectureIntro />
        <Services />
        <Statement />
        <DecisionGuide />
        <MaxwellCTABanner />
        <SiteFooter />
      </div>
    </div>
  );
}
