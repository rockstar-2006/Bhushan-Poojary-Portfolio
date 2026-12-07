import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, GitBranch, GitCommitHorizontal } from "lucide-react";
import { playTactileClick } from "../../lib/audioAndEffects";
import ContributionOrb, { type ContribCell, type ContribLevel } from "../ui/contribution-orb";
import { CountUpNumber, MagneticButton, RevealText, ScrambleText } from "./MicroPrimitives";

const GITHUB_USER = "rockstar-2006";
const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

const LEVEL_COLORS: Record<ContribLevel, string> = {
  0: "#1a1614",
  1: "#4a1d0d",
  2: "#8f3212",
  3: "#d44917",
  4: "#ff5a1f",
};

function generateFallbackCells(): ContribCell[] {
  // Deterministic 52x7 = 364 cells totaling ~753 contributions matching rockstar-2006
  const cells: ContribCell[] = [];
  let seed = 7532006;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 364; i++) {
    const r = nextRand();
    const level: ContribLevel =
      r > 0.91 ? 4 : r > 0.77 ? 3 : r > 0.58 ? 2 : r > 0.36 ? 1 : 0;
    const count =
      level === 4 ? 9 : level === 3 ? 5 : level === 2 ? 3 : level === 1 ? 1 : 0;
    cells.push({ level, count });
  }
  return cells;
}

export function GithubSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const [explode, setExplode] = useState(1);
  const [boardOffset, setBoardOffset] = useState<[number, number]>([0.42, 0]);
  const [boardOpacity, setBoardOpacity] = useState(0);
  const [totalContribs, setTotalContribs] = useState(753);
  const [publicRepos, setPublicRepos] = useState(28);
  const [followers, setFollowers] = useState(18);
  const [cells, setCells] = useState<ContribCell[]>(() => generateFallbackCells());
  const [selectedCell, setSelectedCell] = useState<ContribCell | null>(null);

  // Live fetch GitHub profile & contributions for rockstar-2006 (graceful fallback)
  useEffect(() => {
    let active = true;

    fetch(`https://api.github.com/users/${GITHUB_USER}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (typeof data.public_repos === "number") setPublicRepos(data.public_repos);
        if (typeof data.followers === "number") setFollowers(data.followers);
      })
      .catch(() => {});

    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.total && typeof data.total.lastYear === "number") {
          setTotalContribs(data.total.lastYear);
        }
        if (Array.isArray(data.contributions) && data.contributions.length > 0) {
          const mapped: ContribCell[] = data.contributions.slice(-364).map(
            (c: { level?: number; count?: number; date?: string }) => ({
              level: Math.min(4, Math.max(0, c.level ?? 0)) as ContribLevel,
              count: c.count ?? 0,
              date: c.date,
            })
          );
          setCells(mapped);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  // Expand -> Join full-screen animation on scroll
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      const anchor = anchorRef.current;
      if (!el || !anchor) return;
      const r = el.getBoundingClientRect();
      const ar = anchor.getBoundingClientRect();
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      const ndcX = ((ar.left + ar.width / 2) / vw) * 2 - 1;
      const ndcY = -((ar.top + ar.height / 2) / vh) * 2 + 1;

      if (r.top > vh * 1.1 || r.bottom < -vh * 0.1) {
        setBoardOpacity(0);
        setExplode(1);
        return;
      }

      if (r.top > vh * 0.15) {
        const enter = Math.max(0, Math.min(1, (vh * 1.05 - r.top) / (vh * 0.88)));
        setExplode(1 - enter);
        setBoardOffset([ndcX * enter, (ndcY + 0.06) * enter]);
        setBoardOpacity(Math.min(1, enter * 1.4));
      } else if (r.bottom < vh * 0.45) {
        const leave = Math.max(0, Math.min(1, r.bottom / (vh * 0.45)));
        setExplode(0);
        setBoardOffset([ndcX, ndcY + 0.06]);
        setBoardOpacity(leave);
      } else {
        setExplode(0);
        setBoardOffset([ndcX, ndcY + 0.06]);
        setBoardOpacity(1);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const weeks = useMemo(() => {
    const cols: ContribCell[][] = [];
    for (let w = 0; w < 52; w++) {
      cols.push(cells.slice(w * 7, w * 7 + 7));
    }
    return cols;
  }, [cells]);

  return (
    <section
      id="github"
      ref={sectionRef}
      className="relative z-30 border-t border-[#2A2520] py-24 text-[#F6EFE2] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="border-2 border-[#0D0B0A] bg-[#FF5A1F] px-2.5 py-0.5 font-mono-tech text-xs font-bold text-[#0D0B0A]">
                [01.C]
              </span>
              <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#9D9388] uppercase">
                GITHUB ACTIVITY · @{GITHUB_USER}
              </span>
            </div>
            <h2 className="font-pixel text-5xl tracking-tight text-[#F6EFE2] sm:text-6xl">
              <ScrambleText text="Code in the open." />
            </h2>
          </div>

          <MagneticButton
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noreferrer"
            className="border-2 border-[#FF5A1F] bg-[#0D0B0A] px-5 py-2.5 font-mono-tech text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase shadow-hard-accent-sm transition-transform hover:-translate-y-0.5"
          >
            GITHUB.COM/{GITHUB_USER.toUpperCase()}
            <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Metrics + Contribution Heatmap */}
          <div className="space-y-5 lg:col-span-7">
            {/* 3 Stat Tiles */}
            <RevealText delay={60}>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="border border-[#2A2520]/80 bg-[#151210]/85 p-4 sm:bg-[#151210]/45 sm:backdrop-blur-md">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-wider text-[#9D9388] uppercase">
                  <GitCommitHorizontal className="h-3.5 w-3.5 text-[#FF5A1F]" />
                  <span>LAST YEAR</span>
                </div>
                <div className="mt-2 font-grotesk text-2xl font-bold text-[#FF5A1F] sm:text-3xl">
                  <CountUpNumber target={totalContribs} />
                </div>
              </div>

              <div className="border border-[#2A2520]/80 bg-[#151210]/85 p-4 sm:bg-[#151210]/45 sm:backdrop-blur-md">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-wider text-[#9D9388] uppercase">
                  <GitBranch className="h-3.5 w-3.5 text-[#FF5A1F]" />
                  <span>REPOSITORIES</span>
                </div>
                <div className="mt-2 font-grotesk text-2xl font-bold text-[#F6EFE2] sm:text-3xl">
                  <CountUpNumber target={publicRepos} suffix="+" />
                </div>
              </div>

              <div className="border border-[#2A2520]/80 bg-[#151210]/85 p-4 sm:bg-[#151210]/45 sm:backdrop-blur-md">
                <div className="font-mono-tech text-[10px] tracking-wider text-[#9D9388] uppercase">
                  FOLLOWERS
                </div>
                <div className="mt-2 font-grotesk text-2xl font-bold text-[#F6EFE2] sm:text-3xl">
                  <CountUpNumber target={followers} />
                </div>
              </div>
              </div>
            </RevealText>

            {/* Contribution Graph Card (Frosted Transparent Obsidian) */}
            <RevealText delay={140}>
              <div className="border border-[#2A2520]/80 bg-[#151210]/85 p-4 sm:bg-[#151210]/45 sm:p-5 sm:backdrop-blur-md">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-geist text-sm font-medium text-[#F6EFE2]">
                  {totalContribs} contributions in the last year
                </span>
                <span className="font-mono-tech text-[11px] text-[#FF5A1F]">
                  @{GITHUB_USER}
                </span>
              </div>

              {/* Month Labels */}
              <div className="overflow-x-auto pb-1">
                <div className="min-w-[540px]">
                  <div className="mb-1.5 flex justify-between pl-7 font-mono-tech text-[10px] text-[#8b949e]">
                    {MONTHS.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    {/* Weekday labels */}
                    <div className="flex flex-col justify-between py-2 font-mono-tech text-[9px] text-[#8b949e]">
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>

                    {/* 52-Week Grid */}
                    <div className="grid flex-1 grid-cols-52 gap-[3px]">
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                          {week.map((cell, dIdx) => (
                            <span
                              key={dIdx}
                              title={`${cell.count} contributions${cell.date ? ` on ${cell.date}` : ""}`}
                              className="aspect-square w-full rounded-[2px] border border-white/5 transition-transform hover:scale-125"
                              style={{ backgroundColor: LEVEL_COLORS[cell.level] }}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-3 flex items-center justify-between border-t border-[#21262d] pt-2.5 font-mono-tech text-[10px] text-[#8b949e]">
                <span>Click any tile on the 3D board →</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  {([0, 1, 2, 3, 4] as ContribLevel[]).map((lvl) => (
                    <span
                      key={lvl}
                      className="inline-block h-2.5 w-2.5 rounded-[2px]"
                      style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
              </div>
            </RevealText>
          </div>

          {/* Right: Anchor for Full-Screen 3D Rectangular Contribution Board */}
          <div className="lg:col-span-5">
            <div ref={anchorRef} className="flex min-h-[250px] flex-col justify-end sm:min-h-[380px]">
              <div className="mt-auto flex w-full items-center justify-between border border-[#2A2520]/80 bg-[#151210]/85 px-3.5 py-2 font-mono-tech text-xs sm:bg-[#151210]/45 sm:backdrop-blur-md">
                <span className="text-[#9D9388]">
                  {selectedCell
                    ? `${selectedCell.count} COMMITS${selectedCell.date ? ` · ${selectedCell.date}` : ""}`
                    : "DRAG TO TILT · CLICK A TILE"}
                </span>
                <span className="inline-block h-2 w-2 bg-[#FF5A1F]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Fixed 3D Contribution Board Overlay (Tiles Fly In Across Full Screen!) */}
      <div
        className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-300"
        style={{ opacity: boardOpacity }}
        aria-hidden="true"
      >
        <ContributionOrb
          cells={cells}
          glow="#ff5a1f"
          explode={explode}
          offset={boardOffset}
          fullScreen
          paused={boardOpacity <= 0.02}
          height="100vh"
          onCellPress={(cell, idx) => {
            playTactileClick(idx % 12);
            setSelectedCell(cell);
          }}
        />
      </div>
    </section>
  );
}
