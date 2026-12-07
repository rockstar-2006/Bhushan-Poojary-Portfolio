import React from "react";
import { MARQUEE_BOTTOM, MARQUEE_TOP } from "../../data/portfolioData";

export function MarqueeBands() {
  const topLine = MARQUEE_TOP.map((t) => `✦ ${t}`).join("  ");
  const bottomLine = MARQUEE_BOTTOM.join("  ■  ");

  return (
    <div className="relative z-30 -my-4 overflow-hidden py-10 select-none">
      {/* Band 1: Obsidian bg, Electric Tangerine text */}
      <div className="-mx-6 -rotate-[1.8deg] border-y-2 border-[#0D0B0A] bg-[#0D0B0A] py-3 text-[#FF5A1F]">
        <div className="flex w-max animate-marquee-left whitespace-nowrap font-mono-tech text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm">
          <span className="pr-8">{topLine}</span>
          <span className="pr-8" aria-hidden="true">
            {topLine}
          </span>
        </div>
      </div>

      {/* Band 2: Electric Tangerine bg, Obsidian text */}
      <div className="-mx-6 -mt-2 rotate-[1.4deg] border-y-2 border-[#0D0B0A] bg-[#FF5A1F] py-2.5 text-[#0D0B0A] shadow-hard-ink-sm">
        <div className="flex w-max animate-marquee-right whitespace-nowrap font-pixel text-xl tracking-widest uppercase sm:text-2xl">
          <span className="pr-10">
            {bottomLine} ■ {bottomLine} ■ {bottomLine} ■
          </span>
          <span className="pr-10" aria-hidden="true">
            {bottomLine} ■ {bottomLine} ■ {bottomLine} ■
          </span>
        </div>
      </div>
    </div>
  );
}
