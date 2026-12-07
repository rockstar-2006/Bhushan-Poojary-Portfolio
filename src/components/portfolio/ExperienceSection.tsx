import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE_ITEMS } from "../../data/portfolioData";
import { RevealText, ScrambleText } from "./MicroPrimitives";

export function ExperienceSection() {
  const listRef = useRef<HTMLDivElement | null>(null);
  const [fillPct, setFillPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = listRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.65 - r.top) / Math.max(1, r.height)));
      setFillPct(p * 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="experience"
      className="relative z-30 border-t border-[#2A2520] py-24 text-[#F6EFE2] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="border-2 border-[#0D0B0A] bg-[#FF5A1F] px-2.5 py-0.5 font-mono-tech text-xs font-bold text-[#0D0B0A]">
                [03]
              </span>
              <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#9D9388] uppercase">
                EXPERIENCE
              </span>
            </div>
            <h2 className="font-pixel text-5xl leading-none tracking-tight sm:text-6xl">
              <ScrambleText text="Where I've worked" />
            </h2>
            <RevealText delay={90}>
              <p className="mt-4 font-geist text-sm leading-relaxed text-[#9D9388] sm:text-base">
                Shipping production software in fast-moving studio and product engineering teams — owning architecture from prototype to scale.
              </p>
            </RevealText>
          </div>

          {/* Right Timeline */}
          <div ref={listRef} className="relative pl-8 lg:col-span-8">
            {/* Background dotted line */}
            <div
              className="absolute top-2 bottom-2 left-2.5 w-[2px]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, #2A2520 0 6px, transparent 6px 12px)",
              }}
            />
            {/* Scroll-growing tangerine dotted line */}
            <div
              className="absolute top-2 left-2.5 w-[2px] transition-all duration-100"
              style={{
                height: `${fillPct}%`,
                backgroundImage:
                  "repeating-linear-gradient(to bottom, #FF5A1F 0 6px, transparent 6px 12px)",
              }}
            />

            <div className="space-y-8">
              {EXPERIENCE_ITEMS.map((job, jobIdx) => (
                <RevealText key={job.slot} delay={jobIdx * 110}>
                  <article
                    className="relative border border-[#2A2520]/80 bg-[#151210]/85 p-6 transition-colors hover:border-[#FF5A1F]/60 sm:bg-[#151210]/45 sm:p-7 sm:backdrop-blur-md"
                  >
                  {/* Square Timeline Node */}
                  <span className="absolute top-7 -left-[29px] h-3.5 w-3.5 border-2 border-[#0D0B0A] bg-[#FF5A1F]" />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="bg-[#FF5A1F] px-2 py-0.5 font-mono-tech text-[11px] font-bold text-[#0D0B0A]">
                        {job.slot}
                      </span>
                      <span className="font-mono-tech text-xs text-[#9D9388]">
                        {job.period}
                      </span>
                      <span className="border border-[#2A2520] px-2 py-0.5 font-mono-tech text-[11px] text-[#C8BFB5]">
                        {job.type}
                      </span>
                    </div>

                    {job.isCurrent && (
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#FF5A1F]">
                        <span className="inline-block h-2 w-2 bg-[#FF5A1F] animate-caret" />
                        NOW
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-grotesk text-2xl font-bold text-[#F6EFE2]">
                    {job.role}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#FF5A1F]/50 bg-[#0D0B0A] font-mono-tech text-[11px] font-bold text-[#FF5A1F]">
                      {job.monogram}
                    </span>
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-xs font-semibold tracking-wider text-[#F6EFE2] underline decoration-[#FF5A1F] underline-offset-4 hover:text-[#FF5A1F]"
                    >
                      {job.company}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <span className="font-mono-tech text-xs text-[#9D9388]">
                      · {job.location}
                    </span>
                  </div>

                  <p className="mt-4 font-geist text-sm leading-relaxed text-[#C8BFB5]">
                    {job.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {job.bullets.map((b, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 font-geist text-sm text-[#9D9388]"
                      >
                        <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[#FF5A1F]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span
                        key={t}
                        className="border border-[#2A2520] bg-[#0D0B0A] px-2.5 py-0.5 font-mono-tech text-[11px] text-[#C8BFB5]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  </article>
                </RevealText>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
