"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  children: React.ReactNode;
  className?: string;
  /** Selector de los hijos a animar (default: ":scope > *") */
  childSelector?: string;
  stagger?: number;
  y?: number;
  duration?: number;
  ease?: string;
  start?: string;
}

/**
 * Anima los hijos directos en cascada al entrar en el viewport.
 */
export default function StaggerReveal({
  children,
  className,
  childSelector = ":scope > *",
  stagger = 0.1,
  y = 28,
  duration = 0.65,
  ease = "power3.out",
  start = "top 88%",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const items = Array.from(
      container.querySelectorAll<HTMLElement>(childSelector)
    );
    if (!items.length) return;

    gsap.set(items, { y, opacity: 0 });

    const tween = gsap.to(items, {
      y: 0,
      opacity: 1,
      duration,
      ease,
      stagger,
      scrollTrigger: {
        trigger: container,
        start,
        toggleActions: "play none none none",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
