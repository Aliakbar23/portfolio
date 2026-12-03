import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileDown,
  FileImage,
  FileText,
  FileVideo,
  Globe,
  GraduationCap,
  HelpCircle,
  Info,
  Layers,
  Layout,
  MonitorPlay,
  PenTool,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Terminal,
  Trophy,
  Video,
  X,
  ZoomIn,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Course, Project, SemImage, Semester } from "../types";
import { courseSyllabus } from "../courseSyllabus";
import { assetUrl } from "../utils/assets";

export type DetailTab = "journal" | "courses" | "projects";

interface SemesterDetailProps {
  semester: Semester;
  semesters: Semester[];
  initialTab?: DetailTab;
  initialCourseName?: string | null;
  initialProjectName?: string | null;
  onNavigate: (sem: Semester) => void;
  onClose: () => void;
}

const GRADE_POINTS: Record<string, number> = {
  A: 4.0,
  B: 3.0,
  C: 2.0,
  D: 1.0,
};

const MILESTONES: Record<string, { code: string; text: string }> = {
  "01": {
    code: "LOGIC_START",
    text: "Membangun pondasi logika informatika dari CLI hingga dasar pemrograman bahasa C.",
  },
  "02": {
    code: "OOP_BOOST",
    text: "Menguasai struktur data lanjutan dan arsitektur modular berorientasi objek (OOP) Java.",
  },
  "03": {
    code: "DB_MASTERY",
    text: "Merancang database relasional formal (ERD, 1NF–3NF) dan aplikasi web interaktif.",
  },
  "04": {
    code: "SYS_ARCH",
    text: "Menerapkan framework web modern, REST API, CAD 3D, dan kolaborasi Git.",
  },
  "05": {
    code: "AI_EXPLORE",
    text: "Membangun model Machine Learning, pengolahan citra, dan skrip automasi Python.",
  },
  "06": {
    code: "REAL_SHIP",
    text: "Merilis produk web full-stack modern secara mandiri dengan React, TypeScript, dan Vercel.",
  },
};

function getDynamicIcon(iconName: string, fallback = LucideIcons.BookOpen) {
  const iconsMap = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  return iconsMap[iconName] || fallback;
}

export default function SemesterDetail({
  semester,
  semesters,
  initialTab = "journal",
  initialCourseName = null,
  initialProjectName = null,
  onNavigate,
  onClose,
}: SemesterDetailProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>(initialTab);
  const [zoomedImage, setZoomedImage] = useState<SemImage | null>(null);

  // Course learning portal state
  const courses = semester.courses || [];
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(() => {
    if (!initialCourseName) return null;
    return courses.find((c) => c.name === initialCourseName) || null;
  });
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [shakingOptionIdx, setShakingOptionIdx] = useState<number | null>(null);
  const [expandedTopicIdx, setExpandedTopicIdx] = useState<number | null>(0);
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);

  // IPS simulator state
  const [showIpsSimulator, setShowIpsSimulator] = useState(false);
  const [simulatedGrades, setSimulatedGrades] = useState<Record<string, string>>({});

  // Media center state
  const currentProjects = semester.projects || [];
  const [selectedProject, setSelectedProject] = useState<Project | null>(() => {
    if (!initialProjectName) return currentProjects[0] || null;
    return currentProjects.find((p) => p.name === initialProjectName) || currentProjects[0] || null;
  });
  const [posterTab, setPosterTab] = useState<"final" | "workspace">("final");
  const [posterSide, setPosterSide] = useState<"front" | "back">("front");
  const [copiedPath, setCopiedPath] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
    };
  }, []);

  // Sync when navigating between semesters
  useEffect(() => {
    setSimulatedGrades({});
    setShowIpsSimulator(false);
    setSelectedAnswer(null);
    setQuizSubmitted(false);
    setShakingOptionIdx(null);
    setCurrentQuizIdx(0);
    setExpandedTopicIdx(0);
    setPosterTab("final");
    setPosterSide("front");
  }, [semester.id]);

  // Body scroll lock & Escape handler
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomedImage) {
          setZoomedImage(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [zoomedImage, onClose]);

  const activeProject =
    selectedProject && currentProjects.some((p) => p.name === selectedProject.name)
      ? selectedProject
      : currentProjects[0] || null;

  const { totalSks, ips, simulatedIps } = useMemo(() => {
    const total = courses.reduce((sum, c) => sum + (c.sks || 0), 0);
    const points = courses.reduce((sum, c) => {
      const g = (c.grade || "A").trim().toUpperCase().charAt(0);
      return sum + (GRADE_POINTS[g] ?? 4.0) * (c.sks || 0);
    }, 0);
    const simPoints = courses.reduce((sum, c) => {
      const g = (simulatedGrades[c.name] || c.grade || "A").trim().toUpperCase().charAt(0);
      return sum + (GRADE_POINTS[g] ?? 4.0) * (c.sks || 0);
    }, 0);

    return {
      totalSks: total,
      ips: total > 0 ? (points / total).toFixed(2) : "4.00",
      simulatedIps: total > 0 ? (simPoints / total).toFixed(2) : "4.00",
    };
  }, [courses, simulatedGrades]);

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setSelectedAnswer(null);
    setQuizSubmitted(false);
    setShakingOptionIdx(null);
    setExpandedTopicIdx(0);
    setCurrentQuizIdx(0);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPath(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = null;
        setCopiedPath(false);
      }, 1800);
    } catch {
      setCopiedPath(false);
    }
  };

  const SemIcon = getDynamicIcon(semester.iconName, LucideIcons.Rocket);
  const milestone = MILESTONES[semester.number] || {
    code: "INFORMATIKA",
    text: semester.shortDesc,
  };

  const currentIdx = semesters.findIndex((s) => s.id === semester.id);
  const prevSemester = currentIdx > 0 ? semesters[currentIdx - 1] : null;
  const nextSemester =
    currentIdx >= 0 && currentIdx < semesters.length - 1
      ? semesters[currentIdx + 1]
      : null;

  return (
    <>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="semester-detail-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#080A12]/90 px-3 py-4 backdrop-blur-md sm:p-6 lg:p-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          className="relative my-2 w-full max-w-5xl overflow-hidden rounded-[22px] border-2 border-line bg-panel shadow-[8px_8px_0_#080A12]"
        >
          {/* Subtle top accent line */}
          <div className="h-[2px] w-full bg-candy-cyan" />

          <div className="p-4 sm:p-6 md:p-8">
            {/* Top Bar */}
            <div className="mb-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-[#080A12] px-4 py-2 font-mono text-xs text-muted transition-colors hover:border-candy-cyan/50 hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Kembali
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail semester"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-[#080A12] text-muted transition-colors hover:border-candy-cyan/50 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Semester Header */}
            <div className="mb-6 flex flex-col justify-between gap-5 border-b border-line pb-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-line bg-[#080A12] text-candy-cyan">
                  <SemIcon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-candy-cyan/40 bg-[#080A12] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-candy-cyan">
                      SEMESTER {semester.number}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {milestone.code}
                    </span>
                  </div>
                  <h2
                    id="semester-detail-title"
                    className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                  >
                    {semester.title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-3 font-mono">
                <div className="rounded-[14px] border border-line bg-[#080A12] px-4 py-2">
                  <div className="text-[10px] text-muted uppercase">Matkul</div>
                  <div className="text-base font-bold text-ink">
                    {courses.length || semester.materials.length}
                  </div>
                </div>
                <div className="rounded-[14px] border border-line bg-[#080A12] px-4 py-2">
                  <div className="text-[10px] text-muted uppercase">Proyek</div>
                  <div className="text-base font-bold text-candy-cyan">
                    {semester.projects.length}
                  </div>
                </div>
                <div className="rounded-[14px] border border-line bg-[#080A12] px-4 py-2">
                  <div className="text-[10px] text-muted uppercase">IPS</div>
                  <div className="text-base font-bold text-candy-indigo">{ips}</div>
                </div>
              </div>
            </div>

            {/* 3 Tabs Controller */}
            <div
              role="tablist"
              aria-label="Bagian detail semester"
              className="mb-6 flex flex-wrap gap-2 border-b border-line pb-4"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "journal"}
                onClick={() => {
                  setActiveTab("journal");
                  setSelectedCourse(null);
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-medium transition-colors ${
                  activeTab === "journal"
                    ? "bg-candy-cyan text-[#080A12]"
                    : "border border-line bg-[#080A12] text-muted hover:text-ink"
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Jurnal &amp; Materi
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "courses"}
                onClick={() => {
                  setActiveTab("courses");
                  setSelectedCourse(null);
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-medium transition-colors ${
                  activeTab === "courses"
                    ? "bg-candy-cyan text-[#080A12]"
                    : "border border-line bg-[#080A12] text-muted hover:text-ink"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Mata Kuliah ({courses.length})
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "projects"}
                onClick={() => {
                  setActiveTab("projects");
                  setSelectedCourse(null);
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-medium transition-colors ${
                  activeTab === "projects"
                    ? "bg-candy-cyan text-[#080A12]"
                    : "border border-line bg-[#080A12] text-muted hover:text-ink"
                }`}
              >
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Proyek &amp; Galeri ({semester.projects.length})
              </button>
            </div>

            {/* Tab Panels */}
            <AnimatePresence mode="wait">
              {activeTab === "journal" && (
                <motion.div
                  key="journal"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14 }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                >
                  {/* Left: Narrative + Diagnostics + IPS Calculator */}
                  <div className="flex flex-col gap-5 lg:col-span-7">
                    <div className="rounded-[18px] border border-line bg-[#080A12] p-5 sm:p-6">
                      <h3 className="mb-3 font-mono text-xs font-semibold tracking-wider text-candy-cyan uppercase">
                        Jurnal Perjalanan Belajar
                      </h3>
                      <div className="flex flex-col gap-3.5 text-sm leading-relaxed text-ink/90">
                        {semester.fullDescription.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                        {semester.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line bg-panel px-3 py-1 font-mono text-[11px] text-muted"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Diagnostics & Interactive IPS Calculator */}
                    <div className="rounded-[18px] border border-line bg-[#080A12] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-candy-cyan">
                          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                          Diagnostik &amp; Kalkulator IPS
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowIpsSimulator((prev) => !prev)}
                          className="cursor-pointer rounded-full border border-line bg-panel px-3 py-1 font-mono text-[11px] text-ink transition-colors hover:border-candy-cyan/50"
                        >
                          {showIpsSimulator ? "Tutup Simulasi" : "Simulasi Nilai IPS"}
                        </button>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-3">
                        <div className="rounded-[12px] border border-line bg-panel p-3">
                          <div className="font-mono text-[10px] text-muted uppercase">
                            IP Semester
                          </div>
                          <div className="mt-1 font-mono text-lg font-bold text-candy-cyan">
                            {showIpsSimulator ? simulatedIps : ips}
                            <span className="text-xs font-normal text-muted">
                              {" "}
                              / 4.00
                            </span>
                          </div>
                        </div>
                        <div className="rounded-[12px] border border-line bg-panel p-3">
                          <div className="font-mono text-[10px] text-muted uppercase">
                            Total SKS
                          </div>
                          <div className="mt-1 font-mono text-lg font-bold text-ink">
                            {totalSks || semester.materials.length * 3}
                            <span className="text-xs font-normal text-muted">
                              {" "}
                              SKS
                            </span>
                          </div>
                        </div>
                        <div className="rounded-[12px] border border-line bg-panel p-3">
                          <div className="font-mono text-[10px] text-muted uppercase">
                            Status
                          </div>
                          <div className="mt-1 font-mono text-xs font-bold text-candy-indigo">
                            {milestone.code}
                          </div>
                        </div>
                      </div>

                      {showIpsSimulator && courses.length > 0 && (
                        <div className="mt-4 rounded-[14px] border border-line bg-panel p-4">
                          <div className="mb-3 flex items-center justify-between">
                            <span className="font-mono text-[11px] text-muted">
                              Uji skenario nilai per mata kuliah:
                            </span>
                            <button
                              type="button"
                              onClick={() => setSimulatedGrades({})}
                              className="cursor-pointer font-mono text-[11px] text-candy-cyan hover:underline"
                            >
                              Reset
                            </button>
                          </div>
                          <div className="flex flex-col gap-2">
                            {courses.map((course) => {
                              const currentG = (
                                simulatedGrades[course.name] ||
                                course.grade ||
                                "A"
                              )
                                .trim()
                                .toUpperCase();
                              return (
                                <div
                                  key={course.name}
                                  className="flex items-center justify-between gap-3 rounded-[10px] border border-line bg-[#080A12] px-3 py-2 text-xs"
                                >
                                  <span className="truncate text-ink">
                                    {course.name}{" "}
                                    <span className="font-mono text-muted">
                                      ({course.sks} SKS)
                                    </span>
                                  </span>
                                  <div className="flex shrink-0 gap-1">
                                    {["A", "B", "C", "D"].map((g) => (
                                      <button
                                        key={g}
                                        type="button"
                                        onClick={() =>
                                          setSimulatedGrades((prev) => ({
                                            ...prev,
                                            [course.name]: g,
                                          }))
                                        }
                                        className={`h-6 w-6 cursor-pointer rounded-md font-mono text-[11px] font-semibold transition-colors ${
                                          currentG === g
                                            ? "bg-candy-cyan text-[#080A12]"
                                            : "border border-line text-muted hover:text-ink"
                                        }`}
                                      >
                                        {g}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <p className="mt-4 rounded-[12px] border border-line bg-panel p-3 text-xs leading-relaxed text-muted">
                        <strong className="text-ink">Capaian: </strong>
                        {milestone.text}
                      </p>
                    </div>
                  </div>

                  {/* Right: Materials + Gallery */}
                  <div className="flex flex-col gap-5 lg:col-span-5">
                    <div className="rounded-[18px] border border-line bg-[#080A12] p-5">
                      <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-ink uppercase">
                        <BookOpen className="h-4 w-4 text-candy-cyan" aria-hidden="true" />
                        Materi Inti Perkuliahan
                      </h3>
                      <div className="flex flex-col divide-y divide-line">
                        {semester.materials.map((item) => {
                          const MatIcon = getDynamicIcon(item.iconName);
                          return (
                            <div
                              key={item.name}
                              className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-panel text-candy-cyan">
                                <MatIcon className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <div>
                                <h4 className="text-xs font-semibold text-ink">
                                  {item.name}
                                </h4>
                                <p className="mt-1 text-xs leading-relaxed text-muted">
                                  {item.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {semester.images && semester.images.length > 0 && (
                      <div className="rounded-[18px] border border-line bg-[#080A12] p-5">
                        <h3 className="mb-3 font-mono text-xs font-semibold tracking-wider text-ink uppercase">
                          Galeri Dokumentasi ({semester.images.length})
                        </h3>
                        <div className="grid grid-cols-2 gap-2.5">
                          {semester.images.map((img) => (
                            <button
                              key={img.url}
                              type="button"
                              onClick={() => setZoomedImage(img)}
                              className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-[12px] border border-line bg-panel"
                            >
                              <img
                                src={assetUrl(img.url)}
                                alt={img.caption}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              <span className="absolute right-2 bottom-2 rounded-full bg-[#080A12]/80 p-1.5 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === "courses" && (
                <motion.div
                  key={selectedCourse ? `course-${selectedCourse.name}` : "courses"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14 }}
                >
                  {!selectedCourse ? (
                    <div>
                      <p className="mb-4 rounded-[12px] border border-line bg-[#080A12] px-4 py-3 font-mono text-xs text-muted">
                        Pilih salah satu mata kuliah di bawah untuk membuka silabus pembelajaran dan 3 kuis uji pemahaman.
                      </p>

                      {courses.length > 0 ? (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {courses.map((course) => (
                            <button
                              key={course.name}
                              type="button"
                              onClick={() => handleCourseSelect(course)}
                              className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-[16px] border border-line bg-[#080A12] p-4 text-left transition-colors hover:border-candy-cyan/50 hover:bg-bg-elevated/60"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-line bg-panel text-candy-cyan">
                                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                  <h3 className="text-sm font-semibold text-ink break-words">
                                    {course.name}
                                  </h3>
                                  <p className="mt-0.5 font-mono text-xs text-muted">
                                    {course.sks} SKS ·{" "}
                                    <span className="text-candy-cyan">
                                      Silabus &amp; Kuis →
                                    </span>
                                  </p>
                                </div>
                              </div>

                              <span className="shrink-0 rounded-full border border-candy-cyan/35 bg-panel px-2.5 py-1 font-mono text-xs font-semibold text-candy-cyan">
                                {course.grade}
                              </span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="rounded-[18px] border border-line bg-[#080A12] p-10 text-center font-mono text-xs text-muted">
                          Belum ada mata kuliah terdaftar pada semester ini.
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Interactive Course Portal */
                    <div className="rounded-[18px] border border-line bg-[#080A12] p-5 sm:p-6">
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                        <button
                          type="button"
                          onClick={() => setSelectedCourse(null)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-panel px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-candy-cyan/50 hover:text-ink"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          Daftar Mata Kuliah
                        </button>

                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="rounded-full border border-line bg-panel px-3 py-1 text-muted">
                            {selectedCourse.sks} SKS
                          </span>
                          <span className="rounded-full border border-candy-cyan/35 bg-panel px-3 py-1 font-semibold text-candy-cyan">
                            Nilai: {selectedCourse.grade}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-ink sm:text-2xl">
                        {selectedCourse.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {courseSyllabus[selectedCourse.name]?.description ||
                          "Materi pembelajaran mencakup teori dasar dan penerapan praktis."}
                      </p>

                      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                        {/* Left: Syllabus Accordion */}
                        <div className="flex flex-col gap-3 lg:col-span-7">
                          <h4 className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">
                            Silabus Pembelajaran
                          </h4>

                          {(
                            courseSyllabus[selectedCourse.name]?.topics || [
                              {
                                title: "Pengenalan Dasar",
                                description:
                                  "Konsep fundamental dan struktur materi utama.",
                                keyConcept:
                                  "Pondasi konseptual membantu memahami penerapan lanjutan.",
                              },
                            ]
                          ).map((topic, index) => {
                            const isExpanded = expandedTopicIdx === index;
                            return (
                              <div
                                key={topic.title}
                                className={`overflow-hidden rounded-[14px] border bg-panel transition-colors ${
                                  isExpanded
                                    ? "border-candy-cyan/50"
                                    : "border-line"
                                }`}
                              >
                                <button
                                  type="button"
                                  aria-expanded={isExpanded}
                                  onClick={() =>
                                    setExpandedTopicIdx(isExpanded ? null : index)
                                  }
                                  className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left"
                                >
                                  <div className="flex items-start gap-3">
                                    <span className="font-mono text-xs font-bold text-candy-cyan">
                                      0{index + 1}
                                    </span>
                                    <div>
                                      <div className="text-sm font-semibold text-ink">
                                        {topic.title}
                                      </div>
                                      {!isExpanded && (
                                        <p className="mt-0.5 text-xs text-muted line-clamp-1">
                                          {topic.description}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  {isExpanded ? (
                                    <ChevronUp className="h-4 w-4 shrink-0 text-muted" />
                                  ) : (
                                    <ChevronDown className="h-4 w-4 shrink-0 text-muted" />
                                  )}
                                </button>

                                <AnimatePresence initial={false}>
                                  {isExpanded && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.2 }}
                                      className="overflow-hidden border-t border-line bg-[#080A12]/70"
                                    >
                                      <div className="flex flex-col gap-3 p-4">
                                        <p className="text-xs leading-relaxed text-muted">
                                          {topic.description}
                                        </p>
                                        <div className="rounded-[12px] border border-candy-cyan/25 bg-panel p-3">
                                          <span className="block font-mono text-[10px] font-semibold tracking-wider text-candy-cyan uppercase">
                                            Konsep Kunci
                                          </span>
                                          <p className="mt-1 text-xs leading-relaxed text-ink">
                                            {topic.keyConcept}
                                          </p>
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>

                        {/* Right: Interactive Quiz */}
                        <div className="flex flex-col gap-3 lg:col-span-5">
                          {(() => {
                            const quizzes =
                              courseSyllabus[selectedCourse.name]?.quizzes || [
                                {
                                  question: `Apa fokus utama dari mata kuliah ${selectedCourse.name}?`,
                                  options: [
                                    "Menghafal definisi tanpa praktik",
                                    "Menyelaraskan teori dengan implementasi praktis",
                                    "Mengabaikan evaluasi solusi",
                                    "Menghindari perancangan terstruktur",
                                  ],
                                  correctIndex: 1,
                                  explanation:
                                    "Pembelajaran Informatika menuntut pemahaman teori sekaligus penerapan praktis.",
                                },
                              ];
                            const totalQuizzes = quizzes.length;
                            const safeIdx = Math.min(currentQuizIdx, totalQuizzes - 1);
                            const activeQuiz = quizzes[safeIdx];
                            const isFinished =
                              quizSubmitted &&
                              safeIdx === totalQuizzes - 1 &&
                              selectedAnswer === activeQuiz.correctIndex;

                            return (
                              <>
                                <div className="flex items-center justify-between">
                                  <h4 className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">
                                    Uji Pemahaman ({safeIdx + 1}/{totalQuizzes})
                                  </h4>
                                  <span className="font-mono text-[11px] text-muted">
                                    ID #{(selectedCourse.name.length * 7 + safeIdx) % 100}
                                  </span>
                                </div>

                                {isFinished ? (
                                  <div className="flex flex-col items-center rounded-[16px] border border-candy-cyan/40 bg-panel p-6 text-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-candy-cyan/40 bg-[#080A12] text-candy-cyan">
                                      <Trophy className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    <h5 className="mt-3 text-base font-bold text-ink">
                                      Semua {totalQuizzes} Kuis Selesai
                                    </h5>
                                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                                      Anda menyelesaikan seluruh soal evaluasi untuk mata kuliah{" "}
                                      <span className="text-ink">
                                        {selectedCourse.name}
                                      </span>
                                      .
                                    </p>

                                    <div className="mt-5 flex w-full flex-col gap-2">
                                      <button
                                        type="button"
                                        onClick={() => setSelectedCourse(null)}
                                        className="w-full cursor-pointer rounded-full bg-candy-cyan py-2.5 text-xs font-semibold text-[#080A12] transition-colors hover:bg-[#38BDF8]"
                                      >
                                        Pilih Mata Kuliah Lain
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedAnswer(null);
                                          setQuizSubmitted(false);
                                          setShakingOptionIdx(null);
                                          setCurrentQuizIdx(0);
                                        }}
                                        className="w-full cursor-pointer rounded-full border border-line bg-[#080A12] py-2 font-mono text-xs text-muted hover:text-ink"
                                      >
                                        Ulangi Kuis
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex flex-col gap-4 rounded-[16px] border border-line bg-panel p-5">
                                    {/* Progress bar */}
                                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#080A12]">
                                      <div
                                        className="h-full bg-candy-cyan transition-all duration-300"
                                        style={{
                                          width: `${
                                            ((safeIdx + (quizSubmitted ? 1 : 0)) /
                                              totalQuizzes) *
                                            100
                                          }%`,
                                        }}
                                      />
                                    </div>

                                    <p className="text-sm font-semibold leading-snug text-ink">
                                      {activeQuiz.question}
                                    </p>

                                    <div className="flex flex-col gap-2">
                                      {activeQuiz.options.map((opt, idx) => {
                                        const isSelected = selectedAnswer === idx;
                                        const isCorrect = idx === activeQuiz.correctIndex;
                                        const isShaking = shakingOptionIdx === idx;

                                        let style =
                                          "border-line bg-[#080A12] text-ink hover:border-candy-cyan/50";
                                        if (isSelected) {
                                          style = isCorrect
                                            ? "border-emerald-400 bg-emerald-500/10 text-emerald-300"
                                            : "border-rose-400 bg-rose-500/10 text-rose-300";
                                        }

                                        return (
                                          <button
                                            key={idx}
                                            type="button"
                                            disabled={quizSubmitted}
                                            onClick={() => {
                                              if (isCorrect) {
                                                setSelectedAnswer(idx);
                                                setQuizSubmitted(true);
                                                setShakingOptionIdx(null);
                                              } else {
                                                setSelectedAnswer(idx);
                                                setShakingOptionIdx(idx);
                                                if (shakeTimerRef.current !== null) {
                                                  window.clearTimeout(shakeTimerRef.current);
                                                }
                                                shakeTimerRef.current = window.setTimeout(() => {
                                                  shakeTimerRef.current = null;
                                                  setShakingOptionIdx(null);
                                                }, 400);
                                              }
                                            }}
                                            className={`flex w-full cursor-pointer items-start justify-between gap-2.5 rounded-[12px] border p-3 text-left text-xs transition-colors ${style} ${
                                              isShaking ? "animate-quiz-shake" : ""
                                            }`}
                                          >
                                            <span className="flex items-start gap-2">
                                              <span className="font-mono text-muted">
                                                {String.fromCharCode(65 + idx)}.
                                              </span>
                                              <span>{opt}</span>
                                            </span>
                                            {isSelected && isCorrect ? (
                                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                            ) : isSelected ? (
                                              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                                            ) : (
                                              <HelpCircle className="h-4 w-4 shrink-0 text-muted/40" />
                                            )}
                                          </button>
                                        );
                                      })}
                                    </div>

                                    {quizSubmitted && (
                                      <div className="rounded-[12px] border border-emerald-500/30 bg-emerald-500/10 p-3.5">
                                        <p className="font-mono text-[11px] font-semibold text-emerald-300 uppercase">
                                          Jawaban Tepat
                                        </p>
                                        <p className="mt-1 text-xs leading-relaxed text-ink/90">
                                          {activeQuiz.explanation}
                                        </p>
                                        {safeIdx < totalQuizzes - 1 && (
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setCurrentQuizIdx((prev) => prev + 1);
                                              setSelectedAnswer(null);
                                              setQuizSubmitted(false);
                                              setShakingOptionIdx(null);
                                            }}
                                            className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-candy-cyan px-4 py-2 text-xs font-semibold text-[#080A12] hover:bg-[#38BDF8]"
                                          >
                                            Soal Berikutnya
                                            <ArrowRight className="h-3.5 w-3.5" />
                                          </button>
                                        )}
                                      </div>
                                    )}

                                    {!quizSubmitted &&
                                      selectedAnswer !== null &&
                                      selectedAnswer !== activeQuiz.correctIndex && (
                                        <div className="rounded-[12px] border border-rose-500/30 bg-rose-500/10 px-3 py-2 font-mono text-xs text-rose-300">
                                          Belum tepat. Coba opsi lain.
                                        </div>
                                      )}
                                  </div>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "projects" && (
                <motion.div
                  key="projects"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14 }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                >
                  {/* Left: Project Selector List */}
                  <div className="flex flex-col gap-3 lg:col-span-5">
                    <h3 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-muted uppercase">
                      <Award className="h-4 w-4 text-candy-cyan" aria-hidden="true" />
                      Daftar Proyek ({currentProjects.length})
                    </h3>

                    <div className="flex flex-col gap-2.5">
                      {currentProjects.map((proj) => {
                        const isActive =
                          activeProject && activeProject.name === proj.name;
                        return (
                          <button
                            key={proj.name}
                            type="button"
                            onClick={() => {
                              setSelectedProject(proj);
                              setPosterTab("final");
                              setPosterSide("front");
                            }}
                            className={`w-full cursor-pointer rounded-[16px] border p-4 text-left transition-colors ${
                              isActive
                                ? "border-candy-cyan bg-bg-elevated"
                                : "border-line bg-[#080A12] hover:border-candy-cyan/40"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="mt-0.5 text-candy-cyan">
                                {proj.videoUrl ? (
                                  <Video className="h-4 w-4" aria-hidden="true" />
                                ) : proj.backImage ? (
                                  <PenTool className="h-4 w-4" aria-hidden="true" />
                                ) : proj.workspaceImage ? (
                                  <Layout className="h-4 w-4" aria-hidden="true" />
                                ) : proj.downloadUrl ? (
                                  <FileDown className="h-4 w-4" aria-hidden="true" />
                                ) : proj.projectUrl ? (
                                  <Globe className="h-4 w-4" aria-hidden="true" />
                                ) : (
                                  <Terminal className="h-4 w-4" aria-hidden="true" />
                                )}
                              </span>
                              <div className="min-w-0 flex-1">
                                <h4 className="text-sm font-semibold text-ink">
                                  {proj.name}
                                </h4>
                                <p className="mt-1 text-xs leading-relaxed text-muted line-clamp-2">
                                  {proj.description}
                                </p>
                                {proj.tags && (
                                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                                    {proj.tags.map((t) => (
                                      <span
                                        key={t}
                                        className="rounded-full border border-line bg-panel px-2 py-0.5 font-mono text-[10px] text-muted"
                                      >
                                        #{t}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Interactive Media Center */}
                  <div className="flex flex-col gap-3 lg:col-span-7">
                    <h3 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-muted uppercase">
                      <MonitorPlay className="h-4 w-4 text-candy-cyan" aria-hidden="true" />
                      Media Viewer
                    </h3>

                    {activeProject ? (
                      <div className="flex flex-col gap-4 rounded-[18px] border border-line bg-[#080A12] p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                          <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-ink">
                            <Cpu className="h-3.5 w-3.5 text-candy-cyan" aria-hidden="true" />
                            {activeProject.name}
                          </span>
                          <span className="font-mono text-[11px] text-muted">
                            MODE:{" "}
                            {activeProject.videoUrl
                              ? "VIDEO_FEED"
                              : activeProject.backImage
                                ? "DUAL_SIDE"
                                : activeProject.workspaceImage
                                  ? "SPLIT_VIEW"
                                  : activeProject.downloadUrl
                                    ? "DOWNLOAD_MODE"
                                    : activeProject.projectUrl
                                      ? "WEB_VIEW"
                                      : "STATIC_IMG"}
                          </span>
                        </div>

                        {activeProject.videoUrl ? (
                          <div className="flex flex-col gap-3">
                            {activeProject.videoUrl2 && (
                              <div className="flex gap-1.5 rounded-full border border-line bg-panel p-1">
                                <button
                                  type="button"
                                  onClick={() => setPosterSide("front")}
                                  className={`flex-1 cursor-pointer rounded-full py-1.5 font-mono text-xs transition-colors ${
                                    posterSide === "front"
                                      ? "bg-candy-cyan font-semibold text-[#080A12]"
                                      : "text-muted hover:text-ink"
                                  }`}
                                >
                                  Animasi 1
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPosterSide("back")}
                                  className={`flex-1 cursor-pointer rounded-full py-1.5 font-mono text-xs transition-colors ${
                                    posterSide === "back"
                                      ? "bg-candy-cyan font-semibold text-[#080A12]"
                                      : "text-muted hover:text-ink"
                                  }`}
                                >
                                  Animasi 2
                                </button>
                              </div>
                            )}

                            <div className="aspect-video overflow-hidden rounded-[12px] border border-line bg-black">
                              {activeProject.videoUrl.includes("drive.google.com") ? (
                                <iframe
                                  src={activeProject.videoUrl
                                    .replace("/view?usp=drive_link", "/preview")
                                    .replace("/view", "/preview")}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full border-0"
                                  allow="autoplay"
                                  title={`Preview ${activeProject.name}`}
                                />
                              ) : (
                                <video
                                  key={
                                    posterSide === "front"
                                      ? activeProject.videoUrl
                                      : activeProject.videoUrl2
                                  }
                                  src={assetUrl(
                                    posterSide === "front"
                                      ? activeProject.videoUrl
                                      : activeProject.videoUrl2
                                  )}
                                  poster={assetUrl(activeProject.image)}
                                  controls
                                  className="h-full w-full object-contain"
                                />
                              )}
                            </div>
                            <p className="flex items-center gap-2 font-mono text-xs text-muted">
                              <FileVideo className="h-4 w-4 text-candy-cyan" />
                              {activeProject.description}
                            </p>
                          </div>
                        ) : activeProject.backImage ? (
                          <div className="flex flex-col gap-3">
                            <div className="flex gap-1.5 rounded-full border border-line bg-panel p-1">
                              <button
                                type="button"
                                onClick={() => setPosterSide("front")}
                                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 font-mono text-xs transition-colors ${
                                  posterSide === "front"
                                    ? "bg-candy-cyan font-semibold text-[#080A12]"
                                    : "text-muted hover:text-ink"
                                }`}
                              >
                                <FileImage className="h-3.5 w-3.5" /> Sisi Depan
                              </button>
                              <button
                                type="button"
                                onClick={() => setPosterSide("back")}
                                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 font-mono text-xs transition-colors ${
                                  posterSide === "back"
                                    ? "bg-candy-cyan font-semibold text-[#080A12]"
                                    : "text-muted hover:text-ink"
                                }`}
                              >
                                <RotateCcw className="h-3.5 w-3.5" /> Sisi Belakang
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setZoomedImage({
                                  url:
                                    posterSide === "front"
                                      ? activeProject.image!
                                      : activeProject.backImage!,
                                  caption: `${activeProject.name} (${posterSide === "front" ? "Sisi Depan" : "Sisi Belakang"})`,
                                })
                              }
                              className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-[12px] border border-line bg-black"
                            >
                              <img
                                src={assetUrl(
                                  posterSide === "front"
                                    ? activeProject.image
                                    : activeProject.backImage
                                )}
                                alt={`${activeProject.name} · ${posterSide === "front" ? "Depan" : "Belakang"}`}
                                className="h-full w-full object-contain"
                              />
                              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#080A12]/85 px-3 py-1 font-mono text-[11px] text-ink opacity-0 transition-opacity group-hover:opacity-100">
                                <ZoomIn className="h-3.5 w-3.5" /> Perbesar
                              </span>
                            </button>

                            <p className="text-xs leading-relaxed text-muted">
                              {activeProject.description}
                            </p>
                          </div>
                        ) : activeProject.workspaceImage ? (
                          <div className="flex flex-col gap-3">
                            <div className="flex gap-1.5 rounded-full border border-line bg-panel p-1">
                              <button
                                type="button"
                                onClick={() => setPosterTab("final")}
                                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 font-mono text-xs transition-colors ${
                                  posterTab === "final"
                                    ? "bg-candy-cyan font-semibold text-[#080A12]"
                                    : "text-muted hover:text-ink"
                                }`}
                              >
                                <FileImage className="h-3.5 w-3.5" /> Hasil Akhir (JPG)
                              </button>
                              <button
                                type="button"
                                onClick={() => setPosterTab("workspace")}
                                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 font-mono text-xs transition-colors ${
                                  posterTab === "workspace"
                                    ? "bg-candy-cyan font-semibold text-[#080A12]"
                                    : "text-muted hover:text-ink"
                                }`}
                              >
                                <Sliders className="h-3.5 w-3.5" /> Workspace (PPT)
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setZoomedImage({
                                  url:
                                    posterTab === "final"
                                      ? activeProject.image!
                                      : activeProject.workspaceImage!,
                                  caption: `${activeProject.name} (${posterTab === "final" ? "Hasil Akhir" : "Workspace PPT"})`,
                                })
                              }
                              className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[12px] border border-line bg-black"
                            >
                              <img
                                src={assetUrl(
                                  posterTab === "final"
                                    ? activeProject.image
                                    : activeProject.workspaceImage
                                )}
                                alt={activeProject.name}
                                className="h-full w-full object-contain"
                              />
                              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#080A12]/85 px-3 py-1 font-mono text-[11px] text-ink opacity-0 transition-opacity group-hover:opacity-100">
                                <ZoomIn className="h-3.5 w-3.5" /> Perbesar
                              </span>
                            </button>

                            <p className="text-xs leading-relaxed text-muted">
                              {activeProject.description}
                            </p>
                          </div>
                        ) : activeProject.downloadUrl ? (
                          <div className="flex flex-col gap-3">
                            {activeProject.downloadUrl2 && (
                              <div className="flex gap-1.5 rounded-full border border-line bg-panel p-1">
                                <button
                                  type="button"
                                  onClick={() => setPosterSide("front")}
                                  className={`flex-1 cursor-pointer rounded-full py-1.5 font-mono text-xs transition-colors ${
                                    posterSide === "front"
                                      ? "bg-candy-cyan font-semibold text-[#080A12]"
                                      : "text-muted hover:text-ink"
                                  }`}
                                >
                                  Bagian 1 (UTS)
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPosterSide("back")}
                                  className={`flex-1 cursor-pointer rounded-full py-1.5 font-mono text-xs transition-colors ${
                                    posterSide === "back"
                                      ? "bg-candy-cyan font-semibold text-[#080A12]"
                                      : "text-muted hover:text-ink"
                                  }`}
                                >
                                  Bagian 2 (UAS)
                                </button>
                              </div>
                            )}

                            <div className="flex gap-1.5 rounded-full border border-line bg-panel p-1">
                              <button
                                type="button"
                                onClick={() => setPosterTab("final")}
                                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 font-mono text-xs transition-colors ${
                                  posterTab === "final"
                                    ? "bg-candy-cyan font-semibold text-[#080A12]"
                                    : "text-muted hover:text-ink"
                                }`}
                              >
                                <Eye className="h-3.5 w-3.5" /> PDF Preview
                              </button>
                              <button
                                type="button"
                                onClick={() => setPosterTab("workspace")}
                                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 font-mono text-xs transition-colors ${
                                  posterTab === "workspace"
                                    ? "bg-candy-cyan font-semibold text-[#080A12]"
                                    : "text-muted hover:text-ink"
                                }`}
                              >
                                <Info className="h-3.5 w-3.5" /> Informasi File
                              </button>
                            </div>

                            {posterTab === "final" ? (
                              <div className="aspect-[16/10] overflow-hidden rounded-[12px] border border-line bg-panel">
                                <iframe
                                  key={
                                    posterSide === "front"
                                      ? activeProject.downloadUrl
                                      : activeProject.downloadUrl2
                                  }
                                  src={`${assetUrl(
                                    posterSide === "front"
                                      ? activeProject.downloadUrl
                                      : activeProject.downloadUrl2
                                  )}#toolbar=0&navpanes=0`}
                                  loading="lazy"
                                  className="h-full w-full border-0"
                                  title={`Preview ${activeProject.name}`}
                                />
                              </div>
                            ) : (
                              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 rounded-[12px] border border-line bg-panel p-6 text-center">
                                <FileText className="h-10 w-10 text-candy-cyan" />
                                <p className="text-sm font-semibold text-ink">
                                  {activeProject.name}
                                </p>
                                <p className="font-mono text-xs text-muted">
                                  Path:{" "}
                                  {posterSide === "front"
                                    ? activeProject.downloadUrl
                                    : activeProject.downloadUrl2}
                                </p>
                              </div>
                            )}

                            <div className="flex flex-wrap gap-2">
                              <a
                                href={assetUrl(
                                  posterSide === "front"
                                    ? activeProject.downloadUrl
                                    : activeProject.downloadUrl2
                                )}
                                download
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-candy-cyan px-4 py-2.5 text-xs font-semibold text-[#080A12] hover:bg-[#38BDF8]"
                              >
                                <Download className="h-4 w-4" /> Unduh PDF
                              </a>
                              <button
                                type="button"
                                onClick={() => {
                                  const path =
                                    posterSide === "front"
                                      ? activeProject.downloadUrl
                                      : activeProject.downloadUrl2;
                                  if (path) {
                                    handleCopy(new URL(assetUrl(path), window.location.href).href);
                                  }
                                }}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-panel px-4 py-2.5 font-mono text-xs text-ink hover:border-candy-cyan/50"
                              >
                                {copiedPath ? (
                                  <>
                                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                                    Tersalin
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    Salin Link
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        ) : activeProject.projectUrl ? (
                          <div className="flex flex-col gap-3">
                            <div className="overflow-hidden rounded-[12px] border border-line bg-panel">
                              <div className="flex items-center gap-2 border-b border-line bg-[#080A12] px-3 py-2">
                                <div className="flex gap-1.5" aria-hidden="true">
                                  <span className="h-2.5 w-2.5 rounded-full bg-candy-pink/80" />
                                  <span className="h-2.5 w-2.5 rounded-full bg-candy-orange/80" />
                                  <span className="h-2.5 w-2.5 rounded-full bg-candy-lime/80" />
                                </div>
                                <span className="truncate font-mono text-[11px] text-muted">
                                  {activeProject.projectUrl}
                                </span>
                              </div>

                              {activeProject.image && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setZoomedImage({
                                      url: activeProject.image!,
                                      caption: activeProject.name,
                                    })
                                  }
                                  className="group relative aspect-video w-full cursor-pointer overflow-hidden bg-black"
                                >
                                  <img
                                    src={assetUrl(activeProject.image)}
                                    alt={activeProject.name}
                                    className="h-full w-full object-cover"
                                  />
                                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#080A12]/85 px-3 py-1 font-mono text-[11px] text-ink opacity-0 transition-opacity group-hover:opacity-100">
                                    <ZoomIn className="h-3.5 w-3.5" /> Perbesar
                                  </span>
                                </button>
                              )}
                            </div>

                            <p className="text-xs leading-relaxed text-muted">
                              {activeProject.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                              <a
                                href={activeProject.projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-candy-cyan px-4 py-2.5 text-xs font-semibold text-[#080A12] hover:bg-[#38BDF8]"
                              >
                                <ExternalLink className="h-4 w-4" /> Kunjungi Website Live
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopy(activeProject.projectUrl!)}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-panel px-4 py-2.5 font-mono text-xs text-ink hover:border-candy-cyan/50"
                              >
                                {copiedPath ? (
                                  <>
                                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                                    Tersalin
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    Salin Link
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-3">
                            {activeProject.image && (
                              <button
                                type="button"
                                onClick={() =>
                                  setZoomedImage({
                                    url: activeProject.image!,
                                    caption: activeProject.name,
                                  })
                                }
                                className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-[12px] border border-line bg-black"
                              >
                                <img
                                  src={assetUrl(activeProject.image)}
                                  alt={activeProject.name}
                                  className="h-full w-full object-contain"
                                />
                                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#080A12]/85 px-3 py-1 font-mono text-[11px] text-ink opacity-0 transition-opacity group-hover:opacity-100">
                                  <ZoomIn className="h-3.5 w-3.5" /> Perbesar
                                </span>
                              </button>
                            )}
                            <p className="text-xs leading-relaxed text-muted">
                              {activeProject.description}
                            </p>
                          </div>
                        )}
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Prev/Next Navigation */}
            <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                {prevSemester && (
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(prevSemester);
                      setActiveTab("journal");
                      setSelectedCourse(null);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-[#080A12] px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-candy-cyan/50"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 text-candy-cyan" />
                    S{prevSemester.number}: {prevSemester.title}
                  </button>
                )}
              </div>

              <div className="flex items-center justify-center gap-1.5 font-mono text-[11px] text-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-candy-cyan" aria-hidden="true" />
                Arsip Terverifikasi · Aliakbar
              </div>

              <div className="flex justify-end">
                {nextSemester && (
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(nextSemester);
                      setActiveTab("journal");
                      setSelectedCourse(null);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-[#080A12] px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-candy-cyan/50"
                  >
                    S{nextSemester.number}: {nextSemester.title}
                    <ArrowRight className="h-3.5 w-3.5 text-candy-cyan" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedImage.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-[60] flex cursor-pointer flex-col items-center justify-center bg-[#080A12]/95 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label="Tutup pratinjau gambar"
              className="absolute top-5 right-5 cursor-pointer rounded-full border border-line bg-panel p-2.5 text-ink hover:border-candy-cyan"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-w-4xl cursor-default flex-col items-center gap-3"
            >
              <img
                src={assetUrl(zoomedImage.url)}
                alt={zoomedImage.caption}
                className="max-h-[78vh] max-w-full rounded-[16px] border border-line object-contain"
              />
              <p className="rounded-full border border-line bg-panel px-4 py-2 font-mono text-xs text-muted">
                {zoomedImage.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
