"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PRIMARY_NAV } from "@/lib/content/nav";

type SiteHeaderProps = {
  /** Pathname-style key to highlight the active link (e.g. "/", "/about"). */
  current?: string;
};

export default function SiteHeader({ current = "/" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = menuOpen ? "hidden" : prev;
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 h-14 border-b border-white/5 bg-[#000000]/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1400px] items-center px-4 sm:px-6 lg:px-8">
          <a
            href="/"
            className="relative block h-[22px] w-[94px] shrink-0"
            aria-label="Noon home"
          >
            <Image
              src="/figma/logo-noon.png"
              alt="Noon"
              fill
              sizes="94px"
              className="object-contain object-left"
              priority
            />
          </a>

          <div className="hidden flex-1 items-center justify-center gap-6 md:flex md:gap-9">
            {PRIMARY_NAV.map((item) => {
              const isActive = item.href === current;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm transition-colors ${isActive ? "text-[#e8edf7]" : "text-[#e8edf7]/70 hover:text-[#e8edf7]"}`}
                >
                  {item.label}
                  {isActive ? (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#e8edf7]" />
                  ) : null}
                </a>
              );
            })}
          </div>

          <div className="flex-1 md:hidden" />

          <a
            href="#"
            className="flex h-8 shrink-0 items-center justify-center rounded-[10px] bg-[#e8edf7] px-4 text-sm font-medium text-black shadow-[inset_0_0_0_1px_rgba(18,0,197,0.34)] transition-colors hover:bg-white sm:px-6"
          >
            Sign up
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-white/10 text-[#e8edf7] transition-colors hover:bg-white/5 md:hidden"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <line x1="3.5" y1="3.5" x2="12.5" y2="12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="12.5" y1="3.5" x2="3.5" y2="12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1="2.5" y1="5" x2="13.5" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="2.5" y1="11" x2="13.5" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-14 z-40 border-b border-white/5 bg-[#000000]/95 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-[1400px] flex-col px-4 py-2">
            {PRIMARY_NAV.map((item) => {
              const isActive = item.href === current;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`border-b border-white/5 py-4 text-base transition-colors last:border-b-0 ${isActive ? "text-[#e8edf7]" : "text-[#e8edf7]/70 hover:text-[#e8edf7]"}`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      ) : null}
    </>
  );
}
