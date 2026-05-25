"use client";
import { useEffect, useRef } from "react";

const PARAGRAPHS = [
  ["We don't develop generic software to meet", "a list of requirements."],
  [
    "We design, plan, and develop high-performance",
    "systems that meet your strict business constraints.",
  ],
  ["If you're ready to launch, select your pipeline below."],
];

export default function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // Reveal starts when section top is 85% down viewport, finishes before it leaves
      const scrolled = vh * 0.85 - rect.top;
      const range = rect.height + vh * 0.3;
      const progress = Math.max(0, Math.min(1, scrolled / range));

      const spans = spanRefs.current.filter(Boolean) as HTMLSpanElement[];
      spans.forEach((span, i) => {
        const threshold = i / Math.max(1, spans.length - 1);
        span.style.color = progress >= threshold ? "#e8edf7" : "#3a3a3a";
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  let wi = 0;

  return (
    <section ref={sectionRef} className="relative mx-auto w-[1440px]">
      <div className="px-[200px]">
        <div className="flex flex-col gap-[28px] text-[44px] font-semibold leading-[52px] tracking-tight">
          {PARAGRAPHS.map((lines, pi) => (
            <p key={pi}>
              {lines.map((line, li) => {
                const words = line.split(" ");
                return (
                  <span key={li}>
                    {words.map((word, wordIdx) => {
                      const idx = wi++;
                      return (
                        <span
                          key={idx}
                          ref={(el) => {
                            spanRefs.current[idx] = el;
                          }}
                          style={{
                            color: "#3a3a3a",
                            transition: "color 0.2s ease",
                          }}
                        >
                          {word}
                          {wordIdx < words.length - 1 ? " " : ""}
                        </span>
                      );
                    })}
                    {li < lines.length - 1 && <br />}
                  </span>
                );
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
