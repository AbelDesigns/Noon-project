import Pill from "@/components/ui/Pill";
import InputField from "@/components/ui/InputField";
import SelectField from "@/components/ui/SelectField";
import Textarea from "@/components/ui/Textarea";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { Mail, ChevronDown } from "@/components/icons";
import { REQUEST_CATEGORIES, SPECIFIC_ROUTES } from "@/lib/content/contact";

export default function ContactForm() {
  return (
    <RevealOnScroll delay={0.15} y={28}>
      <form className="w-[760px] rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] p-[48px]">
        {/* Step 01: Route */}
        <div className="w-fit">
          <Pill>01 Route</Pill>
        </div>
        <p className="mt-[28px] text-[16px] leading-[24px] text-[#888]">
          Choose the closest path. Noon can adjust it after review.
        </p>
        <div className="mt-[32px] grid grid-cols-2 gap-[24px]">
          <SelectField
            name="request_category"
            label="Request category"
            options={REQUEST_CATEGORIES}
            defaultValue={REQUEST_CATEGORIES[0]}
          />
          <SelectField
            name="specific_route"
            label="Specific route"
            options={SPECIFIC_ROUTES}
            defaultValue={SPECIFIC_ROUTES[0]}
          />
        </div>

        {/* Step 02: Contact */}
        <div className="mt-[44px] w-fit">
          <Pill>02 Contact</Pill>
        </div>
        <div className="mt-[28px] grid grid-cols-2 gap-[24px]">
          <InputField name="full_name" label="Full name" placeholder="Your name" />
          <InputField
            name="email"
            label="Email"
            type="email"
            placeholder="you@example.com"
          />
        </div>

        {/* Step 03: Content */}
        <div className="mt-[44px] w-fit">
          <Pill>03 Contact</Pill>
        </div>
        <p className="mt-[28px] text-[16px] leading-[24px] text-[#888]">
          Focus on the problem, outcome, and any deadline or constraint.
        </p>
        <div className="mt-[24px]">
          <Textarea
            name="message"
            label="What do you need?"
            rows={6}
            placeholder="Describe the business problem, the desired outcome, and the kind of software or support you need."
          />
        </div>

        {/* Advanced options toggle */}
        <button
          type="button"
          className="mt-[20px] inline-flex items-center gap-[8px] text-[14px] text-[#e8edf7] underline decoration-[rgba(232,237,247,0.3)] underline-offset-4 transition-colors hover:decoration-[#e8edf7]"
        >
          View advanced options
          <ChevronDown className="size-[11px]" />
        </button>

        {/* Submit + footer note */}
        <div className="mt-[44px] flex flex-col gap-[24px]">
          <button
            type="submit"
            className="inline-flex h-[48px] w-fit items-center gap-[12px] rounded-[10px] bg-[#e8edf7] px-[30px] text-[14px] font-semibold text-black transition-colors hover:bg-white"
          >
            Send inquiry
            <Mail className="size-[18px]" />
          </button>
          <p className="text-[14px] leading-[24px] text-[#888]">
            Prefer email instead? You can still reach Noon directly at{" "}
            <a
              href="mailto:noon.message@gmail.com"
              className="text-[#e8edf7] underline decoration-[rgba(232,237,247,0.3)] underline-offset-4 hover:decoration-[#e8edf7]"
            >
              noon.message@gmail.com
            </a>
            .
          </p>
        </div>
      </form>
    </RevealOnScroll>
  );
}
