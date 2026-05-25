import Pill from "@/components/ui/Pill";
import FAQItem from "@/components/ui/FAQItem";
import ArrowLink from "@/components/ui/ArrowLink";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { FAQ_ITEMS } from "@/lib/content/faq";

export default function FAQ() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[156px] py-[40px]">
        <RevealOnScroll className="relative h-[860px] overflow-hidden rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.15)]" y={28}>
          {/* Vertical divider at column boundary */}
          <div className="absolute inset-y-0 left-[365px] w-px bg-[rgba(232,237,247,0.09)]" />

          <div className="grid h-full grid-cols-[365px_1fr]">
            {/* Left aside */}
            <aside className="flex flex-col gap-[24px] p-[35px]">
              <div className="w-fit">
                <Pill>FAQ</Pill>
              </div>
              <h2 className="text-[36px] font-semibold leading-[48px] tracking-tight text-[#e8edf7]">
                Common
                <br />
                questions
              </h2>
              <p className="w-[288px] text-[14px] leading-[23px] text-[#888]">
                Everything you need to know about working with Noon. Can&apos;t
                find what you&apos;re looking for? Start a conversation with
                Maxwell.
              </p>
              <div className="mt-[24px]">
                <ArrowLink href="#" variant="ghost">
                  Ask Maxwell
                </ArrowLink>
              </div>
            </aside>

            {/* Right: questions list */}
            <div className="flex flex-col px-[35px] py-[15px]">
              {FAQ_ITEMS.map((item, i) => (
                <FAQItem
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  defaultOpen={i === 0}
                />
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
