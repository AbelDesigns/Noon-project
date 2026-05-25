type PillProps = {
  children: React.ReactNode;
  width?: number;
};

export default function Pill({ children, width }: PillProps) {
  return (
    <div
      className="inline-flex h-[29px] items-center gap-2 rounded-lg border border-[rgba(232,237,247,0.09)] bg-[#000000] px-[14px]"
      style={width ? { width } : undefined}
    >
      <span className="h-px w-8 bg-[rgba(232,237,247,0.3)]" />
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#afafaf]">
        {children}
      </span>
    </div>
  );
}
