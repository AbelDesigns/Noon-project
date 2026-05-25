import Image from "next/image";
import ArrowLink from "@/components/ui/ArrowLink";
import Bullet from "@/components/ui/Bullet";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import type { Service } from "@/lib/content/services";

export default function ServiceCard({
  title,
  description,
  bullets,
  ctaLabel,
  imageSrc,
  imageAlt,
  accent,
  imagePosition,
}: Service) {
  const isRight = imagePosition === "right";

  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[156px]">
        <RevealOnScroll className="flex w-[1128px] overflow-hidden rounded-[10px] border border-[rgba(232,237,247,0.09)]">

          {/* Panel de imagen — izquierda */}
          {!isRight && (
            <div className="relative w-[342px] shrink-0 self-stretch border-r border-[rgba(232,237,247,0.09)]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="342px"
                className="object-contain p-[40px]"
                unoptimized
              />
            </div>
          )}

          {/* Panel de texto */}
          <div className="flex flex-1 flex-col py-[57px] px-[65px]">
            <div className="flex flex-col gap-[18px]">
              <h3 className="text-[24px] font-semibold leading-[28.32px] text-[#e8edf7]">
                {title}
              </h3>
              <p className="w-[426px] text-[14px] leading-[24px] text-[#888]">
                {description}
              </p>
              <div className="flex flex-col gap-[16px]">
                {bullets.map((b, i) => (
                  <Bullet key={i} accent={accent} width={426}>
                    {b}
                  </Bullet>
                ))}
              </div>
              <div className="mt-[6px]">
                <ArrowLink href="#" accent={accent}>
                  {ctaLabel}
                </ArrowLink>
              </div>
            </div>
          </div>

          {/* Panel de imagen — derecha */}
          {isRight && (
            <div className="relative w-[342px] shrink-0 self-stretch border-l border-[rgba(232,237,247,0.09)]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="342px"
                className="object-contain p-[40px]"
                unoptimized
              />
            </div>
          )}

        </RevealOnScroll>
      </div>
    </section>
  );
}
