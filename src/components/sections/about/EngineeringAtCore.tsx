import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function EngineeringAtCore() {
  const logs = [
    { t: "00:00.1", color: "#444",    msg: "Initializing Maxwell Engine v2.6.0…" },
    { t: "00:00.4", color: "#0155f0", msg: "→  Scanning project structure (142 files)" },
    { t: "00:01.2", color: "#0155f0", msg: "→  Running type-safety checks…" },
    { t: "00:02.1", color: "#28C840", msg: "✓  TypeScript strict — 0 errors" },
    { t: "00:02.8", color: "#0155f0", msg: "→  Building production artifacts…" },
    { t: "00:04.3", color: "#28C840", msg: "✓  Build complete  2.4 MB → 1.1 MB gzip" },
    { t: "00:04.9", color: "#0155f0", msg: "→  Deploying to production edge…" },
    { t: "00:06.1", color: "#28C840", msg: "✓  Deployment successful · noon.dev" },
  ];

  const tree = [
    { indent: 0, label: "project-repo/",  dim: false },
    { indent: 1, label: "├ src/",          dim: true  },
    { indent: 2, label: "│  ├ app/",       dim: true  },
    { indent: 2, label: "│  ├ components/",dim: true  },
    { indent: 2, label: "│  └ lib/",       dim: true  },
    { indent: 1, label: "├ public/",       dim: true  },
    { indent: 1, label: "├ package.json",  dim: true  },
    { indent: 1, label: "├ tsconfig.json", dim: true  },
    { indent: 1, label: "└ next.config.ts",dim: true  },
  ];

  const tags = ["Architecture", "Type-safety", "Security"];

  return (
    <section className="relative mx-auto w-[1440px]">
      <div className="relative px-[156px] py-[57px]">
        <RevealOnScroll className="relative h-[431px] overflow-hidden rounded-[10px] border border-[rgba(232,237,247,0.09)] bg-[rgba(9,9,9,0.2)]">

          {/* Section heading */}
          <div className="absolute inset-x-0 top-[57px] flex flex-col items-center gap-[16px] text-center">
            <h2 className="text-[24px] font-semibold leading-[28.32px] tracking-tight text-[#e8edf7]">
              Engineering at its core.
            </h2>
            <p className="w-[664px] text-[14px] leading-[24px] text-[#888]">
              We do not deliver fragile prototypes. We develop digital products
              with industrial-grade architecture, 100% in code, ready to
              support the growth of your infrastructure.
            </p>
          </div>

          {/* Maxwell Engine Deployment dashboard mockup */}
          <div className="absolute inset-x-[120px] bottom-0 h-[269px] overflow-hidden rounded-t-[8px] border border-b-0 border-[rgba(232,237,247,0.08)] bg-[#090909]">

            {/* Title bar */}
            <div className="flex items-center gap-3 border-b border-[rgba(232,237,247,0.06)] px-4 py-[10px]">
              <div className="flex gap-[5px]">
                <span className="block h-[9px] w-[9px] rounded-full bg-[#FF5F57]" />
                <span className="block h-[9px] w-[9px] rounded-full bg-[#FEBC2E]" />
                <span className="block h-[9px] w-[9px] rounded-full bg-[#28C840]" />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#3a3a3a]">
                Interactive Workspace
              </span>
            </div>

            {/* Header row: title + QA badge */}
            <div className="flex items-center justify-between border-b border-[rgba(232,237,247,0.06)] px-5 py-[10px]">
              <div>
                <div className="flex items-center gap-[10px]">
                  <span className="text-[12px] font-semibold text-[#e8edf7]">
                    Maxwell Engine Deployment
                  </span>
                  <span className="rounded-full bg-[rgba(1,85,240,0.12)] px-2 py-[2px] font-mono text-[9px] text-[#0155f0]">
                    #NOON-2026
                  </span>
                </div>
                <div className="mt-[6px] flex gap-[6px]">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-[4px] rounded-[8px] bg-[rgba(232,237,247,0.04)] px-[7px] py-[2px] font-mono text-[8px] text-[#555]"
                    >
                      <span className="text-[#28C840]">✓</span>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* QA score */}
              <div className="flex items-baseline gap-[4px] rounded-[8px] bg-[rgba(40,200,64,0.07)] px-[12px] py-[6px]">
                <span className="font-mono text-[9px] text-[#28C840]">QA</span>
                <span className="font-mono text-[22px] font-bold leading-none text-[#28C840]">98</span>
                <span className="font-mono text-[9px] text-[#28C840]">/ 100</span>
              </div>
            </div>

            {/* Body: terminal + file tree */}
            <div className="flex h-[calc(100%-84px)]">

              {/* Terminal log */}
              <div className="flex-1 overflow-hidden px-5 py-[10px]">
                <div className="space-y-[5px] font-mono text-[9.5px] leading-[14px]">
                  {logs.map((log, i) => (
                    <div key={i} className="flex gap-[10px]">
                      <span className="shrink-0 text-[#2a2a2a]">[{log.t}]</span>
                      <span style={{ color: log.color }}>{log.msg}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* File tree */}
              <div className="w-[200px] shrink-0 border-l border-[rgba(232,237,247,0.05)] px-4 py-[10px]">
                <div className="space-y-[4px] font-mono text-[9px] leading-[13px]">
                  {tree.map((node, i) => (
                    <div
                      key={i}
                      className={node.dim ? "text-[#333]" : "text-[#666]"}
                    >
                      {node.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
