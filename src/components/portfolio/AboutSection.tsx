import React, { useEffect, useRef, useState } from "react";
import { ABOUT_CONTENT } from "../../data/portfolioData";
import { CountUpNumber, RevealText, ScrambleText } from "./MicroPrimitives";

export function AboutSection() {
  const words = ABOUT_CONTENT.leadWords.split(" ");
  const leadRef = useRef<HTMLParagraphElement | null>(null);
  const [revealProgress, setRevealProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = leadRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.28;
      const p = Math.max(0, Math.min(1, (start - r.top) / (start - end)));
      setRevealProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="about"
      className="relative z-30 py-24 text-[#0D0B0A] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section Tag */}
        <div className="mb-8 flex items-center gap-3">
          <span className="border-2 border-[#0D0B0A] bg-[#0D0B0A] px-2.5 py-0.5 font-mono-tech text-xs font-semibold text-[#F6EFE2]">
            [00]
          </span>
          <ScrambleText
            text="THINGS I'VE BUILT"
            className="font-mono-tech text-xs font-semibold tracking-widest text-[#5C5349] uppercase"
          />
        </div>

        {/* Word-by-word Scroll-Scrubbed Lead */}
        <p
          ref={leadRef}
          className="font-grotesk text-3xl leading-[1.22] font-semibold tracking-tight sm:text-4xl lg:text-5xl"
        >
          {words.map((word, idx) => {
            const wordThreshold = idx / words.length;
            const active = revealProgress >= wordThreshold;
            return (
              <span
                key={idx}
                className="mr-[0.26em] inline-block transition-opacity duration-150"
                style={{ opacity: active ? 1 : 0.16 }}
              >
                {word}
              </span>
            );
          })}
        </p>

        {/* Two-column editorial paragraphs */}
        <div className="mt-12 grid grid-cols-1 gap-8 font-geist text-base leading-relaxed text-[#2D2620] sm:grid-cols-2 sm:text-lg">
          <RevealText delay={60}>
            <p>{ABOUT_CONTENT.col1}</p>
          </RevealText>
          <RevealText delay={140}>
            <p>
              {ABOUT_CONTENT.col2Prefix}
              <span className="font-semibold text-[#0D0B0A] underline decoration-[#FF5A1F] decoration-[3px] underline-offset-4">
                {ABOUT_CONTENT.col2Highlight}
              </span>
            </p>
          </RevealText>
        </div>

        {/* 2x2 Neo-Brutalist Stat Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {ABOUT_CONTENT.stats.map((stat, idx) => (
            <RevealText key={idx} delay={idx * 90}>
              <div className="h-full border-2 border-[#0D0B0A] bg-white p-6 shadow-hard-ink transition-transform hover:-translate-y-1 sm:p-8">
                <div className="font-grotesk text-4xl font-bold tracking-tight text-[#0D0B0A] sm:text-5xl">
                  <CountUpNumber
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="mt-3 font-geist text-sm leading-snug text-[#5C5349] sm:text-base">
                  {stat.label}
                </p>
              </div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
