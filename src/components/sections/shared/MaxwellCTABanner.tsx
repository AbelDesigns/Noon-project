import { ArrowRight } from "@/components/icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function MaxwellCTABanner() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <RevealOnScroll className="relative mx-auto h-[170px] w-[1127px] overflow-hidden rounded-[10px] bg-[#1200c5]" y={24}>
          <div
            className="pointer-events-none absolute -right-[133px] -top-[133px] size-[400px] rounded-full opacity-90"
            style={{
              background:
                "radial-gradient(circle, rgba(124,92,255,0.95) 0%, rgba(18,0,197,0) 70%)",
              filter: "blur(40px)",
            }}
          />
          <div className="relative flex h-full items-center justify-center">
            <a
              href="#"
              className="flex items-center gap-[14px] text-[24px] font-semibold leading-[28.32px] text-[#e8edf7]"
            >
              Start building your idea with Maxwell here
              <ArrowRight className="size-5" />
            </a>
          </div>
      </RevealOnScroll>
    </section>
  );
}
