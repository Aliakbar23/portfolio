import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import type { RouteId } from "../router";
import { assetUrl } from "../utils/assets";
import TikTokIcon from "./TikTokIcon";

interface NavbarProps {
  profileName: string;
  githubUrl: string;
  tiktokUrl?: string;
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

const LINKS: { id: RouteId; label: string }[] = [
  { id: "kuliah", label: "Kuliah" },
  { id: "source-code", label: "Source Code" },
  { id: "skill", label: "Skill" },
  { id: "apk", label: "APK" },
];

export default function Navbar({
  profileName,
  githubUrl,
  tiktokUrl,
  activeRoute,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (route: RouteId) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-[#080A12]/90 backdrop-blur-md">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <button
          type="button"
          onClick={() => go("home")}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full py-1 pr-2 text-left transition-transform hover:-rotate-1"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-[#080A12] bg-ink p-1 shadow-[2px_2px_0_#C6F24E]">
            <img
              src={assetUrl("/logo.png")}
              alt="Logo MAARB"
              className="h-full w-full object-contain"
              loading="eager"
            />
          </span>
          <span className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="font-display text-base font-extrabold tracking-tight text-ink">
              {profileName}
            </span>
            <span className="font-mono text-xs font-bold text-candy-lime">
              /MAARB
            </span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const active = activeRoute === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                aria-current={active ? "page" : undefined}
                className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all ${
                  active
                    ? "-rotate-1 border-2 border-[#080A12] bg-candy-lime text-[#080A12] shadow-[3px_3px_0_#080A12]"
                    : "border-2 border-transparent text-muted hover:border-line hover:text-ink"
                }`}
              >
                {link.label}
              </button>
            );
          })}

          {tiktokUrl && (
            <a
              href={tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: "#FF7AC6" }}
              className="btn-pop ml-2 px-4 py-1.5 text-sm"
            >
              <TikTokIcon className="h-3.5 w-3.5" />
              Follow TikTok
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-line bg-panel text-ink transition-colors hover:border-candy-lime md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t-2 border-line bg-panel px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {LINKS.map((link) => {
                const active = activeRoute === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => go(link.id)}
                    aria-current={active ? "page" : undefined}
                    className={`w-full cursor-pointer rounded-xl border-2 px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                      active
                        ? "border-[#080A12] bg-candy-lime text-[#080A12]"
                        : "border-line text-ink hover:border-candy-lime/60"
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => go("home")}
                className="w-full cursor-pointer rounded-xl border-2 border-line px-3 py-2.5 text-left text-sm font-semibold text-ink transition-colors hover:border-candy-lime/60"
              >
                Home &amp; Profil
              </button>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between rounded-xl border-2 border-line px-3 py-2.5 text-sm font-semibold text-muted transition-colors hover:border-candy-lime/60 hover:text-ink"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {tiktokUrl && (
                <a
                  href={tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  style={{ backgroundColor: "#FF7AC6" }}
                  className="btn-pop mt-1 w-full px-4 py-2.5 text-sm"
                >
                  <TikTokIcon className="h-4 w-4" />
                  Follow TikTok
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
