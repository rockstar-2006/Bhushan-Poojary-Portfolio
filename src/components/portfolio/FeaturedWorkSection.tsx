import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Code2, Download } from "lucide-react";
import { FEATURED_PROJECTS, FeaturedProject } from "../../data/portfolioData";
import { ScrambleText } from "./MicroPrimitives";

const CARD_SHAPES = [
  // 0: Octagonal 4-corner 45° chamfer
  "polygon(18px 0, calc(100% - 18px) 0, 100% 18px, 100% calc(100% - 18px), calc(100% - 18px) 100%, 18px 100%, 0 calc(100% - 18px), 0 18px)",
  // 1: Asymmetric diagonal bevel (top-right & bottom-left)
  "polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 32px 100%, 0 calc(100% - 32px))",
  // 2: Reverse diagonal bevel (top-left & bottom-right)
  "polygon(32px 0, 100% 0, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0 100%, 0 32px)",
  // 3: Architectural trapezoid crown
  "polygon(24px 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%, 0 24px)",
];

function ProjectLogoMark({
  projectId,
  fgPrimary,
  strokeMuted,
}: {
  projectId: string;
  fgPrimary: string;
  strokeMuted: string;
}) {
  const isDarkBg = fgPrimary === "#F6EFE2";
  const badgeBg = isDarkBg ? "#191512" : "#0D0B0A";
  const badgeRing = isDarkBg ? "#FF5A1F" : "#0D0B0A";

  return (
    <g>
      <defs>
        <linearGradient id={`logo-grad-${projectId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7847" />
          <stop offset="100%" stopColor="#FF5A1F" />
        </linearGradient>
        <linearGradient id="asv-orb-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C6AE6" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
        <filter id={`logo-shadow-${projectId}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="3" dy="3" stdDeviation="0" floodColor="#FF5A1F" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Subtle architectural crosshairs behind logo */}
      <line x1="50" y1="76" x2="290" y2="76" stroke={strokeMuted} strokeWidth="0.9" strokeDasharray="3 4" />
      <line x1="170" y1="18" x2="170" y2="134" stroke={strokeMuted} strokeWidth="0.9" strokeDasharray="3 4" />

      {projectId === "journeybuddy" && (
        <g filter={`url(#logo-shadow-${projectId})`}>
          <rect x="56" y="50" width="228" height="52" rx="12" fill="#FFFFFF" stroke="#0D0B0A" strokeWidth="2" />
          <path d="M84 60 H94 V84 C94 90 89 94 82 94 H80 V86 H82 C84 86 84 85 84 83 Z" fill="#FF8A00" />
          <path d="M66 80 C66 74 71 70 77 70 V82 C77 88 72 92 66 92 C66 88 66 84 66 80 Z" fill="#8B5CF6" />
          <text x="104" y="83" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="17" fill="#FF8A00">
            JourneyBuddy <tspan fill="#8B5CF6">AI</tspan>
          </text>
        </g>
      )}

      {projectId === "varnothsava" && (
        <g filter={`url(#logo-shadow-${projectId})`}>
          <circle cx="170" cy="76" r="42" fill="#062226" stroke="#D4AF37" strokeWidth="3.5" />
          <circle cx="170" cy="76" r="35" fill="none" stroke="#14B8A6" strokeWidth="1" opacity="0.6" />
          <path d="M148 58 L170 96 L192 58 L183 58 L170 82 L157 58 Z" fill="#7F1D1D" stroke="#D4AF37" strokeWidth="1.5" />
          <text x="170" y="52" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FDE047" fontFamily="system-ui">
            SMVITM
          </text>
          <text x="170" y="106" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#FDE047" fontFamily="system-ui">
            VARNOTHSAVA 2026
          </text>
        </g>
      )}

      {projectId === "election-portal" && (
        <g filter={`url(#logo-shadow-${projectId})`}>
          <rect x="56" y="48" width="228" height="56" rx="12" fill="#FAF6F0" stroke="#0D0B0A" strokeWidth="2" />
          <circle cx="88" cy="76" r="18" fill="#FFFFFF" stroke="#D4B483" strokeWidth="2" />
          <path d="M88 63 C93 70 95 77 88 85 C81 77 83 70 88 63 Z" fill="#7C1D38" />
          <path d="M76 75 C81 73 85 77 88 85 C80 84 76 80 76 75 Z" fill="#7C1D38" opacity="0.8" />
          <path d="M100 75 C95 73 91 77 88 85 C96 84 100 80 100 75 Z" fill="#7C1D38" opacity="0.8" />
          <text x="115" y="74" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="14.5" fill="#7C1D38">
            SMVITM E-VOTING
          </text>
          <text x="115" y="88" fontFamily="monospace" fontSize="7.5" fill="#64748B">
            SECRET BALLOT · SHA-256
          </text>
        </g>
      )}

      {projectId === "asv-portal" && (
        <g filter={`url(#logo-shadow-${projectId})`}>
          <circle cx="170" cy="76" r="38" fill="url(#asv-orb-grad)" stroke="#F6EFE2" strokeWidth="2.5" />
          <path d="M144 70 Q164 56 188 66 Q174 76 152 76 Z" fill="#FFFFFF" />
          <path d="M196 82 Q176 96 152 86 Q166 76 188 76 Z" fill="#FFFFFF" />
        </g>
      )}

      {projectId === "matri-sanket" && (
        <g filter={`url(#logo-shadow-${projectId})`}>
          <rect x="56" y="46" width="228" height="58" rx="12" fill="#111827" stroke="#0D0B0A" strokeWidth="2" />
          <rect x="72" y="55" width="40" height="40" rx="11" fill="#FF7A00" />
          <path
            d="M98 64 C89 64 87 71 92 75 C97 79 95 86 86 86"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="92" cy="75" r="4.5" fill="#38BDF8" />
          <text x="124" y="82" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="20" fill="#FFFFFF">
            Sanket<tspan fill="#FF7A00">.ai</tspan>
          </text>
        </g>
      )}

      {projectId === "guardian" && (
        <g filter={`url(#logo-shadow-${projectId})`}>
          <rect x="130" y="36" width="80" height="80" rx="18" fill={badgeBg} stroke={badgeRing} strokeWidth="2.5" />
          <path
            d="M148 64 V54 H158 M182 54 H192 V64 M148 88 V98 H158 M182 98 H192 V88"
            fill="none"
            stroke="#F6EFE2"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="170" cy="76" r="14" fill="none" stroke={`url(#logo-grad-${projectId})`} strokeWidth="3" />
          <circle cx="170" cy="76" r="6" fill="#FF5A1F" />
        </g>
      )}

      {projectId === "mindshift" && (
        <g filter={`url(#logo-shadow-${projectId})`}>
          <rect x="130" y="36" width="80" height="80" rx="18" fill={badgeBg} stroke={badgeRing} strokeWidth="2.5" />
          <polygon points="170,51 194,93 146,93" fill="none" stroke="#F6EFE2" strokeWidth="2.4" />
          <polygon points="170,62 185,88 155,88" fill={`url(#logo-grad-${projectId})`} />
          <path d="M144 76 Q157 64 170 76 T196 76" fill="none" stroke="#F2B33D" strokeWidth="2.2" />
        </g>
      )}

      {projectId === "smartquiz" && (
        <g filter={`url(#logo-shadow-${projectId})`}>
          <rect x="130" y="38" width="80" height="80" rx="18" fill="#F5EEFF" stroke="#0D0B0A" strokeWidth="2" />
          <polygon points="170,60 192,70 170,80 148,70" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinejoin="round" />
          <path d="M156 75 V86 C156 90 184 90 184 86 V75" fill="none" stroke="#7C3AED" strokeWidth="3" />
          <line x1="190" y1="71" x2="190" y2="85" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="204" cy="42" r="14" fill="#EC4899" />
          <path d="M204 34 L206 40 L212 42 L206 44 L204 50 L202 44 L196 42 L202 40 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
        </g>
      )}
    </g>
  );
}

function GeometricPreviewArt({ project, index }: { project: FeaturedProject; index: number }) {
  const isInk = project.tone === "ink";
  const isCream = project.tone === "cream";
  const bgClass = isInk
    ? "bg-[#0D0B0A] text-[#F6EFE2]"
    : isCream
    ? "bg-[#F6EFE2] text-[#0D0B0A]"
    : "bg-white text-[#0D0B0A]";

  const strokeMuted = isInk ? "#2E2823" : "#D6CCBE";
  const fgPrimary = isInk ? "#F6EFE2" : "#0D0B0A";

  return (
    <div
      className={`relative flex h-32 w-full items-center justify-center overflow-hidden border-b-2 border-[#0D0B0A] p-3 sm:h-36 ${bgClass}`}
    >
      <svg viewBox="0 0 340 150" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={`geo-grid-${index}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={strokeMuted} strokeWidth="0.6" opacity="0.45" />
          </pattern>
        </defs>
        <rect width="340" height="150" fill={`url(#geo-grid-${index})`} />
        <ProjectLogoMark projectId={project.id} fgPrimary={fgPrimary} strokeMuted={strokeMuted} />
      </svg>

      {/* Top-Left Category Pill */}
      <span className="absolute top-2.5 left-4 border border-[#0D0B0A] bg-[#0D0B0A] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider text-[#FF5A1F] uppercase">
        {project.category}
      </span>

      {/* Bottom-Right Index Badge */}
      <span className="absolute right-6 bottom-2.5 border border-[#0D0B0A]/30 bg-white/95 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[#0D0B0A]">
        #{String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

export function FeaturedWorkSection() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const wrap = wrapperRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!wrap || !pin || !track) return;

    const win = window as unknown as {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      gsap?: any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ScrollTrigger?: any;
    };

    const getMaxShift = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

    if (win.gsap && win.ScrollTrigger) {
      win.gsap.registerPlugin(win.ScrollTrigger);

      const ctx = win.gsap.context(() => {
        const cards = track.querySelectorAll(".geo-pcard");

        win.gsap.to(track, {
          x: () => -getMaxShift(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self: { progress: number; getVelocity: () => number }) => {
              setProgress(self.progress);
              const vel = Math.max(-1800, Math.min(1800, self.getVelocity()));
              const skew = (vel / 1800) * -2.8;
              win.gsap.to(cards, {
                skewX: skew,
                duration: 0.25,
                ease: "power2.out",
                overwrite: "auto",
              });
            },
          },
        });
      }, wrap);

      return () => ctx.revert();
    }

    // Fallback if GSAP is not loaded
    const onScroll = () => {
      const r = wrap.getBoundingClientRect();
      const scrollable = wrap.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const p = Math.max(0, Math.min(1, -r.top / scrollable));
      setProgress(p);
      track.style.transform = `translate3d(${-p * getMaxShift()}px, 0, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentIdx = Math.min(
    FEATURED_PROJECTS.length,
    Math.max(1, Math.round(progress * (FEATURED_PROJECTS.length - 1)) + 1)
  );

  return (
    <section
      id="work"
      ref={wrapperRef}
      className="relative z-30 text-[#0D0B0A]"
      style={{ height: `${Math.max(260, FEATURED_PROJECTS.length * 46)}vh` }}
    >
      <div
        ref={pinRef}
        className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden pt-[84px] pb-5"
      >
        {/* Compact Top Header */}
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-3 px-4 sm:px-8">
          <div>
            <div className="mb-1 flex items-center gap-2.5">
              <span className="border-2 border-[#0D0B0A] bg-[#0D0B0A] px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-[#FF5A1F]">
                [01]
              </span>
              <span className="font-mono-tech text-[11px] font-semibold tracking-widest text-[#5C5349] uppercase">
                WORK
              </span>
            </div>
            <h2 className="font-pixel text-3xl leading-none tracking-tight sm:text-5xl">
              <ScrambleText text="Things I've built." />
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono-tech text-xs">
            <span className="hidden text-[#5C5349] uppercase sm:inline">keep scrolling →</span>
            <span className="border-2 border-[#0D0B0A] bg-white px-3 py-1 font-bold shadow-hard-ink-sm">
              {String(currentIdx).padStart(2, "0")} / {String(FEATURED_PROJECTS.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Horizontal Geometric Card Track */}
        <div className="my-auto overflow-visible px-4 sm:px-8">
          <div ref={trackRef} className="flex w-max gap-6 will-change-transform">
            {FEATURED_PROJECTS.map((project, idx) => {
              const shapeClip = CARD_SHAPES[idx % CARD_SHAPES.length];
              return (
              <div key={project.id} className="geo-pcard relative shrink-0 pb-2 pr-2">
                {/* Hard Geometric Offset Shadow Layer */}
                <div
                  className="pointer-events-none absolute top-2 right-0 bottom-0 left-2 bg-[#0D0B0A]"
                  style={{ clipPath: shapeClip }}
                  aria-hidden="true"
                />

                {/* Mathematical Geometric Card */}
                <article
                  className="relative flex w-[calc(100vw-3rem)] max-w-[345px] flex-col border-2 border-[#0D0B0A] bg-white transition-transform duration-300 hover:-translate-y-1 sm:w-[375px] sm:max-w-none"
                  style={{ clipPath: shapeClip }}
                >
                  {/* Geometric Cut-Corner Accent */}
                  <div
                    className="pointer-events-none absolute top-0 right-0 z-20 h-[26px] w-[26px] bg-[#FF5A1F]"
                    style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
                    aria-hidden="true"
                  />

                  <GeometricPreviewArt project={project} index={idx} />

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-grotesk text-lg font-bold text-[#0D0B0A]">
                          {project.title}
                        </h3>
                        <span className="shrink-0 font-mono-tech text-[10px] text-[#5C5349]">
                          {project.dateOrClient}
                        </span>
                      </div>

                      <p className="mt-1.5 line-clamp-2 font-geist text-xs leading-relaxed text-[#2D2620]">
                        {project.description}
                      </p>

                      <ul className="mt-2.5 space-y-1">
                        {project.highlights.slice(0, 2).map((h, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2 font-geist text-[11px] leading-snug text-[#5C5349]"
                          >
                            <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-[#FF5A1F]" />
                            <span className="line-clamp-2">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-3 border-t border-[#0D0B0A]/15 pt-2.5">
                      <div className="flex flex-wrap gap-1">
                        {project.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="border border-[#0D0B0A]/25 bg-[#F6EFE2] px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#0D0B0A]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {project.codeUrl && (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 border-2 border-[#0D0B0A] bg-white px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#0D0B0A] transition-colors hover:bg-[#F6EFE2]"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 border-2 border-[#0D0B0A] bg-[#0D0B0A] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#FF5A1F] transition-transform hover:-translate-y-0.5"
                          >
                            Live demo
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.downloadLabel && (
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-1 border-2 border-[#0D0B0A] bg-[#FF5A1F] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#0D0B0A] transition-transform hover:-translate-y-0.5"
                          >
                            <Download className="h-3.5 w-3.5" />
                            {project.downloadLabel}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
          <div className="h-1.5 w-full border border-[#0D0B0A] bg-white">
            <div
              className="h-full bg-[#FF5A1F] transition-all duration-75"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
