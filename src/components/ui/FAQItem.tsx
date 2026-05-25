"use client";

import { useState } from "react";
import { ChevronDown } from "../icons";

type FAQItemProps = {
  question: string;
  answer: string;
  defaultOpen?: boolean;
};

export default function FAQItem({
  question,
  answer,
  defaultOpen = false,
}: FAQItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[rgba(232,237,247,0.09)] py-[26px]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start justify-between gap-[24px] text-left"
        aria-expanded={open}
      >
        <span className="text-[16px] font-medium leading-[24px] text-[#e8edf7]">
          {question}
        </span>
        <ChevronDown
          className={`mt-[8px] size-[14px] shrink-0 text-[#888] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <p className="mt-[12px] max-w-[570px] text-[14px] leading-[23px] text-[#888]">
          {answer}
        </p>
      ) : null}
    </div>
  );
}
