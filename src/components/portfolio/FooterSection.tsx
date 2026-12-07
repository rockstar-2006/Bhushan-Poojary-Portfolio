import React, { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { PORTFOLIO_PROFILE } from "../../data/portfolioData";
import { RevealText, ScrambleText } from "./MicroPrimitives";

export function FooterSection() {
  const [copied, setCopied] = useState(false);

  const handleDiscordCopy = () => {
    navigator.clipboard?.writeText(PORTFOLIO_PROFILE.discordHandle).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer
      id="footer"
      className="relative z-30 border-t border-[#2A2520] pt-20 pb-10 text-[#F6EFE2]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Top 2-Column */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="font-pixel text-6xl leading-[0.88] tracking-tight sm:text-7xl lg:text-8xl">
              <RevealText delay={0}><div><ScrambleText text="DESIGN," /></div></RevealText>
              <RevealText delay={80}><div><ScrambleText text="CODE," /></div></RevealText>
              <RevealText delay={160}><div className="text-[#FF5A1F]"><ScrambleText text="SHIP," /></div></RevealText>
              <RevealText delay={240}><div><ScrambleText text="REPEAT." /></div></RevealText>
            </div>
          </div>

          {/* Right: Anchor for Full-Screen KeycapOrb Footer Dock */}
          <div className="lg:col-span-6">
            <div id="footAnchor" className="min-h-[260px] w-full" />
          </div>
        </div>

        {/* Social Row */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          {PORTFOLIO_PROFILE.socials.map((s) =>
            s.label === "Discord" ? (
              <button
                key={s.label}
                type="button"
                onClick={handleDiscordCopy}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#2A2520] bg-[#151210] px-3.5 py-2 font-mono-tech text-xs text-[#F6EFE2] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#FF5A1F]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? `Copied ${PORTFOLIO_PROFILE.discordHandle}` : "Discord"}</span>
              </button>
            ) : (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#2A2520] bg-[#151210] px-3.5 py-2 font-mono-tech text-xs text-[#F6EFE2] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <span>{s.label}</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            )
          )}
        </div>

        {/* Bottom Meta Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#2A2520] pt-6 font-mono-tech text-xs">
          <span className="text-[#FF5A1F]">
            DESIGNED &amp; DEVELOPED BY BHUSHAN BHASKAR POOJARY
          </span>
          <div className="flex flex-wrap gap-5 text-[#9D9388]">
            <span>{PORTFOLIO_PROFILE.phone}</span>
            <span>{PORTFOLIO_PROFILE.email}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
