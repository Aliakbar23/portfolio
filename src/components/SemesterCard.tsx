import { Semester } from "../types";
import { FolderGit2, ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";

interface SemesterCardProps {
  semester: Semester;
  onClick: () => void;
  index: number;
}

export function getSemesterColors(colorKey: string) {
  switch (colorKey) {
    case "s1":
      return { color: "#FF4D6D", colorGlow: "#FF8FA3", rgb: "255, 77, 109" };
    case "s2":
      return { color: "#FF9E00", colorGlow: "#FFCA6E", rgb: "255, 158, 0" };
    case "s3":
      return { color: "#C8F03C", colorGlow: "#E0FF80", rgb: "200, 240, 60" };
    case "s4":
      return { color: "#00E5FF", colorGlow: "#80F0FF", rgb: "0, 229, 255" };
    case "s5":
      return { color: "#BF6BFF", colorGlow: "#DFA8FF", rgb: "191, 107, 255" };
    case "s6":
      return { color: "#00FFA3", colorGlow: "#80FFD0", rgb: "0, 255, 163" };
    default:
      return { color: "#00E5FF", colorGlow: "#80F0FF", rgb: "0, 229, 255" };
  }
}

export default function SemesterCard({
  semester,
  onClick,
  index,
}: SemesterCardProps) {
  const { color, colorGlow, rgb } = getSemesterColors(semester.colorKey);

  const glowStyle = {
    boxShadow: `0 0 15px rgba(${rgb}, 0.25)`,
  };

  const IconComponent =
    (LucideIcons as any)[semester.iconName] || LucideIcons.Rocket;

  return (
    <div
      className="tl-card group relative z-10 mb-12 flex cursor-pointer flex-col gap-y-4 opacity-100 transition-all duration-300 md:grid md:grid-cols-[48px_1fr] md:gap-x-8"
      onClick={onClick}
    >
      {/* Node & Connector lines for timeline spine */}
      <div className="tl-spine-col relative hidden flex-col items-center pt-9 md:flex">
        <div
          className="tl-node z-10 h-3.5 w-3.5 rounded-full border-2 border-[#080810] transition-all duration-300"
          style={{
            color: color,
            backgroundColor: color,
            boxShadow: `0 0 0 1px ${color}, 0 0 12px ${colorGlow}`,
          }}
        />
        <div className="tl-connector mt-2 w-[1px] flex-1 bg-white/10 transition-colors duration-300 group-hover:bg-white/25" />
      </div>

      {/* Main Card Body */}
      <div
        className="tl-body overflow-hidden rounded-sm border border-white/5 bg-[#12121F] transition-all duration-300 focus-within:ring-2 focus-within:ring-[currentColor] hover:translate-x-1.5 hover:border-white/15"
        style={glowStyle}
      >
        {/* Dynamic Glowing Semi-Stripe at top */}
        <div
          className="tl-stripe h-[3px] w-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${colorGlow})`,
          }}
        />

        <div className="tl-card-inner p-6 md:p-8">
          {/* Card Title Bar */}
          <div className="tl-card-head mb-5 flex items-start justify-between gap-4">
            <span
              className="tl-sem-tag rounded-[2px] border border-current px-3 py-1 font-mono text-[11px] font-bold tracking-[0.15em] uppercase"
              style={{ color: color }}
            >
              Semester {semester.number}
            </span>
            <span className="tl-sem-icon text-2xl text-white/90 drop-shadow-[0_0_8px_rgba(255,255,255,0.15)] filter select-none">
              <IconComponent className="h-7 w-7" style={{ color }} />
            </span>
          </div>

          {/* Heading */}
          <h3 className="tl-card-title mb-2 font-sans text-2xl font-extrabold tracking-tight text-white transition-colors duration-200 group-hover:text-white/95 md:text-3xl">
            {semester.title}
          </h3>

          {/* Description */}
          <p className="tl-card-desc mb-6 max-w-2xl text-sm leading-relaxed font-light text-[#8080AA] md:text-[14px]">
            {semester.shortDesc}
          </p>

          {/* Tags list */}
          <div className="tl-tags mb-6 flex flex-wrap gap-1.5">
            {semester.tags.map((tag) => (
              <span
                key={tag}
                className="tl-tag rounded-[2px] border border-white/5 bg-[#1A1A2E] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#8080AA] transition-colors group-hover:border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>

            {/* Images thumbnail preview */}
            {semester.images && semester.images.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {semester.images.map((img, i) => (
                  <img
                    key={i}
                    src={img.url}
                    alt={img.caption}
                    className="h-12 w-12 object-cover rounded border border-white/10"
                  />
                ))}
              </div>
            )}

            {/* Bottom Projects List & Action indicator */}
            <div className="tl-projects flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-5 md:flex-row md:items-center">
            <div className="flex w-full flex-col gap-1.5 md:max-w-md">
              <span className="flex items-center gap-1 font-mono text-[10px] tracking-wider text-white/30 uppercase">
                <FolderGit2 className="h-3.5 w-3.5" /> High-impact Projects
              </span>
              <div className="line-clamp-1 font-sans text-xs text-[#8080AA]">
                {semester.projects.map((p) => p.name).join(" • ")}
              </div>
            </div>

            <span
              className="inline-flex items-center gap-1.5 self-end font-mono text-xs tracking-wider text-white/40 uppercase transition-colors duration-300 group-hover:text-white md:self-auto"
              style={{ color: color }}
            >
              Detail Semester{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
