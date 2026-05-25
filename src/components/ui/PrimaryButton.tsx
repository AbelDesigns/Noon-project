import { ArrowRight } from "../icons";

type PrimaryButtonProps = {
  href: string;
  children: React.ReactNode;
  withArrow?: boolean;
  className?: string;
};

// Filled white pill button (e.g. "Review services", "Start with Maxwell").
export default function PrimaryButton({
  href,
  children,
  withArrow = true,
  className = "",
}: PrimaryButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex h-11 items-center gap-[7px] rounded-[10px] bg-[#e8edf7] px-[25px] text-[14px] font-semibold text-black transition-colors hover:bg-white ${className}`}
    >
      {children}
      {withArrow ? <ArrowRight className="size-4" /> : null}
    </a>
  );
}
