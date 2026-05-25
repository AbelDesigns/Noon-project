import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import OpportunitiesHero from "@/components/sections/opportunities/OpportunitiesHero";
import AreasGrid from "@/components/sections/opportunities/AreasGrid";
import HowItWorks from "@/components/sections/opportunities/HowItWorks";
import ReadyToBuildBanner from "@/components/sections/shared/ReadyToBuildBanner";

export const metadata = {
  title: "Opportunities — Noon",
  description:
    "Four ways to be part of the Noon ecosystem: Invest, Sellers, Developers, Partners.",
};

export default function OpportunitiesPage() {
  return (
    <div className="relative w-full overflow-x-hidden">
      <SiteHeader />
      <OpportunitiesHero />
      <AreasGrid />
      <HowItWorks />
      <ReadyToBuildBanner />
      <SiteFooter />
    </div>
  );
}
