import React, { useEffect, useRef, useState } from "react";

const CIPHER_CHARS = "▓░<>[]={}/+*#";

export function ScrambleText({
  text,
  className = "",
  triggerOnView = true,
  triggerKey,
}: {
  text: string;
  className?: string;
  triggerOnView?: boolean;
  triggerKey?: number | string;
}) {
  const [display, setDisplay] = useState(text);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasPlayed = useRef(false);

  const runScramble = () => {
    let frame = 0;
    const totalFrames = Math.max(14, text.length * 1.4);
    const interval = window.setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const lockedCount = Math.floor(progress * text.length);

      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < lockedCount) return ch;
          return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
        })
        .join("");

      setDisplay(next);
      if (frame >= totalFrames) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 28);
    return () => window.clearInterval(interval);
  };

  useEffect(() => {
    if (triggerKey !== undefined) {
      return runScramble();
    }
  }, [triggerKey]);

  useEffect(() => {
    if (!triggerOnView || !ref.current) return;
    const el = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayed.current) {
          hasPlayed.current = true;
          runScramble();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, triggerOnView]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  target,
  rel,
  type = "button",
  strength = 0.28,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  strength?: number;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: offset.x === 0 && offset.y === 0 ? "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)" : "transform 0.08s linear",
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={`inline-flex items-center justify-center ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`inline-flex items-center justify-center ${className}`}
    >
      {children}
    </button>
  );
}

export function CountUpNumber({
  target,
  prefix = "",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const dur = 1100;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(eased * target));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export function RevealText({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const win = window as unknown as {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      gsap?: any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ScrollTrigger?: any;
    };

    if (win.gsap && win.ScrollTrigger) {
      win.gsap.registerPlugin(win.ScrollTrigger);
      const isMobile = window.innerWidth < 768;
      const ctx = win.gsap.context(() => {
        win.gsap.fromTo(
          el,
          isMobile ? { y: 18, opacity: 0 } : { y: 24, opacity: 0, filter: "blur(5px)" },
          {
            y: 0,
            opacity: 1,
            ...(isMobile ? {} : { filter: "blur(0px)", clearProps: "filter" }),
            duration: isMobile ? 0.5 : 0.68,
            delay: delay / 1000,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: isMobile ? "play none none none" : "play none none reverse",
            },
          }
        );
      }, el);
      return () => ctx.revert();
    }

    // Fallback if GSAP isn't ready
    el.style.opacity = "1";
  }, [delay]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}

export type SpriteKind =
  | "monitors"
  | "gears"
  | "cube3d"
  | "phone"
  | "database"
  | "key"
  | "rocket"
  | "globe"
  | "terminal"
  | "mobile"
  | "puzzle"
  | "gradcap"
  | "trophy"
  | "medal";

export function PixelSprite({
  kind,
  className = "w-7 h-7",
  color = "#FF5A1F",
}: {
  kind: SpriteKind;
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {kind === "monitors" && (
        <>
          <rect x="1" y="2" width="14" height="9" fill={color} />
          <rect x="2" y="3" width="12" height="7" fill="#0D0B0A" />
          <rect x="4" y="5" width="4" height="1" fill={color} />
          <rect x="4" y="7" width="7" height="1" fill="#F6EFE2" />
          <rect x="6" y="11" width="4" height="2" fill={color} />
          <rect x="4" y="13" width="8" height="1" fill={color} />
        </>
      )}
      {kind === "gears" && (
        <>
          <rect x="6" y="2" width="4" height="12" fill={color} />
          <rect x="2" y="6" width="12" height="4" fill={color} />
          <rect x="4" y="4" width="8" height="8" fill={color} />
          <rect x="6" y="6" width="4" height="4" fill="#0D0B0A" />
        </>
      )}
      {kind === "cube3d" && (
        <>
          <rect x="5" y="1" width="6" height="2" fill={color} />
          <rect x="3" y="3" width="10" height="2" fill={color} />
          <rect x="2" y="5" width="6" height="7" fill={color} />
          <rect x="8" y="5" width="6" height="7" fill="#F6EFE2" />
          <rect x="5" y="12" width="6" height="2" fill={color} />
        </>
      )}
      {kind === "phone" && (
        <>
          <rect x="4" y="1" width="8" height="14" fill={color} />
          <rect x="5" y="3" width="6" height="9" fill="#0D0B0A" />
          <rect x="7" y="13" width="2" height="1" fill="#0D0B0A" />
        </>
      )}
      {kind === "database" && (
        <>
          <rect x="3" y="2" width="10" height="3" fill={color} />
          <rect x="3" y="6" width="10" height="3" fill={color} />
          <rect x="3" y="10" width="10" height="4" fill={color} />
          <rect x="4" y="3" width="2" height="1" fill="#0D0B0A" />
          <rect x="4" y="7" width="2" height="1" fill="#0D0B0A" />
          <rect x="4" y="11" width="2" height="1" fill="#0D0B0A" />
        </>
      )}
      {kind === "key" && (
        <>
          <rect x="2" y="5" width="5" height="5" fill={color} />
          <rect x="3" y="6" width="3" height="3" fill="#0D0B0A" />
          <rect x="7" y="7" width="7" height="2" fill={color} />
          <rect x="10" y="9" width="2" height="2" fill={color} />
          <rect x="13" y="9" width="1" height="3" fill={color} />
        </>
      )}
      {kind === "rocket" && (
        <>
          <rect x="7" y="1" width="2" height="3" fill={color} />
          <rect x="5" y="4" width="6" height="6" fill={color} />
          <rect x="7" y="5" width="2" height="2" fill="#0D0B0A" />
          <rect x="3" y="8" width="2" height="3" fill={color} />
          <rect x="11" y="8" width="2" height="3" fill={color} />
          <rect x="6" y="11" width="4" height="3" fill="#F6EFE2" />
        </>
      )}
      {kind === "globe" && (
        <>
          <rect x="4" y="2" width="8" height="12" fill={color} />
          <rect x="2" y="4" width="12" height="8" fill={color} />
          <rect x="4" y="5" width="8" height="1" fill="#0D0B0A" />
          <rect x="4" y="10" width="8" height="1" fill="#0D0B0A" />
          <rect x="7" y="3" width="2" height="10" fill="#0D0B0A" />
        </>
      )}
      {kind === "terminal" && (
        <>
          <rect x="1" y="2" width="14" height="12" fill="#0D0B0A" />
          <rect x="2" y="3" width="12" height="10" fill={color} />
          <rect x="3" y="4" width="10" height="8" fill="#0D0B0A" />
          <rect x="4" y="6" width="2" height="1" fill={color} />
          <rect x="5" y="7" width="2" height="1" fill={color} />
          <rect x="4" y="8" width="2" height="1" fill={color} />
          <rect x="8" y="9" width="3" height="1" fill="#F6EFE2" />
        </>
      )}
      {kind === "mobile" && (
        <>
          <rect x="5" y="1" width="6" height="14" fill="#0D0B0A" />
          <rect x="6" y="2" width="4" height="10" fill={color} />
          <rect x="7" y="13" width="2" height="1" fill={color} />
        </>
      )}
      {kind === "puzzle" && (
        <>
          <rect x="3" y="4" width="10" height="9" fill={color} />
          <rect x="6" y="2" width="4" height="2" fill={color} />
          <rect x="13" y="7" width="2" height="3" fill={color} />
          <rect x="5" y="7" width="2" height="2" fill="#0D0B0A" />
        </>
      )}
      {kind === "gradcap" && (
        <>
          <rect x="2" y="5" width="12" height="2" fill={color} />
          <rect x="5" y="3" width="6" height="2" fill={color} />
          <rect x="4" y="7" width="8" height="4" fill={color} />
          <rect x="13" y="7" width="1" height="5" fill="#F6EFE2" />
        </>
      )}
      {kind === "trophy" && (
        <>
          <rect x="4" y="2" width="8" height="6" fill={color} />
          <rect x="2" y="3" width="2" height="3" fill={color} />
          <rect x="12" y="3" width="2" height="3" fill={color} />
          <rect x="7" y="8" width="2" height="3" fill={color} />
          <rect x="5" y="11" width="6" height="2" fill={color} />
        </>
      )}
      {kind === "medal" && (
        <>
          <rect x="5" y="1" width="2" height="5" fill="#F6EFE2" />
          <rect x="9" y="1" width="2" height="5" fill="#F6EFE2" />
          <rect x="4" y="6" width="8" height="8" fill={color} />
          <rect x="6" y="8" width="4" height="4" fill="#0D0B0A" />
        </>
      )}
    </svg>
  );
}
