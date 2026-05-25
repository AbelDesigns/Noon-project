import Image from "next/image";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import StaggerReveal from "@/components/ui/StaggerReveal";

const ROW1 = [
  { key: "typescript", src: "/figma/logos/logo-typescript.svg", w: 32,  h: 32,  alt: "TypeScript" },
  { key: "supabase",   src: "/figma/logos/logo-supabase.svg",   w: 139, h: 28,  alt: "Supabase"   },
  { key: "react",      src: "/figma/logos/logo-react.svg",      w: 32,  h: 32,  alt: "React"      },
  { key: "cursor",     src: "/figma/logos/logo-cursor.svg",     w: 119, h: 28,  alt: "Cursor"     },
  { key: "nodejs",     src: "/figma/logos/logo-nodejs.svg",     w: 29,  h: 32,  alt: "Node.js"    },
];

const ROW2 = [
  { key: "vercel",  src: "/figma/logos/logo-vercel.svg",  w: 118, h: 24, alt: "Vercel"  },
  { key: "aws",     src: "/figma/logos/logo-aws.svg",     w: 38,  h: 24, alt: "AWS"     },
  { key: "openai",  src: "/figma/logos/logo-openai.svg",  w: 102, h: 28, alt: "OpenAI"  },
  { key: "nextjs",  src: "/figma/logos/logo-nextjs.svg",  w: 32,  h: 32, alt: "Next.js" },
  { key: "github",  src: "/figma/logos/logo-github.svg",  w: 105, h: 24, alt: "GitHub"  },
];

export default function TechStackBand() {
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[156px]">
        <div className="rounded-[10px] border border-[rgba(232,237,247,0.09)] px-[42px] py-[40px]">
          <p className="text-[14px] leading-[24px] text-[#888]">
            Technology choices follow the product, not the other way around.
            Every project is delivered in code you own and can hand off to any
            developer.
          </p>

          <StaggerReveal className="mt-[40px] flex items-center justify-between" stagger={0.07} y={16}>
            {ROW1.map((logo) => (
              <div key={logo.key} className="flex items-center opacity-[0.25] transition-opacity duration-300 hover:opacity-100">
                <Image
                  src={logo.src}
                  width={logo.w}
                  height={logo.h}
                  alt={logo.alt}
                  unoptimized
                />
              </div>
            ))}
          </StaggerReveal>

          <StaggerReveal className="mt-[36px] flex items-center justify-between" stagger={0.07} y={16}>
            {ROW2.map((logo) => (
              <div key={logo.key} className="flex items-center opacity-[0.25] transition-opacity duration-300 hover:opacity-100">
                <Image
                  src={logo.src}
                  width={logo.w}
                  height={logo.h}
                  alt={logo.alt}
                  unoptimized
                />
              </div>
            ))}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
