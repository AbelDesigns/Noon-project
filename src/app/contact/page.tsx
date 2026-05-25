import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ContactAside from "@/components/sections/contact/ContactAside";
import ContactForm from "@/components/sections/contact/ContactForm";
import PipelineStats from "@/components/sections/contact/PipelineStats";
import FAQ from "@/components/sections/shared/FAQ";
import ReadyToBuildBanner from "@/components/sections/shared/ReadyToBuildBanner";

export const metadata = {
  title: "Contact — Noon",
  description:
    "Tell us what you need. Use the form to send a structured request, or reach Noon directly at noon.message@gmail.com.",
};

export default function ContactPage() {
  return (
    <div className="relative w-full overflow-x-hidden">
      <SiteHeader current="/contact" />
      <section className="relative mx-auto w-[1440px]">
        <div className="px-[156px] pt-[140px] pb-[40px]">
          <div className="grid grid-cols-[320px_760px] gap-[48px]">
            <ContactAside />
            <ContactForm />
          </div>
        </div>
      </section>
      <PipelineStats />
      <FAQ />
      <ReadyToBuildBanner />
      <SiteFooter />
    </div>
  );
}
