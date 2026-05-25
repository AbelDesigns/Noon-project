type NumberBadgeProps = {
  n: string;
  accent?: string;
  size?: "sm" | "md" | "lg";
};

export default function NumberBadge({
  n,
  accent,
  size = "md",
}: NumberBadgeProps) {
  const sizeClasses = {
    sm: "size-[32px] text-[14px]",
    md: "size-[40px] text-[16px]",
    lg: "size-[44px] text-[18px]",
  }[size];

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-[10px] border bg-[rgba(9,9,9,0.4)] font-medium text-[#e8edf7] ${sizeClasses}`}
      style={{ borderColor: accent ?? "rgba(232,237,247,0.15)" }}
    >
      {n}
    </div>
  );
}
