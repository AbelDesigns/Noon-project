import PrimaryButton from "@/components/ui/PrimaryButton";
import OutlineButton from "@/components/ui/OutlineButton";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const CELL = 94;
const COL_X = [156, 250, 344, 438, 532, 626, 720, 814, 908, 1002, 1096, 1190];
const ROW_Y = [143, 237, 331, 425, 519, 613];

type Cell = { x: number; y: number; corner?: "tl" | "tr" | "bl" | "br" };

function buildCells(): Cell[] {
  const cells: Cell[] = [];
  for (const x of COL_X) cells.push({ x, y: ROW_Y[0] });
  for (const y of [ROW_Y[1], ROW_Y[2], ROW_Y[3]]) {
    cells.push({ x: COL_X[0], y });
    cells.push({ x: COL_X[COL_X.length - 1], y });
  }
  for (const x of COL_X) {
    cells.push({ x, y: ROW_Y[4] });
    cells.push({ x, y: ROW_Y[5] });
  }
  return cells.map((c) => {
    if (c.x === COL_X[0] && c.y === ROW_Y[0]) return { ...c, corner: "tl" };
    if (c.x === COL_X[COL_X.length - 1] && c.y === ROW_Y[0])
      return { ...c, corner: "tr" };
    if (c.x === COL_X[0] && c.y === ROW_Y[ROW_Y.length - 1])
      return { ...c, corner: "bl" };
    if (
      c.x === COL_X[COL_X.length - 1] &&
      c.y === ROW_Y[ROW_Y.length - 1]
    )
      return { ...c, corner: "br" };
    return c;
  });
}

const CELLS = buildCells();

const PILLS = [
  { x: 262, y: 179, color: "rgba(240,161,39,0.3)", label: "Upgrade" },
  { x: 357, y: 633, color: "rgba(69,222,196,0.3)", label: "Eng" },
  { x: 357, y: 664, color: "rgba(69,222,196,0.3)", label: "Support" },
  { x: 1025, y: 541, color: "rgba(240,161,39,0.3)", label: "Tech" },
  { x: 1025, y: 568, color: "rgba(240,161,39,0.3)", label: "Audit" },
  { x: 1205, y: 259, color: "rgba(44,140,225,0.3)", label: "Custom" },
  { x: 1205, y: 287, color: "rgba(44,140,225,0.3)", label: "Dev" },
];

function HeroPill({
  x,
  y,
  color,
  children,
}: {
  x: number;
  y: number;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="absolute z-10 flex items-center justify-center rounded-[8px] bg-[#1a1a1a] px-[7.6px] py-[3.8px]"
      style={{
        left: x,
        top: y,
        borderWidth: 1.14,
        borderStyle: "solid",
        borderColor: color,
      }}
    >
      <span
        className="whitespace-nowrap text-[13px] text-[#e8edf7]/70"
        style={{ lineHeight: "14.3px" }}
      >
        {children}
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative mx-auto h-[752px] w-[1440px] overflow-hidden">
      {CELLS.map((c, i) => {
        const corner =
          c.corner === "tl"
            ? "rounded-tl-[10px]"
            : c.corner === "tr"
              ? "rounded-tr-[10px]"
              : c.corner === "bl"
                ? "rounded-bl-[10px]"
                : c.corner === "br"
                  ? "rounded-br-[10px]"
                  : "";
        return (
          <div
            key={i}
            className={`absolute size-[${CELL}px] border-[0.525px] border-[rgba(232,237,247,0.09)] ${corner}`}
            style={{ left: c.x, top: c.y, width: CELL, height: CELL }}
          />
        );
      })}

      <svg
        className="pointer-events-none absolute inset-0"
        width="1440"
        height="752"
        viewBox="0 0 1440 752"
        fill="none"
      >
        <line x1="250" y1="613" x2="343" y2="612.02" stroke="rgba(232,237,247,0.35)" strokeWidth="1" />
        <line x1="344" y1="237" x2="438" y2="237" stroke="rgba(232,237,247,0.35)" strokeWidth="1" />
        <line x1="1190" y1="237" x2="1190" y2="331" stroke="rgba(232,237,247,0.35)" strokeWidth="1" />
        <line x1="1002" y1="613" x2="1002" y2="519" stroke="rgba(232,237,247,0.35)" strokeWidth="1" />
        <path
          d="M1002 519 L998 525 M1002 519 L1006 525"
          stroke="rgba(232,237,247,0.35)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      {PILLS.map((p) => (
        <HeroPill key={`${p.x}-${p.y}`} {...p}>
          {p.label}
        </HeroPill>
      ))}

      {/* H1 */}
      <RevealOnScroll
        className="absolute left-1/2 top-[273px] z-10 w-[627px] -translate-x-1/2 text-center"
        y={20}
        duration={0.8}
        delay={0.1}
      >
        <h1 className="text-[48px] font-bold leading-[48px] tracking-tight">
          <span className="text-[#888]">Four ways</span>
          <span className="text-[#e8edf7]"> Noon </span>
          <span className="text-[#888]">helps teams move from problem</span>
          <span className="text-[#e8edf7]"> to working software.</span>
        </h1>
      </RevealOnScroll>

      {/* Descripción */}
      <RevealOnScroll
        className="absolute left-1/2 top-[435px] z-10 w-[692px] -translate-x-1/2 text-center text-[14px] leading-[23.8px] text-[#888]"
        y={16}
        duration={0.75}
        delay={0.25}
      >
        <p>
          Noon covers four primary needs: building new software, upgrading what
          already exists, supporting the technology operation, and auditing the
          business technology stack before decisions are made.
        </p>
      </RevealOnScroll>

      {/* Botones */}
      <RevealOnScroll
        className="absolute left-1/2 top-[501px] z-10 flex -translate-x-1/2 items-center gap-[15.5px]"
        y={12}
        duration={0.7}
        delay={0.4}
      >
        <PrimaryButton href="/#services">Review services</PrimaryButton>
        <OutlineButton href="/contact">Contact Noon</OutlineButton>
      </RevealOnScroll>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-b from-transparent to-[#000000]" />
    </section>
  );
}
