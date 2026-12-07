import React, { useEffect, useRef, useState } from "react";
import { PORTFOLIO_PROFILE } from "../../data/portfolioData";
import { MagneticButton, ScrambleText } from "./MicroPrimitives";

function drawCompactAvatar(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#FF5A1F";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.42, w * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(w * 0.14, h * 0.62, w * 0.72, h * 0.45, 24);
  ctx.fill();

  ctx.fillStyle = "#0D0B0A";
  ctx.beginPath();
  ctx.roundRect(w * 0.18, h * 0.65, w * 0.64, h * 0.42, 20);
  ctx.fill();

  ctx.fillStyle = "#E7BA9A";
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.43, w * 0.27, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#161311";
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.36, w * 0.28, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();

  ctx.strokeStyle = "#0D0B0A";
  ctx.lineWidth = 4;
  ctx.strokeRect(w * 0.28, h * 0.39, w * 0.18, w * 0.12);
  ctx.strokeRect(w * 0.54, h * 0.39, w * 0.18, w * 0.12);
  ctx.beginPath();
  ctx.moveTo(w * 0.46, h * 0.43);
  ctx.lineTo(w * 0.54, h * 0.43);
  ctx.stroke();
}

export function HeroSection({ ready }: { ready: boolean }) {
  const [pxLevel, setPxLevel] = useState(1);
  const [istTime, setIstTime] = useState("00:00:00");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setIstTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = 120;
    const H = 120;
    canvas.width = W;
    canvas.height = H;

    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const offCtx = off.getContext("2d");
    if (offCtx) drawCompactAvatar(offCtx, W, H);
    offscreenRef.current = off;

    const renderPixelated = (blockSize: number) => {
      const ctx = canvas.getContext("2d");
      if (!ctx || !offscreenRef.current) return;
      ctx.imageSmoothingEnabled = false;
      if (blockSize <= 1) {
        ctx.drawImage(offscreenRef.current, 0, 0, W, H);
        return;
      }
      const sw = Math.max(6, Math.floor(W / blockSize));
      const sh = Math.max(6, Math.floor(H / blockSize));
      const tiny = document.createElement("canvas");
      tiny.width = sw;
      tiny.height = sh;
      const tCtx = tiny.getContext("2d");
      if (!tCtx) return;
      tCtx.imageSmoothingEnabled = false;
      tCtx.drawImage(offscreenRef.current, 0, 0, sw, sh);
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(tiny, 0, 0, sw, sh, 0, 0, W, H);
    };

    renderPixelated(1);

    const onScroll = () => {
      const ratio = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.75)));
      const nextPx = Math.max(1, Math.round(1 + ratio * 18));
      setPxLevel(nextPx);
      renderPixelated(nextPx);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headingLines = ["AI & DATA", "FULL-STACK", "ENGINEER."];

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-24 pb-10 text-[#0D0B0A]"
    >
      <div className="relative z-30 mx-auto flex min-h-[calc(100vh-110px)] max-w-7xl flex-col justify-between px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Bento Column: Identity + Editorial Statement */}
          <div className="lg:col-span-6">
            {/* Compact Identity Strip (Avatar + Status + IST Clock) */}
            <div className="mb-6 inline-flex items-center gap-3.5 border-2 border-[#0D0B0A] bg-white p-2 pr-4 shadow-hard-ink-sm">
              <canvas
                id="portraitCanvas"
                ref={canvasRef}
                className="h-12 w-12 shrink-0 border border-[#0D0B0A]"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-grotesk text-sm font-bold text-[#0D0B0A]">
                    BHUSHAN POOJARY
                  </span>
                  <span className="border border-[#0D0B0A] bg-[#0D0B0A] px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#FF5A1F]">
                    PX {pxLevel}
                  </span>
                </div>
                <div className="mt-0.5 flex items-center gap-2 font-mono-tech text-[11px] text-[#5C5349]">
                  <span className="inline-block h-2 w-2 bg-[#FF5A1F] animate-caret" />
                  <span>IST {istTime}</span>
                </div>
              </div>
            </div>

            {/* Stacked Pixel Headline */}
            <h1 className="font-pixel text-[3.1rem] leading-[0.9] tracking-tight sm:text-[4.8rem] lg:text-[5.8rem]">
              {headingLines.map((line, lineIdx) => (
                <span
                  key={line}
                  className={`block transition-all duration-700 ${
                    lineIdx === 1 ? "pixel-shadow-accent text-[#0D0B0A]" : ""
                  }`}
                  style={{
                    transform: ready ? "translateY(0)" : "translateY(24px)",
                    opacity: ready ? 1 : 0,
                    transitionDelay: `${lineIdx * 90}ms`,
                  }}
                >
                  {line}
                </span>
              ))}
            </h1>

            {/* Tilted Tape Label */}
            <div className="mt-4 mb-5 inline-block -rotate-[1.2deg] border-2 border-[#0D0B0A] bg-[#0D0B0A] px-4 py-1.5 shadow-hard-accent">
              <ScrambleText
                text={PORTFOLIO_PROFILE.tapeLabel}
                triggerKey={ready ? "go" : "wait"}
                triggerOnView={false}
                className="font-mono-tech text-xs font-semibold tracking-widest text-[#FF5A1F] uppercase sm:text-sm"
              />
            </div>

            <p className="max-w-lg font-geist text-base leading-relaxed text-[#2D2620] sm:text-lg">
              {PORTFOLIO_PROFILE.bio}
            </p>

            {/* Dual Magnetic CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="border-2 border-[#0D0B0A] bg-[#0D0B0A] px-6 py-3 font-mono-tech text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase shadow-hard-accent transition-transform hover:-translate-y-0.5"
              >
                SEE MY WORK →
              </MagneticButton>
              <MagneticButton
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="border-2 border-[#0D0B0A] bg-white px-6 py-3 font-mono-tech text-xs font-semibold tracking-wider text-[#0D0B0A] uppercase shadow-hard-ink transition-transform hover:-translate-y-0.5"
              >
                LET&apos;S TALK
              </MagneticButton>
            </div>

            {/* Location Line */}
            <div className="mt-6 flex items-center gap-2.5 font-mono-tech text-xs text-[#5C5349]">
              <span className="inline-block h-2.5 w-2.5 border border-[#0D0B0A] bg-[#FF5A1F]" />
              <span>{PORTFOLIO_PROFILE.location}</span>
            </div>
          </div>

          {/* Right Column: Anchor for Full-Screen KeycapOrb */}
          <div className="lg:col-span-6">
            <div id="heroOrbAnchor" className="h-[290px] w-full sm:h-[380px] lg:h-[440px]" />
          </div>
        </div>

        {/* Hero Bottom Meta Bar */}
        <div className="mt-10 flex items-center justify-between border-t border-[#0D0B0A]/15 pt-4 font-mono-tech text-[11px] tracking-widest text-[#5C5349] uppercase">
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 animate-bounce bg-[#FF5A1F]" />
            DRAG THE 3D ORB OR SCROLL DOWN
          </span>
          <span>{PORTFOLIO_PROFILE.versionTag}</span>
        </div>
      </div>
    </section>
  );
}
