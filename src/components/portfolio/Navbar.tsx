import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_PROFILE } from "../../data/portfolioData";
import { MagneticButton } from "./MicroPrimitives";

const NAV_LINKS = [
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "work", label: "WORK" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "contact", label: "CONTACT" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("about");
  const [isDarkZone, setIsDarkZone] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const darkIds = ["skills", "more-work", "github", "experience", "education", "contact", "footer"];

    const onScroll = () => {
      const checkY = 76;
      let dark = false;
      for (const id of darkIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= checkY && r.bottom > checkY) {
          dark = true;
          break;
        }
      }
      setIsDarkZone(dark);

      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.42) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="nav"
      className={`fixed top-0 right-0 left-0 z-50 h-[72px] border-b-2 transition-colors duration-300 ${
        isDarkZone
          ? "border-[#2A2520] bg-[#0D0B0A]/88 text-[#F6EFE2] backdrop-blur-md"
          : "border-[#0D0B0A]/15 bg-[#F6EFE2]/92 text-[#0D0B0A] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-8">
        {/* Left Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
          className="font-pixel text-2xl tracking-wide transition-colors hover:text-[#FF5A1F]"
        >
          {PORTFOLIO_PROFILE.brandLogo}
        </a>

        {/* Center Nav Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative cursor-pointer font-pixel text-xl tracking-wider transition-colors hover:text-[#FF5A1F] ${
                  isActive ? "text-[#FF5A1F]" : ""
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute right-0 -bottom-1.5 left-0 h-[3px]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(to right, #FF5A1F 0 4px, transparent 4px 8px)",
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <MagneticButton
            onClick={() => scrollToSection("contact")}
            className={`cursor-pointer border-2 px-4 py-1.5 font-mono-tech text-xs font-semibold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
              isDarkZone
                ? "border-[#FF5A1F] bg-[#0D0B0A] text-[#FF5A1F] shadow-hard-accent-sm"
                : "border-[#0D0B0A] bg-[#0D0B0A] text-[#FF5A1F] shadow-hard-accent-sm"
            }`}
          >
            ENQUIRY
          </MagneticButton>
          <MagneticButton
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            className="border-2 border-[#0D0B0A] bg-white px-4 py-1.5 font-mono-tech text-xs font-semibold tracking-wider text-[#0D0B0A] uppercase shadow-hard-ink-sm transition-transform hover:-translate-y-0.5"
          >
            EMAIL
          </MagneticButton>
        </div>

        {/* Mobile Hamburger */}
        <button
          id="burger"
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className={`flex h-10 w-10 cursor-pointer items-center justify-center border-2 md:hidden ${
            isDarkZone
              ? "border-[#F6EFE2] bg-[#151210] text-[#F6EFE2]"
              : "border-[#0D0B0A] bg-white text-[#0D0B0A] shadow-hard-ink-sm"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mnav"
          className={`border-b-2 px-6 py-5 md:hidden ${
            isDarkZone
              ? "border-[#2A2520] bg-[#0D0B0A] text-[#F6EFE2]"
              : "border-[#0D0B0A] bg-[#F6EFE2] text-[#0D0B0A]"
          }`}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`text-left font-pixel text-2xl tracking-wider ${
                  activeId === item.id ? "text-[#FF5A1F]" : ""
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="flex-1 border-2 border-[#0D0B0A] bg-[#0D0B0A] py-2 font-mono-tech text-xs font-semibold text-[#FF5A1F] uppercase shadow-hard-accent-sm"
              >
                ENQUIRY
              </button>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="flex-1 border-2 border-[#0D0B0A] bg-white py-2 text-center font-mono-tech text-xs font-semibold text-[#0D0B0A] uppercase shadow-hard-ink-sm"
              >
                EMAIL
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
