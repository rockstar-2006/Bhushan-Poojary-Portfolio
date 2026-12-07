import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { MORE_WORK_CATEGORIES } from "../../data/portfolioData";
import { PixelSprite, RevealText, ScrambleText } from "./MicroPrimitives";

// Detailed mathematical polygon silhouettes (45° chamfers + stepped architectural notches)
const CATEGORY_SHAPES = [
  // 0: Octagonal chamfer + bottom-left notch
  "polygon(22px 0, calc(100% - 34px) 0, 100% 34px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 34px 100%, 0 calc(100% - 34px), 0 22px)",
  // 1: Stepped architectural crown + diagonal base
  "polygon(0 0, calc(50% - 24px) 0, calc(50% - 12px) 12px, calc(50% + 12px) 12px, calc(50% + 24px) 0, calc(100% - 28px) 0, 100% 28px, 100% calc(100% - 24px), calc(100% - 24px) 100%, 24px 100%, 0 calc(100% - 24px))",
  // 2: Reverse diagonal bevel + twin side chamfers
  "polygon(32px 0, calc(100% - 18px) 0, 100% 18px, 100% calc(100% - 32px), calc(100% - 32px) 100%, 18px 100%, 0 calc(100% - 18px), 0 32px)",
  // 3: Precision hex-trapezoid with stepped bottom notch
  "polygon(28px 0, calc(100% - 28px) 0, 100% 28px, 100% calc(100% - 18px), calc(100% - 18px) 100%, calc(50% + 22px) 100%, calc(50% + 12px) calc(100% - 10px), calc(50% - 12px) calc(100% - 10px), calc(50% - 22px) 100%, 18px 100%, 0 calc(100% - 18px), 0 28px)",
];

const SUBCARD_SHAPE =
  "polygon(10px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)";

export function MoreWorkSection() {
  const stackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = stackRef.current;
    if (!container) return;

    const win = window as unknown as {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      gsap?: any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ScrollTrigger?: any;
    };

    if (!win.gsap || !win.ScrollTrigger) return;
    win.gsap.registerPlugin(win.ScrollTrigger);

    const ctx = win.gsap.context(() => {
      const wrappers = container.querySelectorAll<HTMLElement>(".stack-card-wrap");
      wrappers.forEach((wrap, idx) => {
        if (idx === wrappers.length - 1) return;
        const inner = wrap.querySelector<HTMLElement>(".stack-card-inner");
        const nextWrap = wrappers[idx + 1];
        if (!inner || !nextWrap) return;

        win.gsap.to(inner, {
          scale: 0.94 + idx * 0.015,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: nextWrap,
            start: "top 85%",
            end: `top ${90 + idx * 18}px`,
            scrub: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="more-work"
      className="relative z-30 py-24 text-[#F6EFE2] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="border-2 border-[#0D0B0A] bg-[#FF5A1F] px-2.5 py-0.5 font-mono-tech text-xs font-bold text-[#0D0B0A]">
              [01.B]
            </span>
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#9D9388] uppercase">
              THE WHOLE RANGE
            </span>
          </div>
          <RevealText delay={40}>
            <h2 className="font-pixel text-5xl tracking-tight text-[#F6EFE2] sm:text-6xl">
              <ScrambleText text="More work." />
            </h2>
          </RevealText>
        </div>

        {/* Sticky Parallax Stacking Geometric Cards */}
        <div ref={stackRef} className="relative space-y-12 pb-16 sm:space-y-16">
          {MORE_WORK_CATEGORIES.map((cat, idx) => {
            const clip = CATEGORY_SHAPES[idx % CATEGORY_SHAPES.length];
            const stickyTop = 86 + idx * 16;
            return (
              <div
                key={cat.id}
                className="stack-card-wrap sticky"
                style={{ top: `${stickyTop}px`, zIndex: 10 + idx }}
              >
                <div className="stack-card-inner relative pb-2 pr-2 will-change-transform">
                  {/* Hard Geometric Offset Shadow */}
                  <div
                    className={`pointer-events-none absolute top-2 right-0 bottom-0 left-2 ${
                      cat.accentBorder ? "bg-[#FF5A1F]" : "bg-[#1A1614]"
                    }`}
                    style={{ clipPath: clip }}
                    aria-hidden="true"
                  />

                  {/* Outer 2px Geometric Border Shell */}
                  <div
                    className="relative bg-[#0D0B0A] p-[2px]"
                    style={{ clipPath: clip }}
                  >
                    {/* Inner Crisp White Geometric Card */}
                    <div
                      className="relative min-h-[290px] bg-white p-5 text-[#0D0B0A] sm:min-h-[360px] sm:p-8"
                      style={{ clipPath: clip }}
                    >
                      {/* Geometric Corner Accent + Registration Crosshair */}
                      <div
                        className="pointer-events-none absolute top-0 right-0 h-[32px] w-[32px] bg-[#FF5A1F]"
                        style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute bottom-2 left-3 font-mono-tech text-[10px] text-[#0D0B0A]/35"
                        aria-hidden="true"
                      >
                        + GEO // {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#0D0B0A]/15 pb-5">
                        <div>
                          <div className="mb-2 flex items-center gap-3">
                            <span className="bg-[#0D0B0A] px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[#FF5A1F]">
                              {cat.code}
                            </span>
                            <span className="font-mono-tech text-xs font-semibold text-[#5C5349]">
                              {cat.countLabel}
                            </span>
                          </div>
                          <h3 className="font-grotesk text-2xl font-bold">{cat.title}</h3>
                          <p className="mt-1 font-geist text-sm text-[#5C5349]">{cat.summary}</p>
                        </div>

                        <div className="border-2 border-[#0D0B0A] bg-[#0D0B0A] p-2">
                          <PixelSprite kind={cat.sprite} className="h-8 w-8" />
                        </div>
                      </div>

                      {/* 2-Column Double-Bordered Geometric Sub-Cards */}
                      <div className="mt-6 grid grid-cols-1 gap-4 pb-3 md:grid-cols-2">
                        {cat.items.map((item) => (
                          <div
                            key={item.name}
                            className="bg-[#0D0B0A]/30 p-[1.5px] transition-all hover:-translate-y-0.5 hover:bg-[#0D0B0A]"
                            style={{ clipPath: SUBCARD_SHAPE }}
                          >
                            <div
                              className="flex h-full flex-col justify-between bg-[#F6EFE2]/80 p-4 hover:bg-[#F6EFE2]"
                              style={{ clipPath: SUBCARD_SHAPE }}
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <h4 className="font-grotesk text-base font-bold text-[#0D0B0A]">
                                    {item.name}
                                  </h4>
                                  <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex shrink-0 items-center gap-1 border border-[#0D0B0A] bg-white px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-[#0D0B0A] hover:bg-[#FF5A1F]"
                                  >
                                    {item.linkLabel}
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                </div>
                                <p className="mt-1.5 font-geist text-xs leading-relaxed text-[#2D2620]">
                                  {item.description}
                                </p>
                              </div>
                              <p className="mt-3 font-mono-tech text-[11px] text-[#5C5349]">
                                {item.tech}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
