"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  start?: string;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Envuelve cualquier bloque y le aplica fade + slide-up al entrar en viewport.
 */
export default function RevealOnScroll({
  children,
  className,
  y = 36,
  duration = 0.75,
  delay = 0,
  ease = "power3.out",
  start = "top 88%",
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { y, opacity: 0 });

    const tween = gsap.to(el, {
      y: 0,
      opacity: 1,
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: el,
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

  // @ts-expect-error – Tag dinámico
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
