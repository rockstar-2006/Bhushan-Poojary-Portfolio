import React from "react";
import { EDUCATION_ITEM, RECOGNITION_ITEMS } from "../../data/portfolioData";
import { PixelSprite, RevealText, ScrambleText } from "./MicroPrimitives";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative z-30 border-t border-[#2A2520] py-20 text-[#F6EFE2] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="border-2 border-[#0D0B0A] bg-[#FF5A1F] px-2.5 py-0.5 font-mono-tech text-xs font-bold text-[#0D0B0A]">
              [04]
            </span>
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#9D9388] uppercase">
              EDUCATION
            </span>
          </div>
          <h2 className="font-pixel text-5xl tracking-tight sm:text-6xl">
            <ScrambleText text="Where it started" />
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: Education Card */}
          <RevealText delay={60}>
            <div className="flex h-full flex-col justify-between border border-[#2A2520]/80 bg-[#151210]/85 p-6 sm:bg-[#151210]/45 sm:p-8 sm:backdrop-blur-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#9D9388] uppercase">
                  EDUCATION
                </span>
                <PixelSprite kind="gradcap" className="h-8 w-8" />
              </div>

              <div className="mt-5 inline-block bg-[#FF5A1F] px-2.5 py-0.5 font-mono-tech text-xs font-bold text-[#0D0B0A]">
                {EDUCATION_ITEM.period}
              </div>

              <h3 className="mt-4 font-grotesk text-2xl font-bold text-[#F6EFE2]">
                {EDUCATION_ITEM.degree}
              </h3>
              <p className="mt-2 font-geist text-sm text-[#9D9388]">
                {EDUCATION_ITEM.institution}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-dashed border-[#2A2520] pt-4 font-mono-tech text-sm">
              <span className="text-[#9D9388]">{EDUCATION_ITEM.metricLabel}</span>
              <span className="font-bold text-[#FF5A1F]">{EDUCATION_ITEM.metricValue}</span>
            </div>
            </div>
          </RevealText>

          {/* Right: Recognition Card */}
          <RevealText delay={140}>
            <div className="h-full border border-[#2A2520]/80 bg-[#151210]/85 p-6 sm:bg-[#151210]/45 sm:p-8 sm:backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#9D9388] uppercase">
                RECOGNITION · 02 UNLOCKED
              </span>
              <span className="inline-block h-2.5 w-2.5 bg-[#FF5A1F]" />
            </div>

            <div className="mt-6 space-y-4">
              {RECOGNITION_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 border border-[#2A2520]/80 bg-[#0D0B0A]/80 p-4 sm:bg-[#0D0B0A]/45 sm:backdrop-blur-sm"
                >
                  <div className="shrink-0 border border-[#2A2520] bg-[#151210] p-2">
                    <PixelSprite kind={item.sprite} className="h-7 w-7" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-grotesk text-base font-bold text-[#F6EFE2]">
                        {item.title}
                      </h4>
                      <span className="bg-[#FF5A1F] px-2 py-0.5 font-mono-tech text-[11px] font-bold text-[#0D0B0A]">
                        {item.year}
                      </span>
                    </div>
                    <p className="mt-1 font-geist text-xs text-[#9D9388]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            </div>
          </RevealText>
        </div>
      </div>
    </section>
  );
}
