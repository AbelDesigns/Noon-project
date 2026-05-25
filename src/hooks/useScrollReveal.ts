"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  /** Desplazamiento vertical inicial en px (default 40) */
  y?: number;
  /** Opacidad inicial (default 0) */
  opacity?: number;
  /** Duración de la animación en segundos (default 0.7) */
  duration?: number;
  /** Easing (default "power3.out") */
  ease?: string;
  /** Delay adicional en segundos (default 0) */
  delay?: number;
  /** Punto del viewport donde se dispara: "top 85%" por defecto */
  start?: string;
}

/**
 * Aplica una animación de entrada por scroll al elemento referenciado.
 * Usa GSAP ScrollTrigger internamente y se limpia al desmontar.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      y = 40,
      opacity = 0,
      duration = 0.7,
      ease = "power3.out",
      delay = 0,
      start = "top 88%",
    } = options;

    // Estado inicial invisible
    gsap.set(el, { y, opacity });

    const tween = gsap.to(el, {
      y: 0,
      opacity: 1,
      duration,
      ease,
      delay,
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

  return ref;
}
