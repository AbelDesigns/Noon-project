type BulletProps = {
  children: React.ReactNode;
  accent: string;
  width?: number;
};

export default function Bullet({ children, accent, width }: BulletProps) {
  return (
    <div className="flex gap-[10px]">
      <span
        className="mt-[8px] inline-block size-[6px] shrink-0 rounded-full"
        style={{ backgroundColor: accent }}
      />
      <p
        className="text-[14px] leading-[24px] text-[#888]"
        style={width ? { width } : undefined}
      >
        {children}
      </p>
    </div>
  );
}
