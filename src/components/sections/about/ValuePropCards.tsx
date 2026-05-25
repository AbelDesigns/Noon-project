import Image from "next/image";
import StaggerReveal from "@/components/ui/StaggerReveal";
import { VALUE_PROPS, type ValueProp } from "@/lib/content/about";

function IconBox({ iconSrc }: { iconSrc: string }) {
  return (
    <Image
      src={iconSrc}
      alt=""
      width={32}
      height={32}
      unoptimized
    />
  );
}

function FileExplorerMockup() {
  return (
    <div className="mt-auto w-[547px] overflow-hidden rounded-[8px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.4)]">
      <div className="flex h-[33px] items-center justify-between border-b border-[rgba(232,237,247,0.09)] px-[16px]">
        <span className="text-[11px] uppercase tracking-[0.1em] text-[#666]">
          your-project
        </span>
        <div className="flex gap-[6px]">
          <span className="size-[8px] rounded-full bg-[#3a3a3a]" />
          <span className="size-[8px] rounded-full bg-[#3a3a3a]" />
          <span className="size-[8px] rounded-full bg-[#3a3a3a]" />
        </div>
      </div>
      <div className="p-[16px] font-mono text-[12px] leading-[20px] text-[#888]">
        <div className="text-[#e8edf7]">📂 your-project/</div>
        <div className="ml-[14px] text-[#666]">├── src/</div>
        <div className="ml-[28px] text-[#666]">│ ├── components/</div>
        <div className="ml-[28px] text-[#666]">│ └── lib/</div>
        <div className="ml-[14px] text-[#666]">└── package.json</div>
      </div>
    </div>
  );
}

function FeatureCard({ vp }: { vp: ValueProp }) {
  return (
    <article className="relative flex h-[480px] flex-col rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] p-[33px]">
      <IconBox iconSrc={vp.iconSrc} />
      <h3 className="mt-[54px] w-[448px] text-[24px] font-semibold leading-[32px] text-[#e8edf7]">
        {vp.title}
      </h3>
      <p className="mt-[11px] w-[448px] text-[14px] leading-[20px] text-[#888]">
        {vp.description}
      </p>
      <FileExplorerMockup />
    </article>
  );
}

function CompactCard({ vp }: { vp: ValueProp }) {
  return (
    <article className="relative flex h-[228px] flex-col justify-between rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] p-[25px]">
      <div className="flex items-start justify-between">
        <IconBox iconSrc={vp.iconSrc} />
        {vp.badge ? (
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#666]">
            {vp.badge}
          </span>
        ) : null}
      </div>
      <div>
        <h3 className="text-[20px] font-semibold leading-[24px] text-[#e8edf7]">
          {vp.title}
        </h3>
        <p className="mt-[10px] text-[14px] leading-[20px] text-[#888]">
          {vp.description}
        </p>
      </div>
      <div className="flex h-[28px] items-center gap-[6px] rounded-[8px] border border-[rgba(232,237,247,0.09)] px-[12px]">
        <span
          className="size-[6px] rounded-full"
          style={{ backgroundColor: vp.accent }}
        />
        <span className="text-[12px] leading-[14px] text-[#888]">
          Progress: defined → delivered
        </span>
      </div>
    </article>
  );
}

function WideCard({
  vp,
  illustration,
}: {
  vp: ValueProp;
  illustration: React.ReactNode;
}) {
  return (
    <article className="relative flex h-[210px] items-start gap-[24px] overflow-hidden rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)] p-[25px]">
      <div className="flex-1">
        <IconBox iconSrc={vp.iconSrc} />
        <h3 className="mt-[14px] text-[24px] font-semibold leading-[28px] text-[#e8edf7]">
          {vp.title}
        </h3>
        <p className="mt-[10px] text-[14px] leading-[20px] text-[#888]">
          {vp.description}
        </p>
      </div>
      <div className="flex size-[96px] shrink-0 items-center justify-center text-[#e8edf7]/60">
        {illustration}
      </div>
    </article>
  );
}

export default function ValuePropCards() {
  const [feature, clear, ai, enterprise, ownership] = VALUE_PROPS;
  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="px-[156px] py-[40px]">
        <StaggerReveal className="grid grid-cols-[600px_506px] gap-[22px]" stagger={0.12} y={28}>
          <FeatureCard vp={feature} />
          <div className="flex flex-col gap-[24px]">
            <CompactCard vp={clear} />
            <CompactCard vp={ai} />
          </div>
        </StaggerReveal>

        <StaggerReveal className="mt-[27px] grid grid-cols-2 gap-[22px]" stagger={0.12} y={28}>
          <WideCard vp={enterprise} illustration={<Image src="/figma/card-enterprise.svg" alt="" width={96} height={96} unoptimized />} />
          <WideCard vp={ownership} illustration={<Image src="/figma/card-ownership.svg" alt="" width={96} height={96} unoptimized />} />
        </StaggerReveal>
      </div>
    </section>
  );
}
