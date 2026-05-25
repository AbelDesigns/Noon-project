import Pill from "@/components/ui/Pill";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { CONTACT_ASIDE, HOW_IT_MOVES, OTHER_CHANNELS } from "@/lib/content/contact";

export default function ContactAside() {
  return (
    <RevealOnScroll as="aside" className="w-[320px]" y={28}>
      <div className="w-fit">
        <Pill>{CONTACT_ASIDE.pill}</Pill>
      </div>
      <h1 className="mt-[24px] text-[36px] font-semibold leading-[44px] tracking-tight text-[#e8edf7]">
        {CONTACT_ASIDE.heading}
      </h1>
      <p className="mt-[20px] text-[14px] leading-[24px] text-[#888]">
        {CONTACT_ASIDE.description}
      </p>

      {/* How it moves */}
      <div className="mt-[44px] rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] p-[29px]">
        <h3 className="font-mono text-[13px] uppercase tracking-[0.14em] text-[#666]">
          How it moves
        </h3>
        <div className="mt-[24px] flex flex-col gap-[16px]">
          {HOW_IT_MOVES.map((step, i) => (
            <div
              key={step.n}
              className={`flex gap-[14px] ${i > 0 ? "border-t border-[rgba(232,237,247,0.09)] pt-[16px]" : ""}`}
            >
              <div className="flex size-[28px] shrink-0 items-center justify-center rounded-[8px] border border-[rgba(232,237,247,0.15)] font-mono text-[12px] text-[#e8edf7]">
                {step.n}
              </div>
              <div>
                <h4 className="text-[16px] font-medium leading-[20px] text-[#e8edf7]">
                  {step.title}
                </h4>
                <p className="mt-[6px] text-[13px] leading-[20px] text-[#888]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Other channels */}
      <div className="mt-[26px] border-t border-[rgba(232,237,247,0.09)] pt-[26px]">
        <h4 className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#666]">
          Other channels
        </h4>
        <div className="mt-[14px] flex items-center gap-[24px]">
          {OTHER_CHANNELS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="text-[14px] text-[#e8edf7] underline decoration-[rgba(232,237,247,0.3)] underline-offset-4 transition-colors hover:decoration-[#e8edf7]"
            >
              {c.label}
            </a>
          ))}
        </div>
      </div>
    </RevealOnScroll>
  );
}
