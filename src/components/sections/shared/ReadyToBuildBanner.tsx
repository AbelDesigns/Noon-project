import { ArrowRight } from "@/components/icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function ReadyToBuildBanner() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="relative h-[247px] w-full">
        <RevealOnScroll className="absolute inset-x-[156px] top-0 h-[176px] overflow-hidden rounded-[10px] bg-[#1200c5]" y={24}>
          <div
            className="pointer-events-none absolute -right-[133px] -top-[133px] size-[400px] rounded-full opacity-90"
            style={{
              background:
                "radial-gradient(circle, rgba(124,92,255,0.95) 0%, rgba(18,0,197,0) 70%)",
              filter: "blur(40px)",
            }}
          />
          <div className="relative flex h-full flex-col items-center justify-center gap-[10px] text-center">
            <h2 className="text-[24px] font-semibold leading-[28.32px] text-[#e8edf7]">
              Ready to build?
            </h2>
            <p className="flex items-center gap-[10px] text-[14px] leading-[23.8px] text-[#e8edf7]/85">
              <a href="#" className="inline-flex items-center gap-[10px] hover:underline">
                Start a conversation with Maxwell or reach out directly.
                <ArrowRight className="size-4" />
              </a>
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
