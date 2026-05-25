import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import AboutHero from "@/components/sections/about/AboutHero";
import ValuePropCards from "@/components/sections/about/ValuePropCards";
import FromIdeaToLaunch from "@/components/sections/about/FromIdeaToLaunch";
import StatementWithGrid from "@/components/sections/about/StatementWithGrid";
import EngineeringAtCore from "@/components/sections/about/EngineeringAtCore";
import OperatingVsBoundaries from "@/components/sections/about/OperatingVsBoundaries";
import TechStackBand from "@/components/sections/about/TechStackBand";
import FAQ from "@/components/sections/shared/FAQ";
import ReadyToBuildBanner from "@/components/sections/shared/ReadyToBuildBanner";

export const metadata = {
  title: "About — Noon",
  description:
    "A technology development company built around real delivery. We define exactly what to build, build it, and deliver it in code you own.",
};

export default function AboutPage() {
  return (
    <div className="relative w-full overflow-x-hidden">
      <SiteHeader current="/about" />
      <AboutHero />
      <ValuePropCards />
      <FromIdeaToLaunch />
      <StatementWithGrid />
      <EngineeringAtCore />
      <OperatingVsBoundaries />
      <TechStackBand />
      <FAQ />
      <ReadyToBuildBanner />
      <SiteFooter />
    </div>
  );
}
