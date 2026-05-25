import { ArrowRight } from "../icons";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  accent?: string;
  variant?: "outline" | "ghost";
  className?: string;
};

export default function ArrowLink({
  href,
  children,
  accent,
  variant = "outline",
  className = "",
}: ArrowLinkProps) {
  const baseClasses =
    "inline-flex h-10 w-fit items-center gap-[10px] rounded-[10px] px-[25px] text-[14px] font-medium text-[#e8edf7] transition-colors";

  const variantClasses =
    variant === "ghost"
      ? "hover:bg-white/5"
      : "border bg-[rgba(9,9,9,0.4)] hover:bg-[rgba(9,9,9,0.6)]";

  return (
    <a
      href={href}
      className={`${baseClasses} ${variantClasses} ${className}`}
      style={accent && variant === "outline" ? { borderColor: accent } : undefined}
    >
      {children}
      <ArrowRight className="size-4" />
    </a>
  );
}
