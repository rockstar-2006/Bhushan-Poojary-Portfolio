import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { AboutSection } from "../components/portfolio/AboutSection";
import { ContactSection } from "../components/portfolio/ContactSection";
import { EducationSection } from "../components/portfolio/EducationSection";
import { ExperienceSection } from "../components/portfolio/ExperienceSection";
import { FeaturedWorkSection } from "../components/portfolio/FeaturedWorkSection";
import { FooterSection } from "../components/portfolio/FooterSection";
import { GithubSection } from "../components/portfolio/GithubSection";
import { HeroSection } from "../components/portfolio/HeroSection";
import { MarqueeBands } from "../components/portfolio/MarqueeBands";
import { MoreWorkSection } from "../components/portfolio/MoreWorkSection";
import { Navbar } from "../components/portfolio/Navbar";
import { Preloader } from "../components/portfolio/Preloader";
import { SkillsSection } from "../components/portfolio/SkillsSection";
import KeycapOrb, { type Keycap, type KeycapFinish } from "../components/ui/keycap-orb";
import { SKILL_AREAS } from "../data/portfolioData";
import { playTactileClick } from "../lib/audioAndEffects";

const FINISH_CYCLE: KeycapFinish[] = ["cobalt", "ink", "ash", "lime", "glass"];

const FULLSCREEN_ORB_KEYS: Keycap[] = SKILL_AREAS.flatMap((area, aIdx) =>
  area.tools.map((tool, tIdx) => ({
    label: tool.moduleCode,
    finish: FINISH_CYCLE[(aIdx + tIdx) % FINISH_CYCLE.length],
  }))
);

const WARM_ORB_PALETTE = {
  ink: { cap: "#201a17", legend: "#f6efe2" },
  ash: { cap: "#e7dccb", legend: "#5a2a14" },
  cobalt: { cap: "#c4552b", legend: "#6e2208" },
  lime: { cap: "#f2b33d", legend: "#3b2205" },
  glass: { cap: "#ffd0b0", legend: "#ff5a1f" },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bhushan Bhaskar Poojary — AI & Full-Stack Engineer" },
      {
        name: "description",
        content:
          "Interactive 3D portfolio of Bhushan Bhaskar Poojary — AI & Data Science Undergraduate, Full-Stack & AI Engineer.",
      },
    ],
  }),
  component: ModularPortfolioPage,
});

function ModularPortfolioPage() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [isDarkZone, setIsDarkZone] = useState(false);
  const [activeAreaId, setActiveAreaId] = useState<string | null>(null);
  const [activeToolId, setActiveToolId] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<{
    code: string;
    name: string;
    areaTitle: string;
  } | null>(null);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const [orbState, setOrbState] = useState<{
    explode: number;
    offset: [number, number];
    scale: number;
    opacity: number;
  }>({
    explode: 0,
    offset: [0.45, 0],
    scale: 0.56,
    opacity: 1,
  });

  useEffect(() => {
    const darkIds = ["skills", "more-work", "github", "experience", "education", "contact", "footer"];

    const getAnchor = (selector: string) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const ndcX = ((r.left + r.width / 2) / window.innerWidth) * 2 - 1;
      const ndcY = -((r.top + r.height / 2) / window.innerHeight) * 2 + 1;
      return { ndcX, ndcY, top: r.top, bottom: r.bottom };
    };

    const updateOnScroll = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const isMobile = vw < 768;
      const triggerY = vh * 0.48;

      let dark = false;
      for (const id of darkIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= triggerY && r.bottom > triggerY) {
          dark = true;
          break;
        }
      }
      setIsDarkZone(dark);

      const heroAnchor = getAnchor("#heroOrbAnchor");
      const skillsAnchor = getAnchor("#skillsStage");

      if (skillsAnchor && skillsAnchor.top < vh * 0.95 && skillsAnchor.bottom > 0) {
        // Coming from Hero into Skills: fly in from left/right sides & join (1 -> 0).
        // Leaving Skills downward: keep assembled (explode = 0) and fade out cleanly.
        const entering = skillsAnchor.top > vh * 0.25
          ? Math.min(1, Math.max(0, (skillsAnchor.top - vh * 0.25) / (vh * 0.6)))
          : 0;
        const leavingOpacity = skillsAnchor.bottom < vh * 0.35
          ? Math.max(0, skillsAnchor.bottom / (vh * 0.35))
          : 1;
        const enterOpacity = 1 - Math.max(0, (entering - 0.55) / 0.45);
        setOrbState({
          explode: entering,
          offset: [skillsAnchor.ndcX * (1 - entering), (skillsAnchor.ndcY + (isMobile ? 0.04 : 0.06)) * (1 - entering)],
          scale: isMobile ? 0.46 : 0.5,
          opacity: Math.min(leavingOpacity, enterOpacity),
        });
      } else if (heroAnchor && heroAnchor.bottom > vh * 0.15) {
        // Hero -> About: stay assembled while heroOrbAnchor is visible, then expand outward
        const heroLeaveStart = isMobile ? vh * 0.65 : vh * 0.35;
        const exp = window.scrollY > heroLeaveStart
          ? Math.max(0, Math.min(1, (window.scrollY - heroLeaveStart) / (vh * 0.45)))
          : 0;
        const op = Math.max(0, 1 - Math.max(0, (exp - 0.35) / 0.55));
        setOrbState({
          explode: exp,
          offset: [heroAnchor.ndcX * (1 - exp), heroAnchor.ndcY * (1 - exp)],
          scale: (isMobile ? 0.46 : 0.56) + exp * 0.05,
          opacity: op,
        });
      } else {
        // Invisible in middle of About and after Skills (Work / Experience / Contact / Footer)
        setOrbState((prev) => ({
          ...prev,
          explode: skillsAnchor && skillsAnchor.top < 0 ? 0 : 1,
          opacity: 0,
        }));
      }
    };

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        updateOnScroll();
      });
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const win = window as unknown as {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      Lenis?: any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      gsap?: any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ScrollTrigger?: any;
    };

    if (!win.Lenis || window.innerWidth < 768) return;

    const lenis = new win.Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    if (win.gsap && win.ScrollTrigger) {
      win.gsap.registerPlugin(win.ScrollTrigger);
      lenis.on("scroll", win.ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      win.gsap.ticker.add(tick);
      win.gsap.ticker.lagSmoothing(0);
      return () => {
        win.gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const handleHover = useCallback((areaId: string | null, toolId: string | null) => {
    setActiveAreaId(areaId);
    setActiveToolId(toolId);
  }, []);

  const handleSelectTool = useCallback(
    (tool: { code: string; name: string; areaTitle: string }) => {
      setSelectedTool(tool);
      setFocusTrigger((n) => n + 1);
    },
    []
  );

  return (
    <div
      className="relative min-h-screen selection:bg-[#FF5A1F] selection:text-[#0D0B0A]"
      style={{
        backgroundColor: isDarkZone ? "#0D0B0A" : "#F6EFE2",
        backgroundImage: isDarkZone
          ? "linear-gradient(to right, rgba(246, 239, 226, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(246, 239, 226, 0.055) 1px, transparent 1px)"
          : "linear-gradient(to right, rgba(13, 11, 10, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 11, 10, 0.06) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
        transition: "background-color 600ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {!loaderDone && <Preloader onComplete={handleLoaderComplete} />}

      <Navbar />

      {/* Single Full-Screen Fixed KeycapOrb Layer */}
      <div
        className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-300"
        style={{ opacity: orbState.opacity }}
        aria-hidden="true"
      >
        <KeycapOrb
          keys={FULLSCREEN_ORB_KEYS}
          palette={WARM_ORB_PALETTE}
          glow="#ff5a1f"
          rings={10}
          scale={orbState.scale}
          speed={-0.6}
          explode={orbState.explode}
          offset={orbState.offset}
          focusKey={selectedTool?.code ?? null}
          focusTrigger={focusTrigger}
          transparent
          reflection={false}
          paused={orbState.opacity <= 0.02}
          height="100vh"
          onKeyPress={(key, index) => {
            playTactileClick(index % 12);
            const code = key.label || "KEY";
            const foundArea = SKILL_AREAS.find((a) =>
              a.tools.some((t) => t.moduleCode === code)
            );
            const foundTool = foundArea?.tools.find((t) => t.moduleCode === code);
            setSelectedTool({
              code,
              name: foundTool?.name ?? code,
              areaTitle: foundArea?.title ?? "Stack Cap",
            });
          }}
        />
      </div>

      <main>
        <HeroSection ready={loaderDone} />
        <MarqueeBands />
        <AboutSection />
        <SkillsSection
          activeAreaId={activeAreaId}
          activeToolId={activeToolId}
          selectedTool={selectedTool}
          onHoverArea={handleHover}
          onSelectTool={handleSelectTool}
        />
        <FeaturedWorkSection />
        <MoreWorkSection />
        <GithubSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>

      <FooterSection />
    </div>
  );
}
