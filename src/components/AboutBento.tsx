import { motion } from "motion/react";
import {
  Atom,
  Bot,
  Brain,
  Code2,
  Database,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Profile, Semester } from "../types";
import { assetUrl } from "../utils/assets";
import TikTokIcon from "./TikTokIcon";

interface AboutBentoProps {
  profile: Profile;
  semesters: Semester[];
}

function getSkillIcon(skill: string) {
  const name = skill.toLowerCase();
  if (name.includes("react") || name.includes("vite")) {
    return <Atom className="h-3.5 w-3.5 text-candy-cyan" aria-hidden="true" />;
  }
  if (name.includes("node") || name.includes("express")) {
    return <Server className="h-3.5 w-3.5 text-candy-cyan" aria-hidden="true" />;
  }
  if (name.includes("laravel")) {
    return <Globe className="h-3.5 w-3.5 text-candy-indigo" aria-hidden="true" />;
  }
  if (name.includes("python")) {
    return <Terminal className="h-3.5 w-3.5 text-candy-lime" aria-hidden="true" />;
  }
  if (name.includes("machine") || name.includes("learning")) {
    return <Brain className="h-3.5 w-3.5 text-candy-pink" aria-hidden="true" />;
  }
  if (name.includes("database") || name.includes("mysql") || name.includes("postgres")) {
    return <Database className="h-3.5 w-3.5 text-candy-cyan" aria-hidden="true" />;
  }
  if (name.includes("c++") || name.includes("java") || name.includes("oop")) {
    return <Code2 className="h-3.5 w-3.5 text-candy-orange" aria-hidden="true" />;
  }
  if (name.includes("automasi") || name.includes("scraping")) {
    return <Bot className="h-3.5 w-3.5 text-candy-lime" aria-hidden="true" />;
  }
  return <Sparkles className="h-3.5 w-3.5 text-muted" aria-hidden="true" />;
}

export default function AboutBento({ profile, semesters }: AboutBentoProps) {
  const totalCourses = semesters.reduce(
    (sum, sem) => sum + (sem.courses?.length ?? sem.materials.length),
    0
  );
  const liveWebCount = semesters.reduce(
    (sum, sem) => sum + sem.projects.filter((p) => Boolean(p.projectUrl)).length,
    0
  );
  return (
    <section
      id="about"
      className="mx-auto max-w-[1240px] scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mb-8 max-w-2xl">
        <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
          Tentang Aliakbar.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Mahasiswa Informatika ({profile.period}) yang belajar membangun sistem web, automasi Python, dan antarmuka interaktif secara terstruktur.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Bio Card */}
        <motion.article
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25 }}
          className="play-card flex flex-col justify-between p-6 md:col-span-7 md:p-8"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-candy-cyan">
                Muhammad Ali Akbar Rouf Bachas
              </span>
              <span className="rounded-full border-2 border-line bg-[#080A12] px-3 py-1 font-mono text-[11px] text-muted">
                {profile.program} · {profile.period}
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl font-extrabold text-ink sm:text-2xl">
              {profile.tagline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {profile.bio}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-dashed border-line pt-5">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="btn-pop px-4 py-2 text-xs"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.email}
              </a>
            )}
          </div>
        </motion.article>

        {/* Visual Cell */}
        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25, delay: 0.04 }}
          className="play-card flex flex-col overflow-hidden md:col-span-5"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-line bg-[#080A12]">
            <img
              src={assetUrl("/sem5_money_management.png")}
              alt="Cuplikan aplikasi web Money Management Expense Tracker"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
          </div>
          <div className="flex items-center justify-between gap-3 p-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-line bg-ink p-0.5">
                <img
                  src={assetUrl("/logo.png")}
                  alt="Logo MAARB"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">
                  Proyek Web Full-Stack
                </p>
                <p className="font-mono text-xs text-muted">
                  Money Management · Vercel
                </p>
              </div>
            </div>
            <span className="rounded-full border-2 border-line bg-[#080A12] px-2.5 py-1 font-mono text-[11px] text-candy-cyan">
              2023–2027
            </span>
          </div>
        </motion.div>

        {/* Skill Chips Card */}
        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25, delay: 0.06 }}
          className="play-card p-6 md:col-span-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-extrabold text-ink">
              Teknologi &amp; Keahlian
            </h3>
            <span className="font-mono text-xs text-muted">
              {profile.skills?.length ?? 0} stack
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.skills?.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-[#080A12] px-3.5 py-1.5 font-mono text-xs text-ink transition-colors hover:border-candy-cyan/60"
              >
                {getSkillIcon(skill)}
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* 3 Numeric Stat Cells */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-6">
          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25, delay: 0.08 }}
            className="play-card flex flex-col justify-between p-5"
          >
            <span className="font-mono text-xs text-muted">IPK / Nilai</span>
            <div className="mt-3">
              <div className="font-display text-3xl font-extrabold text-candy-lime">
                4.00
              </div>
              <p className="mt-1 text-xs text-muted">
                Predikat A konsisten
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25, delay: 0.11 }}
            className="play-card flex flex-col justify-between p-5"
          >
            <span className="font-mono text-xs text-muted">Silabus Aktif</span>
            <div className="mt-3">
              <div className="font-display text-3xl font-extrabold text-ink">
                {totalCourses}
              </div>
              <p className="mt-1 text-xs text-muted">
                Mata kuliah + kuis
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25, delay: 0.14 }}
            className="play-card flex flex-col justify-between p-5"
          >
            <span className="font-mono text-xs text-muted">Deploy Online</span>
            <div className="mt-3">
              <div className="font-display text-3xl font-extrabold text-candy-cyan">
                {liveWebCount}
              </div>
              <p className="mt-1 text-xs text-muted">
                Website live aktif
              </p>
            </div>
          </motion.div>
        </div>

        {/* Social Links Bar */}
        <div className="play-card flex flex-wrap items-center justify-between gap-4 px-6 py-4 md:col-span-12">
          <span className="font-mono text-xs text-muted">
            Kanal resmi &amp; jejaring profesional
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-3.5 py-1.5 text-xs"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
            {profile.linkedInUrl && (
              <a
                href={profile.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-3.5 py-1.5 text-xs"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                LinkedIn
              </a>
            )}
            {profile.instagramUrl && (
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-3.5 py-1.5 text-xs"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                Instagram
              </a>
            )}
            {profile.tiktokUrl && (
              <a
                href={profile.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-3.5 py-1.5 text-xs"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
                TikTok
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
