import React, { useEffect, useState } from "react";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [pct, setPct] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let current = 0;
    const timer = window.setInterval(() => {
      current += Math.floor(Math.random() * 11) + 7;
      if (current >= 100) {
        current = 100;
        setPct(100);
        window.clearInterval(timer);
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(onComplete, 420);
        }, 180);
      } else {
        setPct(current);
      }
    }, 55);
    return () => window.clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#F6EFE2] px-6 transition-all duration-500 ${
        exiting ? "pointer-events-none -translate-y-6 opacity-0" : "opacity-100"
      }`}
      aria-label="Loading portfolio"
    >
      <div className="w-full max-w-md">
        <div className="mb-3 flex items-baseline gap-2 font-mono-tech text-xs tracking-widest uppercase">
          <span className="font-pixel text-lg text-[#FF5A1F]">BHUSHAN_P</span>
          <span className="text-[#5C5349]">/ portfolio · no. 01</span>
        </div>

        <div className="font-pixel text-7xl leading-none tracking-tight text-[#FF5A1F] sm:text-8xl">
          {String(pct).padStart(2, "0")}%
        </div>

        <div className="mt-4 h-3 w-full border-2 border-[#FF5A1F] bg-[#F6EFE2] p-0.5">
          <div
            className="h-full bg-[#FF5A1F] transition-all duration-100"
            style={{ width: `${pct}%` }}
          />
        </div>

        <p className="mt-3 font-mono-tech text-xs text-[#5C5349]">
          loading: first screen → server behind it
        </p>
      </div>
    </div>
  );
}
