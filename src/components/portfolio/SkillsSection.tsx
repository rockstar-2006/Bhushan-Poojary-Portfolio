import React from "react";
import { SKILL_AREAS } from "../../data/portfolioData";
import { playTactileClick } from "../../lib/audioAndEffects";
import { PixelSprite, RevealText, ScrambleText } from "./MicroPrimitives";

interface SkillsSectionProps {
  activeAreaId: string | null;
  activeToolId: string | null;
  selectedTool: { code: string; name: string; areaTitle: string } | null;
  onHoverArea: (areaId: string | null, toolId: string | null) => void;
  onSelectTool: (tool: { code: string; name: string; areaTitle: string }) => void;
}

export function SkillsSection({
  activeAreaId,
  activeToolId,
  selectedTool,
  onHoverArea,
  onSelectTool,
}: SkillsSectionProps) {
  const activeArea = SKILL_AREAS.find((a) => a.id === activeAreaId);
  const activeTool = activeArea?.tools.find((t) => t.id === activeToolId);

  return (
    <section
      id="skills"
      className="relative z-30 py-24 text-[#F6EFE2] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="border-2 border-[#0D0B0A] bg-[#FF5A1F] px-2.5 py-0.5 font-mono-tech text-xs font-bold text-[#0D0B0A]">
              [02]
            </span>
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#9D9388] uppercase">
              SKILLS
            </span>
          </div>
          <h2 className="font-pixel text-5xl tracking-tight text-[#F6EFE2] sm:text-6xl">
            <ScrambleText text="What I work with" />
          </h2>
          <RevealText delay={80}>
            <p className="mt-3 max-w-xl font-geist text-base text-[#9D9388] sm:text-lg">
              Click any tech stack below to rotate the 3D Keycap Orb to that cap and inspect it.
            </p>
          </RevealText>
        </div>

        {/* 2-Column Interactive Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: 7 Numbered Skill Rows */}
          <div className="space-y-3 lg:col-span-7">
            {SKILL_AREAS.map((area, areaIdx) => {
              const isRowActive = activeAreaId === area.id;
              return (
                <RevealText key={area.id} delay={areaIdx * 45}>
                  <div
                    onMouseEnter={() => {
                      playTactileClick(areaIdx);
                      onHoverArea(area.id, null);
                    }}
                    onMouseLeave={() => onHoverArea(null, null)}
                    className={`border-l-4 border border-[#2A2520]/80 p-4 transition-all duration-200 sm:p-5 sm:backdrop-blur-md ${
                      isRowActive
                        ? "border-l-[#FF5A1F] border-[#FF5A1F]/40 bg-[#FF5A1F]/12"
                        : "border-l-[#2A2520] bg-[#151210]/85 sm:bg-[#151210]/45 hover:border-[#3E3730]"
                    }`}
                  >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs font-semibold text-[#FF5A1F]">
                        {area.index}
                      </span>
                      <h3 className="font-grotesk text-lg font-semibold text-[#F6EFE2] sm:text-xl">
                        {area.title}
                      </h3>
                      <span className="font-mono-tech text-xs text-[#9D9388]">
                        ×{area.count}
                      </span>
                    </div>
                    <PixelSprite kind={area.sprite} className="h-7 w-7 shrink-0" />
                  </div>

                  {/* Tool Pills (Hover highlights, Click rotates 3D Orb to that cap!) */}
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {area.tools.map((tool, tIdx) => {
                      const isSelected = selectedTool?.code === tool.moduleCode;
                      const isToolActive = activeToolId === tool.id || isSelected;
                      return (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            playTactileClick(tIdx + 3);
                            onSelectTool({
                              code: tool.moduleCode,
                              name: tool.name,
                              areaTitle: area.title,
                            });
                            onHoverArea(area.id, tool.id);
                          }}
                          onMouseEnter={(e) => {
                            e.stopPropagation();
                            onHoverArea(area.id, tool.id);
                          }}
                          onMouseLeave={(e) => {
                            e.stopPropagation();
                            onHoverArea(area.id, null);
                          }}
                          className={`cursor-pointer border px-2.5 py-1 font-mono-tech text-xs transition-all ${
                            isSelected
                              ? "border-[#FF5A1F] bg-[#FF5A1F] font-bold text-[#0D0B0A] shadow-hard-accent-sm"
                              : isToolActive
                              ? "border-[#FF5A1F] bg-[#FF5A1F]/25 font-semibold text-[#F6EFE2]"
                              : isRowActive
                              ? "border-[#FF5A1F]/60 bg-[#0D0B0A] text-[#F6EFE2]"
                              : "border-[#2F2924] bg-[#0D0B0A]/80 text-[#C8BFB5] hover:border-[#FF5A1F]"
                          }`}
                        >
                          <span className="mr-1.5 opacity-60">{tool.moduleCode}</span>
                          {tool.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
                </RevealText>
              );
            })}
          </div>

          {/* Right: Sticky Anchor for Full-Screen KeycapOrb */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div id="skillsStage" className="flex min-h-[380px] flex-col justify-end sm:min-h-[430px]">
              <div className="mt-auto flex w-full items-center justify-between border border-[#2A2520]/80 bg-[#151210]/85 px-3.5 py-2 font-mono-tech text-xs sm:bg-[#151210]/45 sm:backdrop-blur-md">
                <span className="text-[#9D9388]">
                  {selectedTool
                    ? `${selectedTool.code} · ${selectedTool.name}`
                    : activeTool
                    ? `${activeTool.moduleCode} · ${activeTool.name}`
                    : activeArea
                    ? `${activeArea.index} · ${activeArea.title}`
                    : "CLICK A SKILL TO ROTATE ORB"}
                </span>
                <span className="inline-block h-2 w-2 bg-[#FF5A1F]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
