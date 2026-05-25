import Image from "next/image";
import { ExternalLink } from "../icons";
import {
  FOOTER_MAIN,
  FOOTER_MORE,
  FOOTER_LEGAL,
  SOCIAL_LINKS,
} from "@/lib/content/nav";

function Social({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-[4px] text-[14px] text-[#e8edf7]/80 transition-colors hover:text-[#e8edf7]"
    >
      {label}
      <ExternalLink className="size-3" />
    </a>
  );
}

function FooterNavColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h4 className="text-[14px] font-semibold leading-[20px] text-[#e8edf7]">
        {title}
      </h4>
      <ul className="mt-[16px] flex flex-col gap-[16px]">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-[14px] leading-[20px] text-[#e8edf7]/80 transition-colors hover:text-[#e8edf7]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="relative mx-auto w-[1440px] border-t border-[rgba(232,237,247,0.09)]">
      <div className="h-[318px] px-[68px] pt-[37px]">
        <div className="grid grid-cols-[396.5px_1fr_420px] gap-[136px]">
          <div>
            <a href="/" className="relative block h-[28px] w-[120px]">
              <Image
                src="/figma/logo-noon.png"
                alt="Noon"
                fill
                sizes="120px"
                className="object-contain object-left"
              />
            </a>
            <p className="mt-[46px] w-[328.5px] text-[14px] leading-[20.375px] text-[#e8edf7]/80">
              From idea to production. Every project ships as real, working
              software you own.
            </p>
            <div className="mt-[43.5px] flex items-center gap-[24px]">
              {SOCIAL_LINKS.map((s) => (
                <Social key={s.label} {...s} />
              ))}
            </div>
          </div>

          <div />

          <div className="grid grid-cols-2 gap-x-[64px]">
            <FooterNavColumn title="Main" links={FOOTER_MAIN} />
            <FooterNavColumn title="More" links={FOOTER_MORE} />
          </div>
        </div>

        <div className="mt-[32px] flex items-center justify-between border-t border-[rgba(232,237,247,0.09)] pt-[21px]">
          <p className="text-[11px] leading-[14px] text-[#e8edf7]/60">
            2026 Noon. All rights reserved.
          </p>
          <ul className="flex gap-[19.4px]">
            {FOOTER_LEGAL.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[11px] leading-[14px] text-[#e8edf7]/60 transition-colors hover:text-[#e8edf7]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
