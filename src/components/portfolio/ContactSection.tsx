import React from "react";
import { ArrowUpRight, Mail, MessageSquare, Sparkles } from "lucide-react";
import { PORTFOLIO_PROFILE } from "../../data/portfolioData";
import ValeWaitlistFooter from "../ui/vale-waitlist-footer";
import { RevealText, ScrambleText } from "./MicroPrimitives";

export function ContactSection() {
  const directLinks = [
    { label: "Availability", value: PORTFOLIO_PROFILE.availability, href: null, icon: Sparkles },
    { label: "Email", value: PORTFOLIO_PROFILE.email, href: `mailto:${PORTFOLIO_PROFILE.email}`, icon: Mail },
    { label: "LinkedIn", value: "linkedin.com/in/bhushan-poojary-26a717296", href: PORTFOLIO_PROFILE.socials[0].href, icon: MessageSquare },
    { label: "GitHub", value: "github.com/rockstar-2006", href: PORTFOLIO_PROFILE.socials[1].href, icon: MessageSquare },
    { label: "LeetCode", value: "leetcode.com/u/NyYdc4RBn5", href: PORTFOLIO_PROFILE.socials[2].href, icon: MessageSquare },
    { label: "Instagram", value: "@_vinu_.4", href: PORTFOLIO_PROFILE.socials[3].href, icon: MessageSquare },
  ];

  return (
    <section
      id="contact"
      className="relative z-30 border-t border-[#2A2520] pt-24 pb-16 text-[#F6EFE2] sm:pt-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="border-2 border-[#0D0B0A] bg-[#FF5A1F] px-2.5 py-0.5 font-mono-tech text-xs font-bold text-[#0D0B0A]">
              [05]
            </span>
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#9D9388] uppercase">
              ENQUIRY
            </span>
          </div>
          <h2 className="font-pixel text-5xl leading-[0.95] tracking-tight sm:text-6xl">
            <ScrambleText text="Have something in mind?" />{" "}
            <span className="text-[#FF5A1F]">
              <ScrambleText text="Let's talk." />
            </span>
          </h2>
          <RevealText delay={80}>
            <p className="mt-3 max-w-xl font-geist text-sm text-[#9D9388] sm:text-base">
              Drop your email in the valley console below for full-time AI / Full-Stack roles, 3D web builds, or collaborations.
            </p>
          </RevealText>
        </div>

        {/* Theme-Matched ValeWaitlistFooter Parallax Valley Scene (Transparent Edges!) */}
        <div className="relative w-full overflow-hidden">
          <ValeWaitlistFooter
            height={480}
            brand="Bhushan Poojary"
            headline="Let's build something together"
            subline="Drop your email to start an enquiry — I reply within 24 hours."
            cta="Start an enquiry"
            placeholder="you@company.com"
            submitLabel="Send"
            doneHeadline="Enquiry received!"
            doneLabel="Sent"
            contactTitle="Reach Bhushan directly"
            contactLine={`${PORTFOLIO_PROFILE.email} · ${PORTFOLIO_PROFILE.phone}`}
            links={[
              { label: "LinkedIn", href: PORTFOLIO_PROFILE.socials[0].href },
              { label: "Schedule / Email", href: `mailto:${PORTFOLIO_PROFILE.email}` },
            ]}
          />
        </div>

        {/* Compact Direct Channels Grid */}
        <RevealText delay={120}>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {directLinks.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 border border-[#2A2520]/80 bg-[#151210]/85 px-4 py-3 transition-colors hover:border-[#FF5A1F]/60 sm:bg-[#151210]/45 sm:backdrop-blur-md"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#2A2520] bg-[#0D0B0A] text-[#FF5A1F]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] tracking-wider text-[#9D9388] uppercase">
                        {item.label}
                      </div>
                      <div className="truncate font-geist text-xs font-medium text-[#F6EFE2]">
                        {item.value}
                      </div>
                    </div>
                  </div>

                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                      className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#2A2520] text-[#9D9388] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </RevealText>
      </div>
    </section>
  );
}
