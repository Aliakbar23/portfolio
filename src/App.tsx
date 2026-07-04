import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Github,
  ExternalLink,
  Calendar,
  GraduationCap,
  Code2,
  Database,
  Cpu,
  Layers,
  ListFilter,
  RotateCcw,
  Search,
  Menu,
  X,
  ArrowUpRight,
  Mail,
  Linkedin,
  Instagram,
  Briefcase,
  ArrowUp,
  Terminal,
  Sparkles,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import SemesterCard, { getSemesterColors } from "./components/SemesterCard";
import SemesterDetail from "./components/SemesterDetail";
import portfolioData from "./portfolio.json";
import { Semester } from "./types";

function getSkillIcon(skill: string) {
  const name = skill.toLowerCase();
  if (name.includes("react") || name.includes("vite")) {
    return <LucideIcons.Atom className="h-3.5 w-3.5 text-[#00E5FF] animate-spin-slow" />;
  }
  if (name.includes("node") || name.includes("express")) {
    return <LucideIcons.Server className="h-3.5 w-3.5 text-[#FF9E00]" />;
  }
  if (name.includes("laravel")) {
    return <LucideIcons.Globe className="h-3.5 w-3.5 text-[#FF4D6D]" />;
  }
  if (name.includes("python")) {
    return <LucideIcons.Terminal className="h-3.5 w-3.5 text-[#BF6BFF]" />;
  }
  if (name.includes("machine") || name.includes("learning")) {
    return <LucideIcons.Brain className="h-3.5 w-3.5 text-[#00FFA3]" />;
  }
  if (name.includes("database") || name.includes("mysql") || name.includes("postgres")) {
    return <LucideIcons.Database className="h-3.5 w-3.5 text-[#00E5FF]" />;
  }
  if (name.includes("c++") || name.includes("java") || name.includes("oop")) {
    return <LucideIcons.Code2 className="h-3.5 w-3.5 text-[#BF6BFF]" />;
  }
  if (name.includes("automasi") || name.includes("scraping") || name.includes("bot")) {
    return <LucideIcons.Bot className="h-3.5 w-3.5 text-[#00FFA3]" />;
  }
  return <LucideIcons.Sparkles className="h-3.5 w-3.5 text-[#8080AA]" />;
}

export default function App() {
  const { profile, semesters, stats, apps = [] } = portfolioData;

  // Selected active semester for detail view
  const [activeSemester, setActiveSemester] = useState<Semester | null>(null);

  // Active filter topic
  const [selectedFilter, setSelectedFilter] = useState<string>("Semua");

  // Dynamic Search Query
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Mobile menu open state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Shows collapsible About Section
  const [showAboutSection, setShowAboutSection] = useState(false);

  // Scroll to Top visibility
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Download menu dropdown open state (for desktop)
  const [downloadDropdownOpen, setDownloadDropdownOpen] = useState(false);

  // Mobile download submenu open state
  const [mobileDownloadOpen, setMobileDownloadOpen] = useState(false);

  // Filter topics mapping
  const filtersList = [
    {
      label: "Semua",
      icon: <Layers className="h-3.5 w-3.5" />,
      desc: "Semua materi",
    },
    {
      label: "Web Dev",
      icon: <Code2 className="h-3.5 w-3.5" />,
      desc: "HTML, CSS, JS, API, Full Stack",
    },
    {
      label: "AI & Python",
      icon: <Cpu className="h-3.5 w-3.5" />,
      desc: "Automation, Machine Learning, Python",
    },
    {
      label: "Database",
      icon: <Database className="h-3.5 w-3.5" />,
      desc: "SQL, RDBMS, PostgreSQL",
    },
    {
      label: "Algoritma & OOP",
      icon: <GraduationCap className="h-3.5 w-3.5" />,
      desc: "OOP, Logic, C++, Java",
    },
  ];

  // Helper matching filter validation
  const matchesFilter = (sem: Semester, filter: string) => {
    if (filter === "Semua") return true;
    const lowercaseTags = sem.tags.map((t) => t.toLowerCase());

    if (filter === "Web Dev") {
      return lowercaseTags.some(
        (t) =>
          t.includes("web") ||
          t.includes("stack") ||
          t.includes("api") ||
          t.includes("laravel")
      );
    }
    if (filter === "AI & Python") {
      return lowercaseTags.some(
        (t) =>
          t.includes("ai") ||
          t.includes("machine") ||
          t.includes("python") ||
          t.includes("automation") ||
          t.includes("coder") ||
          t.includes("vibe")
      );
    }
    if (filter === "Database") {
      return lowercaseTags.some(
        (t) =>
          t.includes("database") || t.includes("sql") || t.includes("stack")
      );
    }
    if (filter === "Algoritma & OOP") {
      return lowercaseTags.some(
        (t) =>
          t.includes("algoritma") ||
          t.includes("struktur") ||
          t.includes("oop") ||
          t.includes("logika") ||
          t.includes("pointer")
      );
    }
    return false;
  };

  // Filtered & Searched semester list
  const filteredSemesters = semesters.filter((sem) => {
    // 1. Tag/Filter check
    const filterValid = matchesFilter(sem, selectedFilter);
    if (!filterValid) return false;

    // 2. Search search validation
    if (!searchQuery.trim()) return true;
    const s = searchQuery.toLowerCase();

    const titleMatch = sem.title.toLowerCase().includes(s);
    const shortDescMatch = sem.shortDesc.toLowerCase().includes(s);
    const longDescMatch = sem.fullDescription.some((p) =>
      p.toLowerCase().includes(s)
    );
    const hasTagMatch = sem.tags.some((t) => t.toLowerCase().includes(s));
    const hasProjectMatch = sem.projects.some(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        (p.description && p.description.toLowerCase().includes(s))
    );
    const hasMateriMatch = sem.materials.some(
      (m) =>
        m.name.toLowerCase().includes(s) ||
        m.description.toLowerCase().includes(s)
    );

    return (
      titleMatch ||
      shortDescMatch ||
      longDescMatch ||
      hasTagMatch ||
      hasProjectMatch ||
      hasMateriMatch
    );
  });

  // Scroll to top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  // Smooth scroll handler
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div
      className="relative min-h-screen bg-[#080810] text-[#F0F0FF]"
    >

      {/* ── HIGH-END STYLISH NAVBAR ── */}
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-[#080810]/75 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-12">
          {/* Logo Brand Brand */}
          <div
            className="flex cursor-pointer items-center gap-2.5"
            onClick={() => scrollToId("root")}
            role="button"
          >
            <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded bg-white p-0.5 shadow-[0_0_10px_rgba(255,255,255,0.12)] transition-transform hover:scale-105 duration-300">
              <img
                src="/logo.png"
                alt="MAARB Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <span className="font-sans text-sm font-bold tracking-widest text-white uppercase">
                {profile.name}.
              </span>
              <span className="ml-1.5 hidden font-mono text-[9px] font-bold tracking-wider text-[#8080AA] uppercase md:inline-block">
                My Journey
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 font-mono text-xs tracking-wider text-[#8080AA] uppercase lg:flex">
            <button
              onClick={() => scrollToId("timeline-anchor")}
              className="cursor-pointer py-1.5 transition-colors hover:text-white"
            >
              Timeline
            </button>
            <button
              onClick={() => {
                setShowAboutSection(!showAboutSection);
                scrollToId("about-anchor");
              }}
              className="flex cursor-pointer items-center gap-1 py-1.5 transition-colors hover:text-white"
            >
              About Me{" "}
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] font-bold text-[#00FFA3]">
                Bio
              </span>
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex cursor-pointer items-center gap-1 py-1.5 transition-colors hover:text-white"
            >
              GitHub <ExternalLink className="h-3 w-3" />
            </a>
            <div
              className="relative"
              onMouseEnter={() => setDownloadDropdownOpen(true)}
              onMouseLeave={() => setDownloadDropdownOpen(false)}
            >
              <button
                className="flex cursor-pointer items-center gap-1 py-1.5 text-[#00E5FF] transition-colors hover:text-white font-semibold uppercase"
              >
                Unduh APK <LucideIcons.ChevronDown className="h-3.5 w-3.5 transition-transform duration-200" style={{ transform: downloadDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
              </button>

              <AnimatePresence>
                {downloadDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-80 rounded-xl border border-white/10 bg-[#080810]/95 p-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md z-50 flex flex-col gap-2"
                  >
                    <div className="border-b border-white/5 pb-2 mb-1">
                      <span className="font-sans text-[10px] font-bold tracking-wider text-[#8080AA] uppercase">
                        Daftar Aplikasi Android
                      </span>
                    </div>
                    {apps.map((app) => (
                      app.status === "active" ? (
                        <a
                          key={app.id}
                          href={app.fileUrl}
                          download={app.fileName}
                          className="flex flex-col gap-1 rounded-lg border border-white/5 bg-white/5 p-2.5 transition-all hover:border-[#00E5FF]/30 hover:bg-[#00E5FF]/5 text-left"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-sans text-xs font-bold text-white hover:text-[#00E5FF] transition-colors">
                              {app.name}
                            </span>
                            <span className="rounded bg-[#00FFA3]/10 px-1.5 py-0.5 text-[9px] font-bold text-[#00FFA3]">
                              {app.version}
                            </span>
                          </div>
                          <span className="font-sans text-[10px] leading-relaxed text-[#8080AA]">
                            {app.description}
                          </span>
                          <span className="flex items-center gap-1 font-mono text-[9px] text-[#00E5FF] mt-1">
                            <LucideIcons.Download className="h-3 w-3" /> Unduh Berkas APK
                          </span>
                        </a>
                      ) : (
                        <div
                          key={app.id}
                          className="flex flex-col gap-1 rounded-lg border border-white/5 bg-white/0 p-2.5 opacity-60 cursor-not-allowed"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-sans text-xs font-bold text-[#8080AA]">
                              {app.name}
                            </span>
                            <span className="rounded bg-white/5 px-1.5 py-0.5 text-[9px] font-bold text-[#8080AA]">
                              Segera Hadir
                            </span>
                          </div>
                          <span className="font-sans text-[10px] leading-relaxed text-[#40405A]">
                            {app.description}
                          </span>
                        </div>
                      )
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="cursor-pointer rounded border border-white/10 bg-white/5 px-3.5 py-2 text-white transition-all hover:border-white/20 hover:bg-white/10"
              >
                Kontak Saya
              </a>
            )}
          </div>

          {/* Mobile hamburger menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="cursor-pointer p-2 text-[#8080AA] hover:text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile menu expanded */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute inset-x-0 top-16 flex flex-col gap-4 border-b border-white/10 bg-[#0D0D1A] p-6 font-mono text-xs tracking-wider text-[#8080AA] uppercase lg:hidden"
            >
              <button
                onClick={() => scrollToId("timeline-anchor")}
                className="cursor-pointer py-2 text-left font-bold hover:text-white"
              >
                Timeline Semester
              </button>
              <button
                onClick={() => {
                  setShowAboutSection(true);
                  scrollToId("about-anchor");
                }}
                className="cursor-pointer py-2 text-left font-bold hover:text-white"
              >
                Tentang Saya (Bio & Skills)
              </button>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex cursor-pointer items-center gap-2 py-2 font-bold hover:text-white"
              >
                GitHub Repository <ExternalLink className="h-4 w-4" />
              </a>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => setMobileDownloadOpen(!mobileDownloadOpen)}
                  className="flex w-full cursor-pointer items-center justify-between py-2 font-bold text-[#00E5FF] hover:text-white"
                >
                  <span>Unduh APK (Android)</span>
                  <LucideIcons.ChevronDown className="h-4 w-4 transition-transform duration-200" style={{ transform: mobileDownloadOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                </button>
                
                <AnimatePresence>
                  {mobileDownloadOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col gap-2 pl-4 border-l border-white/5 mt-1 overflow-hidden"
                    >
                      {apps.map((app) => (
                        app.status === "active" ? (
                          <a
                            key={app.id}
                            href={app.fileUrl}
                            download={app.fileName}
                            className="flex flex-col gap-1 rounded border border-white/5 bg-white/5 p-2 text-left"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-sans text-xs font-bold text-white">
                                {app.name}
                              </span>
                              <span className="rounded bg-[#00FFA3]/10 px-1 py-0.5 text-[8px] font-bold text-[#00FFA3]">
                                {app.version}
                              </span>
                            </div>
                            <span className="font-sans text-[9px] text-[#8080AA]">
                              {app.description}
                            </span>
                            <span className="flex items-center gap-1 font-mono text-[9px] text-[#00E5FF] mt-1">
                              <LucideIcons.Download className="h-3 w-3" /> Klik untuk mengunduh
                            </span>
                          </a>
                        ) : (
                          <div
                            key={app.id}
                            className="flex flex-col gap-1 rounded border border-white/5 p-2 opacity-50 text-left"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-sans text-xs font-bold text-[#8080AA]">
                                {app.name}
                              </span>
                              <span className="rounded bg-white/5 px-1 py-0.5 text-[8px] font-bold text-[#8080AA]">
                                Segera Hadir
                              </span>
                            </div>
                            <span className="font-sans text-[9px] text-[#40405A]">
                              {app.description}
                            </span>
                          </div>
                        )
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-2 cursor-pointer rounded bg-white py-3 text-center font-sans font-bold text-[#080810]"
                >
                  Kirim Email Ke Aliakbar
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Spacer to cater for fixed navbar */}
      <div className="h-16 md:h-20" />

      {/* ── HERO LANDING STAGE ── */}
      <section className="hero relative flex min-h-[90dvh] flex-col justify-between overflow-hidden px-6 py-12 md:px-12 lg:min-h-[92vh]">
        {/* Decorative background glow elements */}
        <div className="pointer-events-none absolute top-[-100px] left-[-150px] h-[600px] w-[600px] rounded-full bg-[#BF6BFF] opacity-[0.09] blur-[160px] filter" />
        <div className="pointer-events-none absolute right-[-100px] bottom-[-100px] h-[550px] w-[500px] rounded-full bg-[#00E5FF] opacity-[0.09] blur-[140px] filter" />

        {/* Grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:80px_80px]"
          style={{
            maskImage:
              "radial-gradient(ellipse at 50% 50%, black 20%, transparent 80%)",
          }}
        />

        <div className="z-10 mx-auto flex max-w-5xl flex-1 flex-col justify-center pt-8 sm:pt-16">
          {/* Eyebrow Label with subtle glowing dot */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.25em] text-[#8080AA] uppercase"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
            Learning Journey Portfolio • {profile.program}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mb-8 text-center font-sans text-5xl leading-[0.9] font-extrabold tracking-tighter sm:text-7xl md:text-8xl lg:text-[105px]"
          >
            <span className="block font-light tracking-tight text-[#8080AA]">
              BUILT FROM NOTHING
            </span>
            <span className="block bg-gradient-to-r from-[#00E5FF] via-[#BF6BFF] to-[#FF4D6D] bg-clip-text text-transparent drop-shadow-[0_2px_30px_rgba(0,229,255,0.15)] filter select-none">
              This Is My Journey
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mb-10 max-w-2xl text-center text-base leading-relaxed font-light text-[#8080AA] sm:text-lg lg:text-[20px]"
          >
            {profile.tagline || profile.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => scrollToId("timeline-anchor")}
              className="cursor-pointer rounded bg-white px-7 py-3.5 font-sans text-xs font-bold tracking-wider text-[#080810] uppercase transition-all duration-300 hover:bg-[#00E5FF] hover:shadow-[0_0_20px_rgba(0,229,255,0.35)]"
            >
              Telusuri Timeline Kuliah
            </button>
            <button
              onClick={() => {
                setShowAboutSection(!showAboutSection);
                scrollToId("about-anchor");
              }}
              className="cursor-pointer rounded border border-white/10 bg-[#12121F] px-7 py-3.5 font-sans text-xs font-bold tracking-wider text-white uppercase transition-all hover:bg-white/5"
            >
              {showAboutSection ? "Sembunyikan Bio ↑" : "Baca Selengkapnya ↓"}
            </button>
          </motion.div>
        </div>

        <div className="z-10 mt-12 flex w-full flex-col items-center justify-center gap-6 border-t border-white/5 pt-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="flex flex-wrap items-center justify-center gap-8 text-center md:gap-16"
          >
            <div className="hstat flex flex-col items-center text-center">
              <div className="hstat-num font-sans text-3xl font-extrabold text-white md:text-4xl">
                {stats.semesters}
              </div>
              <div className="hstat-lbl font-mono text-[9px] tracking-widest text-[#40405A] uppercase">
                Semester Terdaftar
              </div>
            </div>
            <div className="hstat flex flex-col items-center text-center">
              <div className="hstat-num font-sans text-3xl font-extrabold text-white md:text-4xl">
                {stats.matkul}
              </div>
              <div className="hstat-lbl font-mono text-[9px] tracking-widest text-[#40405A] uppercase">
                Mata Kuliah
              </div>
            </div>
            <div className="hstat flex flex-col items-center text-center">
              <div className="hstat-num font-sans text-3xl font-extrabold text-white md:text-4xl">
                {stats.projects}
              </div>
              <div className="hstat-lbl font-mono text-[9px] tracking-widest text-[#40405A] uppercase">
                Total Projek Akhir
              </div>
            </div>
            <div className="hstat flex flex-col items-center text-center">
              <div className="hstat-num font-sans text-3xl font-extrabold text-[#00FFA3] md:text-4xl">
                {stats.lessons}
              </div>
              <div className="hstat-lbl font-mono text-[9px] tracking-widest text-[#40405A] uppercase">
                Pelajaran
              </div>
            </div>
          </motion.div>

          <div className="absolute right-8 bottom-8 hidden flex-col items-center gap-2 font-mono text-[10px] tracking-widest text-[#40405A] uppercase sm:flex">
            <div className="scroll-wheel flex h-8 w-5 justify-center rounded-xl border border-[#40405A] p-1">
              <div className="scroll-dot h-1.5 w-1 animate-bounce rounded-full bg-white/40" />
            </div>
            Scroll
          </div>
        </div>
      </section>

      {/* ── TENTANG SAYA / BIO COLLAPSIBLE SECTION ── */}
      <div id="about-anchor" className="scroll-mt-24" />
      <AnimatePresence>
        {showAboutSection && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden border-y border-white/5 bg-[#0D0D1A]/60 py-12 md:py-16"
          >
            <div className="mx-auto max-w-4xl px-6 md:px-12">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
                {/* Intro biography */}
                <div className="flex flex-col justify-center md:col-span-7">
                  <span className="mb-3 flex items-center gap-1.5 font-mono text-xs tracking-[0.2em] text-[#00E5FF] uppercase">
                    <Sparkles className="h-3.5 w-3.5" /> Jurnal Intro & Profil
                    Singkat
                  </span>
                  <h3 className="mb-4 font-sans text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                    Halo, Saya {profile.name}
                  </h3>
                  <p className="mb-6 text-justify text-sm leading-relaxed font-light text-[#8080AA]">
                    {profile.bio}
                  </p>

                  {/* Digital credentials */}
                  <div className="mt-2 flex flex-wrap items-center gap-4">
                    {profile.email && (
                      <a
                        href={`mailto:${profile.email}`}
                        className="flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[#F0F0FF] hover:text-[#00E5FF]"
                      >
                        <Mail className="h-3.5 w-3.5" /> {profile.email}
                      </a>
                    )}
                    {profile.github && (
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[#F0F0FF] hover:text-[#00E5FF]"
                      >
                        <Github className="h-3.5 w-3.5" /> Github Profile
                      </a>
                    )}
                  </div>
                </div>

                {/* Technologies / dynamic skills loaded from JSON */}
                <div className="rounded-lg border border-white/5 bg-[#12121F] p-6 md:col-span-5">
                  <h4 className="mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-white uppercase">
                    <Terminal className="h-4 w-4 text-[#00FFA3]" /> Indeks
                    Keahlian Saya
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills?.map((skill) => (
                      <span
                        key={skill}
                        className="flex items-center gap-2 cursor-default rounded border border-white/5 bg-black/40 px-3 py-1.5 font-mono text-[11px] tracking-wide text-[#8080AA] transition-all duration-300 hover:scale-[1.04] hover:border-[#00E5FF]/40 hover:bg-black/60 hover:text-white hover:shadow-[0_0_10px_rgba(0,229,255,0.1)]"
                      >
                        {getSkillIcon(skill)}
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-white/5 pt-4 font-mono text-[10px] leading-normal leading-relaxed text-[#40405A]">
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── MARQUEE ENDLESS SCROLLER ── */}
      <div className="marquee-wrap overflow-hidden border-b border-white/5 bg-[#0D0D1A] py-4 select-none">
        <div className="marquee-track flex animate-[marquee_14s_linear_infinite] whitespace-nowrap hover:[animation-play-state:paused]">
          {Array.from({ length: 4 }).flatMap((_, i) =>
            semesters.map((sem) => {
              const IconComponent =
                (LucideIcons as any)[sem.iconName] || LucideIcons.Rocket;
              const { color } = getSemesterColors(sem.colorKey);
              return (
                <div
                  key={`${sem.id}-${i}-end`}
                  className="marquee-item inline-flex items-center gap-4 px-8 font-mono text-xs tracking-widest text-[#40405A] uppercase"
                >
                  <span className="text-white">Semester {sem.number}</span>
                  <span className="text-white/30">•</span>
                  <span>{sem.title}</span>
                  <span className="text-[#00E5FF]">
                    <IconComponent
                      className="inline-block h-4.5 w-4.5"
                      style={{ color }}
                    />
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ── TIMELINE AREA ── */}
      <section
        className="tl-section relative mx-auto max-w-6xl scroll-mt-12 px-6 py-24 md:px-12 md:py-32"
        id="timeline-anchor"
      >
        {/* Timeline header & Interactive search box */}
        <div className="tl-header mb-16 flex flex-col justify-between gap-8 md:mb-24 lg:flex-row lg:items-end">
          <div>
            <div className="tl-label mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#40405A] uppercase">
              <span className="h-[1px] w-6 bg-[#40405A]" />
              The Academic Storyline
            </div>
            <h2 className="tl-h2 mb-3 font-sans text-4xl leading-none font-black tracking-tight text-white md:text-6xl">
              Semester <br />
              <em
                className="border-white/20 bg-clip-text font-light text-transparent select-none"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.15)" }}
              >
                by Semester
              </em>
            </h2>
            <p className="font-mono text-xs tracking-wide text-[#8080AA] uppercase">
              Klik salah satu semester untuk membuka rincian materi kuliah,tugas & deskripsi lengkap.
            </p>
          </div>

          <div className="flex w-full flex-col gap-5 lg:max-w-lg">
            {/* Interactive Fuzzy Search Input */}
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-4 w-4 text-[#8080AA]" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari materi, tugas, tag (misal: OOP, Machine, React)..."
                className="w-full cursor-text rounded border border-white/5 bg-[#12121F] py-3 pr-4 pl-10 text-sm text-white placeholder-[#8080AA]/60 transition-all duration-200 outline-none hover:bg-[#1A1A2E]/80 focus:border-[#00E5FF]/45 focus:bg-[#1A1A2E]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3 text-[#8080AA] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* 🔍 TOPIC FILTERING BUTTONS */}
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#8080AA] uppercase">
                <ListFilter className="w-3" /> Cari Materi Berdasarkan Kategori
              </span>
              <div className="flex flex-wrap gap-1.5">
                {filtersList.map((f) => {
                  const isActive = selectedFilter === f.label;
                  return (
                    <button
                      key={f.label}
                      onClick={() => {
                        setSelectedFilter(f.label);
                      }}
                      title={f.desc}
                      className={`flex cursor-pointer items-center gap-1 rounded-[2px] px-3 py-1.5 font-mono text-[10px] transition-all ${isActive
                        ? "border border-[#00E5FF] bg-[#00E5FF] font-bold text-[#080810] shadow-md shadow-[#00E5FF]/20"
                        : "border border-white/5 bg-[#12121F] text-[#8080AA] hover:border-white/10 hover:text-white"
                        }`}
                    >
                      {f.icon}
                      <span>{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Spine line connecting timeline nodes */}
        <div className="tl-spine pointer-events-none absolute top-[400px] bottom-[160px] left-[48px] hidden w-[1px] bg-gradient-to-b from-[#00E5FF]/30 via-white/5 to-transparent md:left-[72px] md:block" />

        {/* Semesters list rendering */}
        {filteredSemesters.length > 0 ? (
          <div className="timeline-cards-container relative pl-0 md:pl-6">
            <AnimatePresence mode="popLayout">
              {filteredSemesters.map((sem, idx) => (
                <motion.div
                  key={sem.id}
                  layout="position"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <SemesterCard
                    semester={sem}
                    onClick={() => {
                      setActiveSemester(sem);
                    }}
                    index={idx}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-lg border border-white/5 bg-[#0D0D1A] p-12 text-center">
            <p className="mb-4 text-sm font-light text-[#8080AA]">
              Tidak bermakna hasil pencarian terkait &quot;
              {searchQuery || selectedFilter}&quot;.
            </p>
            <button
              onClick={() => {
                setSelectedFilter("Semua");
                setSearchQuery("");
              }}
              className="inline-flex animate-pulse cursor-pointer items-center gap-1.5 rounded border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs tracking-wider text-white uppercase transition-all hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Pencarian &amp; Filter
            </button>
          </div>
        )}
      </section>

      {/* ── FOOTER CORE ── */}
      <footer className="footer relative overflow-hidden border-t border-white/5 bg-[#0D0D1A] px-6 py-20 text-center select-none md:px-12">
        {/* Neon horizontal separator top design */}
        <div className="pointer-events-none absolute top-0 left-1/2 h-[1px] w-4/5 max-w-3xl -translate-x-1/2 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent" />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
          <div className="footer-num pointer-events-none mb-0 flex h-[100px] items-center justify-center font-sans text-8xl leading-[0.8] font-black tracking-tighter text-white/5 select-none md:text-[130px]">
            {semesters[semesters.length - 1]?.number || "06"}
          </div>

          <h2 className="footer-title mb-4 font-sans text-3xl font-extrabold tracking-tight text-white md:text-5xl">
            The learning <br className="md:hidden" />
            <span className="bg-gradient-to-r from-[#00E5FF] to-[#00FFA3] bg-clip-text text-transparent">
              journey continues.
            </span>
          </h2>

          <p className="footer-sub mb-8 font-mono text-xs tracking-widest text-[#40405A] uppercase md:text-sm">
            // Dan ini barulah permulaan dari core petualangan saya
          </p>

          {/* Social media icons row */}
          <div className="footer-socials mb-10 flex items-center justify-center gap-5">
            {profile.linkedInUrl && (
              <a
                href={profile.linkedInUrl}
                target="_blank"
                rel="noreferrer"
                title="LinkedIn Profile"
                className="group/social flex h-11 w-11 items-center justify-center rounded-full border border-white/5 bg-[#12121F] text-[#8080AA] transition-all duration-300 hover:-translate-y-1 hover:border-[#0077B5]/40 hover:bg-[#0077B5]/10 hover:text-[#0077B5] hover:shadow-[0_0_15px_rgba(0,119,181,0.25)]"
              >
                <Linkedin className="h-5 w-5 transition-transform group-hover/social:scale-110" />
              </a>
            )}
            {profile.instagramUrl && (
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noreferrer"
                title="Instagram Profile"
                className="group/social flex h-11 w-11 items-center justify-center rounded-full border border-white/5 bg-[#12121F] text-[#8080AA] transition-all duration-300 hover:-translate-y-1 hover:border-[#E1306C]/40 hover:bg-[#E1306C]/10 hover:text-[#E1306C] hover:shadow-[0_0_15px_rgba(225,48,108,0.25)]"
              >
                <Instagram className="h-5 w-5 transition-transform group-hover/social:scale-110" />
              </a>
            )}
            {profile.tiktokUrl && (
              <a
                href={profile.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                title="TikTok Profile"
                className="group/social flex h-11 w-11 items-center justify-center rounded-full border border-white/5 bg-[#12121F] text-[#8080AA] transition-all duration-300 hover:-translate-y-1 hover:border-[#FE2C55]/40 hover:bg-[#FE2C55]/10 hover:text-[#FE2C55] hover:shadow-[0_0_15px_rgba(254,44,85,0.25)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4.5 w-4.5 transition-transform group-hover/social:scale-110"
                >
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.63 4.19 1.13 1.25 2.72 2 4.4 2.18v3.8c-1.89-.01-3.73-.78-5.06-2.12-.13-.13-.26-.28-.38-.42v6.62c0 2.21-.9 4.31-2.51 5.86-1.8 1.72-4.32 2.58-6.85 2.33-2.99-.29-5.61-2.43-6.39-5.32-.9-3.32.74-6.88 3.86-8.24 1.12-.49 2.34-.69 3.55-.6v3.74c-.95-.15-1.92.08-2.73.62-.97.66-1.54 1.77-1.52 2.95.03 1.54 1.05 2.92 2.53 3.32 1.24.33 2.59-.09 3.39-1.07.61-.75.92-1.72.9-2.7V0h3.11z" />
                </svg>
              </a>
            )}
          </div>

          <div className="footer-btns flex flex-wrap justify-center gap-3.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn-main cursor-pointer rounded bg-white px-6 py-3 font-sans text-xs font-bold tracking-wider text-[#080810] uppercase transition-all hover:bg-[#00FFA3] hover:shadow-[0_0_15px_rgba(0,255,163,0.3)]"
            >
              Kunjungi GitHub →
            </a>
            <button
              onClick={() => scrollToId("root")}
              className="cursor-pointer rounded border border-white/10 bg-transparent px-6 py-3 font-sans text-xs font-bold tracking-wider text-[#8080AA] uppercase transition-all hover:border-white/20 hover:bg-white/5 hover:text-white"
            >
              Kembali Ke Atas ↑
            </button>
          </div>
        </div>
      </footer>

      {/* ── SEMESTER DETAIL SLIDEOVER PANEL / MODAL WRAPPER ── */}
      <AnimatePresence>
        {activeSemester && (
          <SemesterDetail
            semester={activeSemester}
            semesters={semesters}
            onNavigate={setActiveSemester}
            onClose={() => {
              setActiveSemester(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* ── FLOATING BACK TO TOP FLOATER BUTTON ── */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => scrollToId("root")}
            className="fixed right-6 bottom-6 z-30 cursor-pointer rounded-full border border-white/10 bg-[#12121F] p-3 text-white shadow-lg transition-all hover:border-[#00E5FF]/40 hover:bg-[#1A1A2E] hover:text-[#00E5FF]"
            title="Kembali ke atas"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
