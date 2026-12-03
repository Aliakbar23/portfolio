import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import TikTokIcon from "./TikTokIcon";
import type { RouteId } from "../router";
import type { Profile } from "../types";

interface FooterProps {
  profile: Profile;
  onNavigate: (route: RouteId) => void;
}

const LINKS: { id: RouteId; label: string }[] = [
  { id: "kuliah", label: "Kuliah" },
  { id: "source-code", label: "Source Code" },
  { id: "skill", label: "Skill" },
  { id: "apk", label: "APK" },
];

export default function Footer({ profile, onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 border-t-2 border-line bg-panel/60">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-ink sm:text-6xl">
              Ada ide? Mari bikin.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Terbuka untuk kolaborasi, tugas yang menantang, atau posisi
              magang. Ceritakan masalahnya, bukan cuma teknologinya.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="btn-pop px-6 py-3 text-sm"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Kirim Email
                </a>
              )}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-6 py-3 text-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <div className="flex flex-wrap gap-2">
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 font-mono text-xs font-semibold text-muted transition-colors hover:border-candy-lime hover:text-ink"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              {profile.linkedInUrl && (
                <a
                  href={profile.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Aliakbar"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-line bg-[#080A12] text-muted transition-colors hover:border-candy-lime hover:text-candy-lime"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {profile.instagramUrl && (
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Aliakbar"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-line bg-[#080A12] text-muted transition-colors hover:border-candy-pink hover:text-candy-pink"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {profile.tiktokUrl && (
                <a
                  href={profile.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Aliakbar"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-line bg-[#080A12] text-muted transition-colors hover:border-candy-cyan hover:text-candy-cyan"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0 })}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border-2 border-line bg-[#080A12] px-3.5 font-mono text-xs text-muted transition-colors hover:border-candy-lime hover:text-ink"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                Atas
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t-2 border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <span>
            © 2026 {profile.name} (MAARB) · {profile.program} {profile.period}
          </span>
          <span>React 19 · Vite · Tailwind v4 · Motion</span>
        </div>
      </div>
    </footer>
  );
}
