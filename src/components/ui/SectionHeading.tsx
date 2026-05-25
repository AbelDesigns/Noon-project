import Pill from "./Pill";

type SectionHeadingProps = {
  pill?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  titleSize?: "lg" | "xl";
};

export default function SectionHeading({
  pill,
  title,
  description,
  className = "",
  align = "left",
  titleSize = "lg",
}: SectionHeadingProps) {
  const titleClass =
    titleSize === "xl"
      ? "text-[36px] font-semibold leading-[40px] tracking-tight"
      : "text-[24px] font-semibold leading-[28.32px]";

  return (
    <div
      className={`flex flex-col gap-[15px] ${align === "center" ? "items-center text-center" : ""} ${className}`}
    >
      {pill ? (
        <div className="w-fit">
          <Pill>{pill}</Pill>
        </div>
      ) : null}
      <h2 className={`${titleClass} text-[#e8edf7]`}>{title}</h2>
      {description ? (
        <p className="text-[14px] leading-[23.8px] text-[#888]">{description}</p>
      ) : null}
    </div>
  );
}
