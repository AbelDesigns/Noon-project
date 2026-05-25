type OutlineButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

// Subtle-border button (e.g. "Contact Noon", "View services").
export default function OutlineButton({
  href,
  children,
  className = "",
}: OutlineButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex h-11 items-center rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[#000000] px-[25px] text-[14px] font-medium text-[#e8edf7] transition-colors hover:border-[rgba(232,237,247,0.2)] ${className}`}
    >
      {children}
    </a>
  );
}
