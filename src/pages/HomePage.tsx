import type { CSSProperties } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  FolderGit2,
  Github,
  GraduationCap,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import AboutBento from "../components/AboutBento";
import { appReleases, campus, skillEntries, sourceProjects } from "../content";
import type { RouteId } from "../router";
import type { Profile, Semester } from "../types";
import { assetUrl } from "../utils/assets";

interface HomePageProps {
  profile: Profile;
  semesters: Semester[];
  onNavigate: (route: RouteId) => void;
}

interface Door {
  route: RouteId;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

export default function HomePage({
  profile,
  semesters,
  onNavigate,
}: HomePageProps) {
  const totalCourses = semesters.reduce(
    (sum, sem) => sum + (sem.courses?.length ?? sem.materials.length),
    0
  );
  const totalProjects = semesters.reduce(
    (sum, sem) => sum + sem.projects.length,
    0
  );
  const doors: Door[] = [
    {
      route: "kuliah",
      number: "01",
      title: "Kuliah",
      description: `${semesters.length} semester, ${totalCourses} mata kuliah, ${totalProjects} proyek, dan kuis di tiap silabus.`,
      icon: GraduationCap,
      accent: "#C6F24E",
    },
    {
      route: "source-code",
      number: "02",
      title: "Source Code",
      description: `${sourceProjects.length} repo yang sudah jalan. Lihat source, buka demo, unduh ZIP.`,
      icon: FolderGit2,
      accent: "#22D3EE",
    },
    {
      route: "skill",
      number: "03",
      title: "Skill",
      description: `${skillEntries.length} skill open-source yang aku pakai, lengkap dengan cara pasangnya.`,
      icon: Sparkles,
      accent: "#FF7AC6",
    },
    {
      route: "apk",
      number: "04",
      title: "APK",
      description: `${appReleases.length} rilis siap pasang: MpvDroid, BacaKu, AgriLog, dan Pintas.`,
      icon: Smartphone,
      accent: "#FFA45C",
    },
  ];

  return (
    <>
      <section className="relative mx-auto max-w-[1240px] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <span className="header-sparkle absolute top-0 right-0 hidden font-display text-[170px] leading-none font-extrabold text-ink/10 select-none sm:block lg:right-8 lg:text-[220px]">
            ✦
          </span>
        </div>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10, scale: 0.85, rotate: -8 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: -2 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="sticker bg-candy-lime"
            >
              Belajar bareng · 2023–2027
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-[clamp(48px,8vw,96px)] leading-[0.94] font-extrabold tracking-[-0.045em] text-ink"
            >
              Halo, saya{" "}
              <span className="relative inline-block text-candy-lime">
                Aliakbar
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
                  className="absolute -bottom-1 left-0 -z-10 h-3 w-full origin-left -rotate-1 rounded-full bg-candy-lime/25"
                />
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Catatan kuliah, source code, skill, dan aplikasi yang sudah
              jalan. Semua terbuka, gratis, dalam satu tempat.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <button
                type="button"
                onClick={() => onNavigate("kuliah")}
                className="btn-pop px-5 py-3 text-sm"
              >
                Jelajahi Kuliah
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById("about")?.scrollIntoView()
                }
                className="btn-ghost px-5 py-3 text-sm"
              >
                Kenalan dulu
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[390px] lg:col-span-5 lg:ml-auto"
          >
            <div className="play-card p-4 sm:rotate-[1.5deg]">
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">
                Player card
              </span>

              <div className="relative mt-4 overflow-hidden rounded-xl border-2 border-line bg-[linear-gradient(160deg,#1A2233_0%,#10131F_55%,#080A12_100%)] px-4 pt-5">
                <div
                  aria-hidden="true"
                  className="studio-grid-bg absolute inset-0 opacity-50"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-candy-lime/15 blur-2xl"
                />
                <motion.div
                  initial={{ opacity: 0, y: 28, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mx-auto aspect-[5/4] w-full max-w-[300px]"
                >
                  <img
                    src={assetUrl("/profil.webp")}
                    alt="Foto Aliakbar"
                    loading="eager"
                    className="h-full w-full object-contain object-bottom drop-shadow-[0_24px_28px_rgba(0,0,0,0.45)]"
                  />
                </motion.div>

                <p className="relative z-10 pb-3 text-center font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                  Aliakbar · {profile.program} 2023
                </p>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-candy-cyan uppercase">
                    MAARB / 2023
                  </p>
                  <h2 className="mt-1 font-display text-2xl leading-tight font-extrabold text-ink">
                    {profile.name}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {profile.program} · {campus.name}
                  </p>
                </div>
                <span className="sticker mt-1 rotate-[4deg] bg-candy-lime">
                  Open
                </span>
              </div>

              <p className="mt-3 border-t-2 border-dashed border-line pt-3 text-xs leading-relaxed text-muted">
                Terbuka untuk magang &amp; kolaborasi. Kalau kamu baru mulai,
                kita belajar bareng.
              </p>

              <div className="mt-3 flex gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost flex-1 px-3 py-2 text-xs"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
                {profile.tiktokUrl && (
                  <a
                    href={profile.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost flex-1 px-3 py-2 text-xs"
                  >
                    TikTok
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-5 text-center font-mono text-[10px] text-muted">
              Foto &amp; isi situs ini dirawat sendiri.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
              Mau ke mana dulu?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Semua isi portofolio dipecah jadi empat halaman. Tidak perlu
              menggulir satu halaman yang panjang.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {doors.map((door, index) => {
            const featured = index === 0 || index === 3;
            return (
              <motion.button
                key={door.route}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => onNavigate(door.route)}
                style={{ "--accent": door.accent } as CSSProperties}
                className={`play-card group flex cursor-pointer flex-col text-left ${
                  featured ? "p-6 sm:p-7 lg:col-span-8" : "p-5 lg:col-span-4"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-muted">
                    {door.number}
                  </span>
                  <span
                    className={`flex items-center justify-center rounded-xl border-2 border-[#080A12] ${
                      featured ? "h-12 w-12" : "h-11 w-11"
                    }`}
                    style={{ backgroundColor: door.accent }}
                  >
                    <door.icon
                      className={featured ? "h-6 w-6 text-[#080A12]" : "h-5 w-5 text-[#080A12]"}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <h3
                  className={`mt-7 font-display font-extrabold text-ink ${
                    featured ? "text-3xl sm:text-4xl" : "text-2xl"
                  }`}
                >
                  {door.title}
                </h3>
                <p
                  className={`mt-2 flex-1 text-sm leading-relaxed text-muted ${
                    featured ? "max-w-xl sm:text-base" : ""
                  }`}
                >
                  {door.description}
                </p>
                <span
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold"
                  style={{ color: door.accent }}
                >
                  Masuk
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>

      <AboutBento profile={profile} semesters={semesters} />
    </>
  );
}
