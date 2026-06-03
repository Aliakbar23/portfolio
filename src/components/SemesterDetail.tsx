import { useState, useMemo } from "react";
import { Semester, SemImage, Course, Project } from "../types";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  BookOpen,
  Award,
  Calendar,
  Image as ImageIcon,
  ArrowLeft,
  ZoomIn,
  ShieldCheck,
  GraduationCap,
  Layers,
  ArrowRight,
  Sparkles,
  BookOpenCheck,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  HelpCircle as QuestionIcon,
  BookOpen as BookIcon,
  ChevronDown,
  ChevronUp,
  Terminal,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { getSemesterColors } from "./SemesterCard";
import { courseSyllabus } from "../courseSyllabus";

interface SemesterDetailProps {
  semester: Semester;
  semesters: Semester[];
  onNavigate: (sem: Semester) => void;
  onClose: () => void;
}

export default function SemesterDetail({
  semester,
  semesters,
  onNavigate,
  onClose,
}: SemesterDetailProps) {
  const [activeTab, setActiveTab] = useState<"journal" | "courses" | "projects">("journal");
  const [zoomedImage, setZoomedImage] = useState<SemImage | null>(null);

  // States for interactive learning portal
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [shakingOptionIndex, setShakingOptionIndex] = useState<number | null>(null);
  const [expandedTopicIdx, setExpandedTopicIdx] = useState<number | null>(null);
  const [currentQuizIdx, setCurrentQuizIdx] = useState<number>(0);

  // States for Projects Media Center
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [posterTab, setPosterTab] = useState<"final" | "workspace">("final");
  const [posterSide, setPosterSide] = useState<"front" | "back">("front");
  const [copiedPath, setCopiedPath] = useState<boolean>(false);


  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course);
    setSelectedAnswer(null);
    setQuizSubmitted(false);
    setShakingOptionIndex(null);
    setExpandedTopicIdx(null);
    setCurrentQuizIdx(0);
  };

  const currentProjects = semester.projects || [];
  const activeProject = selectedProject && currentProjects.some(p => p.name === selectedProject.name)
    ? selectedProject
    : (currentProjects[0] || null);

  const { color, colorGlow, rgb } = getSemesterColors(semester.colorKey);
  const IconComponent =
    (LucideIcons as any)[semester.iconName] || LucideIcons.Rocket;

  const images = semester.images;
  const courses = semester.courses || [];

  // Calculate total SKS and GPA (IPS) dynamically for the selected semester (memoized to avoid redundant computation on interactive state changes)
  const { totalSks, ips } = useMemo(() => {
    const totalSksVal = courses.reduce((sum, c) => sum + (c.sks || 0), 0);
    const totalPoints = courses.reduce((sum, c) => {
      let pts = 4.0;
      const gradeChar = c.grade ? c.grade.trim().toUpperCase() : "A";
      if (gradeChar.startsWith("B")) pts = 3.0;
      else if (gradeChar.startsWith("C")) pts = 2.0;
      else if (gradeChar.startsWith("D")) pts = 1.0;
      return sum + (pts * (c.sks || 0));
    }, 0);
    const ipsVal = totalSksVal > 0 ? (totalPoints / totalSksVal).toFixed(2) : "4.00";
    return { totalSks: totalSksVal, ips: ipsVal };
  }, [courses]);

  // Helper to color grade badges
  const getGradeColor = (grade: string) => {
    const g = grade.trim().toUpperCase();
    if (g.startsWith("A")) return { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20" };
    if (g.startsWith("B")) return { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20" };
    if (g.startsWith("C")) return { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" };
    return { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20" };
  };

  return (
    <>
      {/* Modal backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#080810]/95 px-3 py-4 backdrop-blur-md md:p-12"
        onClick={onClose}
      >
        {/* Modal body container */}
        <motion.div
          initial={{ scale: 0.96, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.96, y: -20, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="relative mt-4 mb-12 w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0c0c16] shadow-[0_0_50px_rgba(0,0,0,0.8)] md:mt-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Dynamic Top Glow Bar */}
          <div
            className="h-[4px] w-full"
            style={{
              background: `linear-gradient(90deg, ${color}, ${colorGlow})`,
              boxShadow: `0 4px 20px ${colorGlow}`,
            }}
          />

          <div className="p-4 sm:p-6 md:p-10">
            {/* Header Action Row */}
            <div className="mb-6 flex items-center justify-between">
              <button
                onClick={onClose}
                className="group flex cursor-pointer items-center gap-2 rounded-full border border-white/5 bg-white/[0.03] px-4 py-2 font-mono text-xs tracking-wider text-[#8080AA] uppercase transition-all hover:border-white/10 hover:bg-white/[0.08] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Kembali ke Timeline
              </button>
              <button
                onClick={onClose}
                className="flex cursor-pointer items-center justify-center rounded-full border border-white/5 bg-white/[0.03] p-2.5 text-[#8080AA] transition-all hover:border-white/10 hover:bg-white/[0.08] hover:text-white"
                aria-label="Tutup Detail"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Semester Head Title & Icon */}
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-white/5 pb-6">
              <div className="flex items-start gap-4">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/[0.02] border border-white/5 text-3xl shadow-inner shadow-white/5"
                  style={{ color }}
                >
                  <IconComponent className="h-8 w-8" style={{ filter: `drop-shadow(0 0 8px ${colorGlow})` }} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-[4px] border px-2.5 py-0.5 font-mono text-[10px] font-black tracking-wider uppercase"
                      style={{ color, borderColor: `${color}40`, backgroundColor: `${color}08` }}
                    >
                      Semester {semester.number}
                    </span>
                    <span className="font-mono text-[10px] tracking-wide text-white/30 uppercase">
                      Informatika Perjalanan
                    </span>
                  </div>
                  <h2 className="mt-1 font-sans text-2xl font-black tracking-tight text-white sm:text-3xl md:text-4xl">
                    {semester.title}
                  </h2>
                </div>
              </div>

              {/* Dynamic stats preview */}
              <div className="flex gap-4 font-mono text-xs">
                <div className="rounded-lg bg-white/[0.02] border border-white/5 px-3.5 py-2">
                  <div className="text-white/40 text-[9px] uppercase tracking-wider">Mata Kuliah</div>
                  <div className="mt-0.5 text-base font-bold text-white" style={{ color }}>
                    {courses.length > 0 ? courses.length : semester.materials.length}
                  </div>
                </div>
                <div className="rounded-lg bg-white/[0.02] border border-white/5 px-3.5 py-2">
                  <div className="text-white/40 text-[9px] uppercase tracking-wider">Proyek Akhir</div>
                  <div className="mt-0.5 text-base font-bold text-white" style={{ color: colorGlow }}>
                    {semester.projects.length}
                  </div>
                </div>
              </div>
            </div>

            {/* PREMIUM TAB CONTROLLER */}
            <div className="mb-6 flex flex-wrap gap-2 border-b border-white/5 pb-4">
              <button
                onClick={() => { setActiveTab("journal"); setSelectedCourse(null); }}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-350 ${activeTab === "journal"
                    ? "bg-white text-[#080810] shadow-[0_4px_20px_rgba(255,255,255,0.1)]"
                    : "bg-white/[0.02] border border-white/5 text-[#8080AA] hover:bg-white/[0.05] hover:text-white"
                  }`}
              >
                <Layers className="h-4 w-4" />
                Jurnal &amp; Materi
              </button>

              <button
                onClick={() => { setActiveTab("courses"); setSelectedCourse(null); }}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-350 ${activeTab === "courses"
                    ? "bg-white text-[#080810] shadow-[0_4px_20px_rgba(255,255,255,0.1)]"
                    : "bg-white/[0.02] border border-white/5 text-[#8080AA] hover:bg-white/[0.05] hover:text-white"
                  }`}
              >
                <GraduationCap className="h-4 w-4" />
                Mata Kuliah ({courses.length})
              </button>

              <button
                onClick={() => { setActiveTab("projects"); setSelectedCourse(null); }}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-350 ${activeTab === "projects"
                    ? "bg-white text-[#080810] shadow-[0_4px_20px_rgba(255,255,255,0.1)]"
                    : "bg-white/[0.02] border border-white/5 text-[#8080AA] hover:bg-white/[0.05] hover:text-white"
                  }`}
              >
                <Award className="h-4 w-4" />
                Proyek &amp; Galeri ({semester.projects.length})
              </button>
            </div>

            {/* TAB CONTENT WITH ENTRY ANIMATIONS */}
            <AnimatePresence mode="wait">
              {activeTab === "journal" && (
                <motion.div
                  key="journal-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                >
                  {/* Left Column: Narrative description */}
                  <div className="lg:col-span-7 flex flex-col gap-5">
                    <h4 className="flex items-center gap-2 font-mono text-xs tracking-wider text-white/50 uppercase">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                      Jurnal Perjalanan Belajar
                    </h4>
                    <div className="flex flex-col gap-4 rounded-xl border border-white/5 bg-white/[0.01] p-5 text-justify text-sm leading-relaxed font-light text-[#F0F0FF]/90 md:p-6">
                      {semester.fullDescription.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>

                    {/* Topic Tags */}
                    <div>
                      <h5 className="mb-2 font-mono text-[10px] tracking-wider text-white/40 uppercase">Topik Terkait</h5>
                      <div className="flex flex-wrap gap-1.5">
                        {semester.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-white/5 bg-[#10101d] px-2.5 py-1 font-mono text-[10px] text-[#8080AA] hover:border-white/10"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Cyber Academic Metrics Card */}
                    <div className="mt-6 rounded-xl border border-[#00E5FF]/20 bg-[#12121f]/40 p-5 shadow-[0_0_20px_rgba(0,229,255,0.03)] backdrop-blur-sm">
                      <div className="mb-3 flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#00E5FF] uppercase">
                          <Terminal className="h-3.5 w-3.5 animate-pulse" /> Semester Diagnostics
                        </span>
                        <span className="flex items-center gap-1 font-mono text-[9px] text-[#00FFA3]">
                          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#00FFA3]" />
                          STATUS: STABLE // ARCHIVED
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="flex flex-col items-center justify-center rounded-lg border border-white/5 bg-black/20 p-2.5">
                          <span className="font-mono text-[9px] text-[#8080AA] uppercase">IP Semester</span>
                          <span className="mt-1 font-sans text-lg font-black text-white" style={{ color }}>
                            {ips} <span className="text-[10px] font-normal text-[#8080AA]">/ 4.00</span>
                          </span>
                        </div>
                        <div className="flex flex-col items-center justify-center rounded-lg border border-white/5 bg-black/20 p-2.5">
                          <span className="font-mono text-[9px] text-[#8080AA] uppercase">Total SKS</span>
                          <span className="mt-1 font-sans text-lg font-black text-white" style={{ color: colorGlow }}>
                            {totalSks > 0 ? totalSks : semester.materials.length * 3} <span className="text-[10px] font-normal text-[#8080AA]">SKS</span>
                          </span>
                        </div>
                        <div className="flex flex-col items-center justify-center rounded-lg border border-white/5 bg-black/20 p-2.5">
                          <span className="font-mono text-[9px] text-[#8080AA] uppercase">Akademik</span>
                          <span className="mt-1 font-mono text-xs font-bold text-white uppercase" style={{ color }}>
                            {semester.number === "01" && "LOGIC_START"}
                            {semester.number === "02" && "OOP_BOOST"}
                            {semester.number === "03" && "DB_MASTERY"}
                            {semester.number === "04" && "SYS_ARCH"}
                            {semester.number === "05" && "AI_EXPLORE"}
                            {semester.number === "06" && "REAL_SHIP"}
                          </span>
                        </div>
                      </div>

                      {/* Milestone badge achievement note */}
                      <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-white/[0.01] border border-white/5 p-3 text-[11px] leading-relaxed text-[#8080AA] font-light">
                        <span className="text-base select-none">🏆</span>
                        <div>
                          <strong className="text-white font-semibold">Milestone Tercapai: </strong>
                          {semester.number === "01" && "Membangun pondasi logika informatika yang kuat dari CLI hingga dasar pemrograman bahasa C."}
                          {semester.number === "02" && "Menguasai struktur data lanjutan dan arsitektur modular berorientasi objek (OOP) Java."}
                          {semester.number === "03" && "Berhasil merancang database relasional kompleks dan arsitektur server-side yang scalable."}
                          {semester.number === "04" && "Memahami ekosistem rekayasa perangkat lunak modern, diagram UML, dan metodologi Agile."}
                          {semester.number === "05" && "Menerapkan integrasi kecerdasan buatan, data engineering, dan otomatisasi berbasis Python."}
                          {semester.number === "06" && "Meluncurkan produk nyata full-stack komersial yang terintegrasi secara mandiri ke dunia nyata."}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Core topics taught */}
                  <div className="lg:col-span-5">
                    <div className="rounded-xl border border-white/5 bg-[#12121f] p-5 sm:p-6">
                      <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-white">
                        <BookOpen className="h-4.5 w-4.5" style={{ color }} />
                        Materi Inti Perkuliahan
                      </h4>
                      <div className="flex flex-col gap-4">
                        {semester.materials.map((item, idx) => {
                          const MatIcon =
                            (LucideIcons as any)[item.iconName] ||
                            LucideIcons.BookOpen;
                          return (
                            <div
                              key={idx}
                              className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-0 last:pb-0"
                            >
                              <div
                                className="mt-0.5 rounded-lg bg-white/[0.02] border border-white/5 p-2 shrink-0"
                                style={{ color }}
                              >
                                <MatIcon className="h-4 w-4" />
                              </div>
                              <div>
                                <span className="block font-sans text-xs font-semibold text-white">
                                  {item.name}
                                </span>
                                <p className="mt-1 text-[11px] leading-relaxed text-[#8080AA] font-light">
                                  {item.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "courses" && (
                <motion.div
                  key={selectedCourse ? `course-detail-${selectedCourse.name}` : "courses-list"}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {!selectedCourse ? (
                    <>
                      <div className="mb-4 rounded-xl bg-[#12121f]/50 border border-white/5 p-4 text-xs font-mono text-[#8080AA]">
                        💡 Berikut adalah daftar mata kuliah formal pada semester ini. **Klik salah satu mata kuliah** untuk membuka portal pembelajaran interaktif (Silabus &amp; Mini-Kuis)!
                      </div>

                      {courses.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          {courses.map((course, idx) => {
                            const gradeStyle = getGradeColor(course.grade);
                            return (
                              <motion.button
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                onClick={() => handleCourseClick(course)}
                                className="group/course text-left w-full cursor-pointer flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.01] p-4 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.03]"
                                style={{
                                  boxShadow: `0 0 15px rgba(${rgb}, 0)`
                                }}
                                whileHover={{
                                  boxShadow: `0 0 20px rgba(${rgb}, 0.03)`,
                                  y: -2
                                }}
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.02] border border-white/5 text-white/40 transition-colors group-hover/course:text-white"
                                    style={{ color: `${color}cc` }}
                                  >
                                    <GraduationCap className="h-5 w-5" />
                                  </div>
                                  <div>
                                    <span className="block font-sans text-sm font-bold text-white transition-colors group-hover/course:text-white/90">
                                      {course.name}
                                    </span>
                                    <span className="font-mono text-[10px] text-white/30 flex items-center gap-1.5 mt-0.5">
                                      <span>Bobot: {course.sks} SKS</span>
                                      <span>•</span>
                                      <span className="text-[#00E5FF] group-hover/course:underline text-[9px] uppercase tracking-wider font-semibold">Klik untuk Belajar →</span>
                                    </span>
                                  </div>
                                </div>

                                <span
                                  className={`rounded border px-2.5 py-1 font-mono text-xs font-bold ${gradeStyle.bg} ${gradeStyle.text} ${gradeStyle.border} shadow-[0_0_12px_rgba(0,0,0,0.25)]`}
                                >
                                  {course.grade}
                                </span>
                              </motion.button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="rounded-xl border border-dashed border-white/10 py-12 text-center text-xs font-mono text-[#8080AA]">
                          Tidak ada detail mata kuliah formal terdaftar untuk semester ini.
                        </div>
                      )}
                    </>
                  ) : (
                    /* ── HIGH-END FUTURISTIC CYBER HOLOGRAM DARK VIEW ── */
                    <div className="flex flex-col gap-6 rounded-2xl bg-[#0c0c16]/95 text-[#f0f0ff] border border-white/10 p-5 md:p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden animate-shimmer">
                      {/* Immersive floating neon bubble background glows */}
                      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full opacity-[0.14] blur-3xl pointer-events-none animate-float-1" style={{ backgroundColor: color }} />
                      <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full opacity-[0.08] blur-3xl pointer-events-none animate-float-2" style={{ backgroundColor: colorGlow }} />
                      <div className="absolute top-1/2 left-1/3 h-64 w-64 rounded-full opacity-[0.03] bg-cyan-500 blur-3xl pointer-events-none" />

                      {/* Learning Header Panel */}
                      <div className="flex flex-col gap-4 rounded-xl border border-white/5 bg-white/[0.01] p-5 shadow-inner relative overflow-hidden z-10 animate-shimmer">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <button
                            onClick={() => setSelectedCourse(null)}
                            className="group flex self-start cursor-pointer items-center gap-1.5 rounded-md border border-white/5 bg-white/[0.02] px-3.5 py-1.5 font-mono text-[10px] tracking-wider text-[#8080AA] uppercase transition-all hover:border-white/15 hover:bg-white/[0.08] hover:text-white"
                          >
                            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5 icon-rotate-hover" style={{ color }} />
                            Daftar Mata Kuliah
                          </button>

                          <div className="flex items-center gap-3">
                            {/* Pulse System Live Status */}
                            <div className="hidden sm:flex items-center gap-2 rounded-full bg-[#12121f]/80 border border-white/10 px-3.5 py-1 text-[9px] font-mono tracking-wider shadow-[0_0_12px_rgba(0,229,255,0.1)] relative">
                              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#00ffa3]" />
                              <span className="h-1.5 w-1.5 rounded-full bg-[#00ffa3] absolute left-[14px] top-[11px]" />
                              <span className="text-[#8080aa] uppercase">Status:</span>
                              <span className="font-bold text-[#00ffa3]">LEARNING_CORE_ONLINE</span>
                              <span className="text-white/20 select-none">|</span>
                              <span className="text-cyan-400 font-bold animate-pulse">DB_SECURE</span>
                            </div>

                            <span className="rounded bg-white/5 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#8080AA]">
                              {selectedCourse.sks} SKS
                            </span>
                            <span className="rounded bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                              Nilai: {selectedCourse.grade}
                            </span>
                          </div>
                        </div>

                        <div>
                          <span className="font-mono text-[9px] tracking-widest text-[#8080AA] uppercase flex items-center gap-1.5 font-semibold">
                            <BookOpenCheck className="h-3.5 w-3.5 text-cyan-400 icon-pulse-glowing" style={{ color }} /> Interactive Learning Module
                          </span>
                          <h3 className="mt-1.5 font-sans text-2xl font-black text-white sm:text-3xl tracking-tight">
                            {selectedCourse.name}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#8080AA] font-light text-justify">
                            {courseSyllabus[selectedCourse.name]?.description || "Materi pembelajaran komprehensif mencakup teori dasar dan implementasi praktis."}
                          </p>
                        </div>
                      </div>

                      {/* Main Interactive Grid: Left (Syllabus Topics), Right (Interactive Quiz) */}
                      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 z-10 relative">
                        {/* Left Column: 4 Study Topics (Accordion cards) */}
                        <div className="lg:col-span-7 flex flex-col gap-4">
                          <h4 className="flex items-center gap-2 font-mono text-xs tracking-wider text-white/40 uppercase font-bold">
                            <BookIcon className="h-4 w-4 text-cyan-400 icon-rotate-hover" style={{ color }} />
                            Silabus Pembelajaran
                          </h4>

                          <div className="flex flex-col gap-3">
                            {(courseSyllabus[selectedCourse.name]?.topics || [
                              { title: "Pengenalan Dasar", description: "Mempelajari konsep dasar dan fundamental mata kuliah ini.", keyConcept: "Memahami fondasi awal sangat penting untuk materi tingkat lanjut." },
                              { title: "Metodologi & Implementasi", description: "Penerapan teori dasar ke dalam skenario dunia nyata.", keyConcept: "Latihan praktis memperkuat pemahaman teoretis secara logis." },
                              { title: "Studi Kasus & Analisis", description: "Menganalisis studi kasus nyata untuk memecahkan masalah.", keyConcept: "Analisis kritis membantu menemukan efisiensi solusi sistem." },
                              { title: "Evaluasi & Projek Akhir", description: "Mengintegrasikan seluruh materi dalam sebuah solusi akhir.", keyConcept: "Projek akhir membuktikan penguasaan kompetensi secara utuh." }
                            ]).map((topic, index) => {
                              const isExpanded = expandedTopicIdx === index;
                              return (
                                <div
                                  key={index}
                                  className="rounded-xl border border-white/5 bg-[#12121f]/35 overflow-hidden transition-all duration-300 hover:border-white/15 hover:bg-white/[0.02] animate-shimmer"
                                  style={{
                                    borderColor: isExpanded ? `${color}40` : "rgba(255, 255, 255, 0.05)"
                                  }}
                                >
                                  <button
                                    onClick={() => setExpandedTopicIdx(isExpanded ? null : index)}
                                    className="w-full flex items-center justify-between p-4 cursor-pointer text-left focus:outline-none group/topic"
                                  >
                                    <div className="flex items-start gap-3">
                                      <span className="font-mono text-xs font-bold transition-transform duration-300 group-hover/topic:scale-125 group-hover/topic:rotate-12" style={{ color }}>
                                        0{index + 1}
                                      </span>
                                      <div>
                                        <span className="block font-sans text-sm font-bold text-white leading-snug group-hover/topic:text-[#00E5FF] transition-colors">
                                          {topic.title}
                                        </span>
                                        <p className="mt-1 text-xs text-[#8080AA] font-light line-clamp-1">
                                          {topic.description}
                                        </p>
                                      </div>
                                    </div>
                                    <span className="text-[#8080AA] ml-2 shrink-0 group-hover/topic:text-white transition-colors">
                                      {isExpanded ? <ChevronUp className="h-4 w-4 icon-rotate-hover" /> : <ChevronDown className="h-4 w-4 icon-rotate-hover" />}
                                    </span>
                                  </button>

                                  <AnimatePresence initial={false}>
                                    {isExpanded && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.25 }}
                                        className="overflow-hidden border-t border-white/5 bg-black/20"
                                      >
                                        <div className="p-4 flex flex-col gap-3">
                                          <p className="text-xs leading-relaxed text-[#8080AA] text-justify font-light">
                                            {topic.description}
                                          </p>
                                          <div
                                            className="rounded-lg border p-3.5 text-xs font-mono shadow-inner relative overflow-hidden animate-shimmer"
                                            style={{ borderColor: `${color}30`, color: colorGlow, backgroundColor: `${color}06` }}
                                          >
                                            <div className="absolute top-2 right-2 opacity-10">
                                              <Terminal className="h-8 w-8 text-cyan-400 icon-pulse-glowing" />
                                            </div>
                                            <span className="block text-[10px] text-white/30 uppercase tracking-widest font-semibold mb-1 flex items-center gap-1">
                                              <Sparkles className="h-3 w-3 text-cyan-400 icon-pulse-glowing" /> Konsep Kunci / Teori Utama
                                            </span>
                                            <span className="text-[#F0F0FF]/90 font-light leading-relaxed">
                                              {topic.keyConcept}
                                            </span>
                                          </div>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Right Column: Holographic Interactive Quiz Card */}
                        <div className="lg:col-span-5 flex flex-col gap-4">
                          <h4 className="flex items-center gap-2 font-mono text-xs tracking-wider text-white/40 uppercase font-bold">
                            <QuestionIcon className="h-4 w-4 text-cyan-400 icon-rotate-hover" style={{ color: colorGlow }} />
                            Uji Pemahaman (Kuis {currentQuizIdx + 1}/3)
                          </h4>

                          {(() => {
                            const quizzes = courseSyllabus[selectedCourse.name]?.quizzes || [];
                            const activeQuiz = quizzes[currentQuizIdx] || {
                              question: `Apa fokus utama dari mata kuliah ${selectedCourse.name}?`,
                              options: [
                                "Hanya menghafal rumus tanpa pemahaman",
                                "Menguasai konsep teoretis dan penerapan praktisnya",
                                "Menghindari pengerjaan projek akhir",
                                "Membuat sistem tanpa melakukan testing"
                              ],
                              correctIndex: 1,
                              explanation: "Fokus utama setiap kuliah di Informatika adalah menyelaraskan pemahaman teoretis yang matang dengan penerapan praktis yang efisien."
                            };

                            if (quizSubmitted && currentQuizIdx === 2 && selectedAnswer === activeQuiz.correctIndex) {
                              // Render Congratulations Summary Screen
                              return (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.95 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  className="rounded-2xl border border-emerald-500/30 bg-[#0d0d1a]/85 p-6 shadow-[0_0_40px_rgba(16,185,129,0.15)] flex flex-col items-center text-center gap-4 relative overflow-hidden animate-shimmer"
                                >
                                  <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-emerald-400 to-teal-400" />
                                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 shadow-inner animate-bounce">
                                    <LucideIcons.Trophy className="h-7 w-7 text-emerald-400" />
                                  </div>

                                  <div>
                                    <h5 className="font-sans text-base font-black text-white flex items-center justify-center gap-1.5">
                                      Selamat! Pemahaman Sempurna <Sparkles className="h-4 w-4 text-[#00ffa3] icon-pulse-glowing" />
                                    </h5>
                                    <p className="mt-2 text-xs leading-relaxed text-[#8080AA] font-light">
                                      Anda telah berhasil menyelesaikan seluruh **3 kuis pemahaman** untuk mata kuliah **{selectedCourse.name}** dengan hasil memuaskan!
                                    </p>
                                  </div>

                                  <div className="mt-3 flex flex-col gap-2.5 w-full">
                                    <button
                                      onClick={() => setSelectedCourse(null)}
                                      className="group w-full cursor-pointer rounded-lg bg-white py-3 font-sans text-xs font-bold text-[#080810] shadow-md transition-all hover:bg-[#00ffa3] hover:shadow-[0_0_15px_rgba(0,255,163,0.3)] active:scale-95 uppercase tracking-wider flex items-center justify-center gap-2"
                                    >
                                      <GraduationCap className="h-4 w-4 icon-rotate-hover" />
                                      Mata Kuliah Lain
                                    </button>
                                    <button
                                      onClick={() => {
                                        setSelectedAnswer(null);
                                        setQuizSubmitted(false);
                                        setShakingOptionIndex(null);
                                        setCurrentQuizIdx(0);
                                      }}
                                      className="cursor-pointer font-mono text-[10px] font-bold text-[#00E5FF] hover:text-[#00ffa3] py-1.5 uppercase transition-colors"
                                    >
                                      Ulangi Kuis ↺
                                    </button>
                                  </div>
                                </motion.div>
                              );
                            }

                            return (
                              <div
                                className="rounded-2xl border p-5 bg-[#12121f]/40 border-white/5 shadow-lg text-white flex flex-col gap-4 relative transition-all duration-500 overflow-hidden animate-shimmer"
                                style={{
                                  borderColor: quizSubmitted ? "rgba(16, 185, 129, 0.3)" : "rgba(255, 255, 255, 0.05)",
                                  boxShadow: quizSubmitted ? "0 0 25px rgba(16, 185, 129, 0.05)" : "none"
                                }}
                              >
                                {/* Holographic glowing progress bar */}
                                <div className="flex flex-col gap-1.5">
                                  <div className="flex items-center justify-between">
                                    <span className="font-mono text-[9px] tracking-widest text-[#8080AA] uppercase flex items-center gap-1.5 font-bold">
                                      <Sparkles className="h-3.5 w-3.5 text-cyan-400 icon-pulse-glowing" style={{ color: colorGlow }} /> Kuis {currentQuizIdx + 1} dari 3
                                    </span>
                                    <span className="font-mono text-[9px] text-[#40405A]">ID: #{(selectedCourse.name.length * 7 + currentQuizIdx) % 100}</span>
                                  </div>
                                  <div className="h-[4px] w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                                    <div
                                      className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-emerald-400 transition-all duration-500"
                                      style={{
                                        boxShadow: `0 0 10px ${colorGlow}`,
                                        width: `${((currentQuizIdx + (quizSubmitted ? 1 : 0)) / 3) * 100}%`
                                      }}
                                    />
                                  </div>
                                </div>

                                <p className="font-sans text-sm font-bold text-white leading-normal mt-1">
                                  {activeQuiz.question}
                                </p>

                                <div className="flex flex-col gap-2 mt-1">
                                  {activeQuiz.options.map((option, idx) => {
                                    const isSelected = selectedAnswer === idx;
                                    const isCorrect = idx === activeQuiz.correctIndex;
                                    const isShaking = shakingOptionIndex === idx;

                                    let buttonStyle = "border-white/5 bg-[#12121f]/50 text-[#8080aa] hover:border-cyan-400/30 hover:bg-[#1a1a2e]/60 hover:text-white";
                                    let optionIcon = <HelpCircle className="h-3.5 w-3.5 opacity-35 group-hover:opacity-85 group-hover:text-cyan-400 transition-all duration-300 icon-rotate-hover" />;

                                    if (isSelected) {
                                      if (quizSubmitted && isCorrect) {
                                        buttonStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-400 font-bold animate-pulse-glow shadow-[0_0_20px_rgba(16,185,129,0.25)]";
                                        optionIcon = <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 animate-bounce" />;
                                      } else if (!quizSubmitted && isCorrect) {
                                        buttonStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-400 font-bold animate-pulse-glow shadow-[0_0_20px_rgba(16,185,129,0.25)]";
                                        optionIcon = <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 animate-bounce" />;
                                      } else {
                                        buttonStyle = "border-red-500 bg-red-500/10 text-red-400 font-bold shadow-[0_0_20px_rgba(239,68,68,0.25)]";
                                        optionIcon = <AlertCircle className="h-3.5 w-3.5 text-red-400 animate-pulse" />;
                                      }
                                    }

                                    return (
                                      <button
                                        key={idx}
                                        disabled={quizSubmitted}
                                        onClick={() => {
                                          if (isCorrect) {
                                            setSelectedAnswer(idx);
                                            setQuizSubmitted(true);
                                            setShakingOptionIndex(null);
                                          } else {
                                            setSelectedAnswer(idx);
                                            setShakingOptionIndex(idx);
                                            // Reset shake after 400ms
                                            setTimeout(() => {
                                              setShakingOptionIndex(null);
                                            }, 400);
                                          }
                                        }}
                                        className={`group option-btn w-full cursor-pointer text-left rounded-xl border p-3.5 font-sans text-xs leading-normal transition-all duration-200 outline-none focus:outline-none hover:scale-[1.01] active:scale-[0.99] ${buttonStyle} ${isShaking ? "animate-shake" : ""
                                          }`}
                                        style={{ color: isSelected ? undefined : `${color}cc` }}
                                      >
                                        <div className="flex items-start justify-between gap-2.5">
                                          <div className="flex items-start gap-2.5">
                                            <span className="font-mono opacity-40 select-none font-bold">
                                              {String.fromCharCode(65 + idx)}.
                                            </span>
                                            <span className="text-white/95 group-hover:text-white transition-colors">{option}</span>
                                          </div>
                                          <div className="shrink-0 pt-0.5">
                                            {optionIcon}
                                          </div>
                                        </div>
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* Answers evaluation state */}
                                <AnimatePresence>
                                  {quizSubmitted && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="mt-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col gap-2.5 shadow-inner">
                                        <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-emerald-400 uppercase">
                                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 animate-pulse" /> Jawaban Benar! 🎉
                                        </span>
                                        <p className="text-xs leading-relaxed text-[#8080aa] font-light text-justify">
                                          {activeQuiz.explanation}
                                        </p>

                                        {/* Continue Navigation Button */}
                                        {currentQuizIdx < 2 && (
                                          <button
                                            onClick={() => {
                                              setCurrentQuizIdx(prev => prev + 1);
                                              setSelectedAnswer(null);
                                              setQuizSubmitted(false);
                                              setShakingOptionIndex(null);
                                            }}
                                            className="group mt-3 flex items-center justify-center gap-1.5 cursor-pointer rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 font-sans text-xs font-bold text-white shadow-lg shadow-indigo-500/30 transition-all hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/50 active:scale-95 self-end uppercase tracking-wider"
                                          >
                                            Pertanyaan Selanjutnya <ArrowRight className="h-4 w-4 icon-rotate-hover" />
                                          </button>
                                        )}
                                      </div>
                                    </motion.div>
                                  )}

                                  {!quizSubmitted && selectedAnswer !== null && shakingOptionIndex !== null && (
                                    <motion.div
                                      initial={{ opacity: 0, y: -5 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="flex items-center gap-1.5 font-mono text-[10px] text-red-400 uppercase bg-red-500/5 border border-red-500/20 p-2.5 rounded-xl shadow-sm"
                                    >
                                      <AlertCircle className="h-4 w-4 shrink-0 text-red-500 animate-pulse" /> Jawaban Kurang Tepat! Silakan coba lagi.
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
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
                  key="projects-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                >
                  {/* Left Column: Project list */}
                  <div className="lg:col-span-6 flex flex-col gap-4">
                    <h4 className="flex items-center gap-2 font-mono text-xs tracking-wider text-white/50 uppercase">
                      <Award className="h-4 w-4" style={{ color }} />
                      Daftar Proyek &amp; Tugas
                    </h4>

                    <div className="flex flex-col gap-3.5">
                      {currentProjects.map((proj, idx) => {
                        const isActive = activeProject && activeProject.name === proj.name;
                        return (
                          <button
                            key={proj.name}
                            onClick={() => {
                              setSelectedProject(proj);
                              setPosterTab("final"); // Reset poster view tab when changing project
                              setPosterSide("front"); // Reset poster side when changing project
                            }}
                            className={`group/proj text-left w-full cursor-pointer rounded-xl border p-4.5 transition-all duration-300 ${isActive
                                ? "bg-[#12121f]/90 border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.02)]"
                                : "border-white/5 bg-[#12121f]/35 hover:border-white/10 hover:bg-white/[0.02]"
                              }`}
                            style={{
                              borderColor: isActive ? color : undefined,
                            }}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.02] border border-white/5 text-xs transition-colors"
                                style={{ color: isActive ? color : "#8080AA" }}
                              >
                                {proj.videoUrl ? (
                                  <LucideIcons.Video className="h-4.5 w-4.5" />
                                ) : proj.backImage ? (
                                  <LucideIcons.PenTool className="h-4.5 w-4.5" />
                                ) : proj.workspaceImage ? (
                                  <LucideIcons.Layout className="h-4.5 w-4.5" />
                                ) : proj.downloadUrl ? (
                                  <LucideIcons.FileDown className="h-4.5 w-4.5" />
                                ) : proj.projectUrl ? (
                                  <LucideIcons.Globe className="h-4.5 w-4.5" />
                                ) : (
                                  <LucideIcons.Terminal className="h-4.5 w-4.5" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h5 className="font-sans text-sm font-bold text-white transition-colors group-hover/proj:text-white/90">
                                  {proj.name}
                                </h5>
                                <p className="mt-1 text-[11px] leading-relaxed font-light text-[#8080AA] line-clamp-2">
                                  {proj.description}
                                </p>
                                {proj.tags && proj.tags.length > 0 && (
                                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                                    {proj.tags.map((t) => (
                                      <span
                                        key={t}
                                        className="rounded-[3px] border border-white/5 bg-black/40 px-1.5 py-0.5 font-mono text-[9px] text-[#8080AA]"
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

                  {/* Right Column: Premium Image attachments / Interactive Media Center */}
                  <div className="lg:col-span-6 flex flex-col gap-4">
                    <h4 className="flex items-center gap-2 font-mono text-xs tracking-wider text-white/50 uppercase">
                      <LucideIcons.MonitorPlay className="h-4 w-4 text-[#00E5FF]" />
                      Interactive Media Center
                    </h4>

                    {activeProject ? (
                      <div className="rounded-xl border border-white/5 bg-[#12121f]/20 p-4.5 flex flex-col gap-4 shadow-lg">
                        {/* Interactive Viewer Header */}
                        <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                          <span className="font-mono text-[10px] tracking-wider text-white/50 uppercase flex items-center gap-1.5 font-bold">
                            <LucideIcons.Cpu className="h-3.5 w-3.5" style={{ color }} /> Screen: {activeProject.name}
                          </span>
                          <span className="font-mono text-[9px] text-[#8080AA] uppercase">
                            // Mode: {activeProject.videoUrl ? "VIDEO_FEED" : activeProject.backImage ? "DUAL_SIDE" : activeProject.workspaceImage ? "SPLIT_VIEW" : activeProject.downloadUrl ? "DOWNLOAD_MODE" : activeProject.projectUrl ? "WEB_VIEW" : "STATIC_IMG"}
                          </span>
                        </div>

                        {/* Media Rendering Area */}
                        {activeProject.videoUrl ? (
                          /* Video Viewer */
                          <div className="flex flex-col gap-3">
                            {/* Video Selection Tabs if videoUrl2 exists */}
                            {activeProject.videoUrl2 && (
                              <div className="flex rounded-lg bg-black/40 p-1 border border-white/5">
                                <button
                                  onClick={() => setPosterSide("front")}
                                  className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterSide === "front"
                                      ? "bg-white text-[#080810]"
                                      : "text-[#8080AA] hover:text-white"
                                    }`}
                                >
                                  <LucideIcons.Video className="h-3.5 w-3.5" /> Animasi 1
                                </button>
                                <button
                                  onClick={() => setPosterSide("back")}
                                  className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterSide === "back"
                                      ? "bg-white text-[#080810]"
                                      : "text-[#8080AA] hover:text-white"
                                    }`}
                                >
                                  <LucideIcons.Video className="h-3.5 w-3.5" /> Animasi 2
                                </button>
                              </div>
                            )}

                            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black aspect-[16/9] shadow-inner flex items-center justify-center">
                              {activeProject.videoUrl?.includes("drive.google.com") ? (
                                <iframe
                                  src={activeProject.videoUrl.replace("/view?usp=drive_link", "/preview").replace("/view", "/preview")}
                                  className="h-full w-full rounded-lg border-0"
                                  allow="autoplay"
                                  title={`Preview ${activeProject.name}`}
                                />
                              ) : (
                                <video
                                  key={posterSide === "front" ? activeProject.videoUrl : activeProject.videoUrl2}
                                  src={posterSide === "front" ? activeProject.videoUrl : activeProject.videoUrl2}
                                  poster={activeProject.image}
                                  controls
                                  className="h-full w-full object-contain"
                                  style={{ outline: "none" }}
                                />
                              )}
                            </div>

                            <div className="rounded-lg bg-white/[0.01] border border-white/5 p-3.5 font-mono text-[10px] leading-relaxed text-[#8080AA]">
                              <span className="block text-white font-semibold mb-1 flex items-center gap-1.5">
                                <LucideIcons.FileVideo className="h-3.5 w-3.5 text-cyan-400" /> Spesifikasi Media Video
                              </span>
                              <div className="flex flex-col gap-1.5 text-[9px] mt-1 text-[#8080AA]/80">
                                <div>Format File: <span className="text-white">MP4</span></div>
                                <div>Resolusi: <span className="text-white">HD / 1080p </span></div>
                              </div>
                            </div>
                          </div>
                        ) : activeProject.backImage ? (
                          /* Adobe Illustrator Poster with Front/Back toggle */
                          <div className="flex flex-col gap-3">
                            {/* Front / Back Selection Tabs */}
                            <div className="flex rounded-lg bg-black/40 p-1 border border-white/5">
                              <button
                                onClick={() => setPosterSide("front")}
                                className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterSide === "front"
                                    ? "bg-white text-[#080810]"
                                    : "text-[#8080AA] hover:text-white"
                                  }`}
                              >
                                <LucideIcons.FileImage className="h-3.5 w-3.5" /> Sisi Depan
                              </button>
                              <button
                                onClick={() => setPosterSide("back")}
                                className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterSide === "back"
                                    ? "bg-white text-[#080810]"
                                    : "text-[#8080AA] hover:text-white"
                                  }`}
                              >
                                <LucideIcons.RotateCcw className="h-3.5 w-3.5" /> Sisi Belakang
                              </button>
                            </div>

                            {/* Display front or back */}
                            <div
                              className="group/viewer relative overflow-hidden rounded-xl border border-white/10 bg-black cursor-pointer aspect-[16/9] flex items-center justify-center shadow-2xl"
                              onClick={() => setZoomedImage({
                                url: posterSide === "front" ? activeProject.image! : activeProject.backImage!,
                                caption: posterSide === "front" ? "Sisi Depan — Desain Gift Voucher F45 (Adobe Illustrator)" : "Sisi Belakang — Desain Gift Voucher F45 (Adobe Illustrator)"
                              })}
                              title="Klik untuk memperbesar gambar"
                            >
                              <img
                                src={posterSide === "front" ? activeProject.image : activeProject.backImage}
                                alt={`${activeProject.name} — ${posterSide === "front" ? "Depan" : "Belakang"}`}
                                className="h-full w-full object-contain scale-100 transition-transform duration-500 hover:scale-[1.02]"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                                <span className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-white opacity-0 transition-opacity duration-300 group-hover/viewer:opacity-100">
                                  <ZoomIn className="h-4.5 w-4.5" />
                                </span>
                                <p className="font-mono text-[10px] text-white flex items-center gap-1.5 font-bold">
                                  <Sparkles className="h-3 w-3 text-[#00E5FF] animate-pulse" />
                                  {posterSide === "front" ? "Tampilan Sisi Depan Gift Voucher" : "Tampilan Sisi Belakang Gift Voucher"}
                                </p>
                              </div>
                            </div>

                            <div className="rounded-lg bg-[#12121f]/50 border border-white/5 p-3.5 text-xs text-[#8080AA] font-light leading-relaxed text-justify">
                              {posterSide === "front" ? (
                                <p>
                                  🎨 <strong>Sisi Depan</strong>: Desain Gift Voucher F45 Training menampilkan visual dinamis dengan foto aksi olahraga, branding logo F45, promo "FREE 2 WEEK PASS", dan detail program seperti 10 Different Exercise, 15 Second of Rest, dan 45 Second of Workout. Disusun dengan layout profesional menggunakan Adobe Illustrator.
                                </p>
                              ) : (
                                <p>
                                  🔄 <strong>Sisi Belakang</strong>: Tampilan sisi belakang Gift Voucher dengan tata letak alternatif yang tetap konsisten dalam brand identity F45. Menampilkan komposisi visual dan tipografi yang berbeda namun harmonis dengan sisi depan.
                                </p>
                              )}
                            </div>
                          </div>
                        ) : activeProject.workspaceImage ? (
                          /* Poster Viewer with Double View toggle tabs */
                          <div className="flex flex-col gap-3">
                            {/* View Selection Tabs */}
                            <div className="flex rounded-lg bg-black/40 p-1 border border-white/5">
                              <button
                                onClick={() => setPosterTab("final")}
                                className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterTab === "final"
                                    ? "bg-white text-[#080810]"
                                    : "text-[#8080AA] hover:text-white"
                                  }`}
                              >
                                <LucideIcons.FileImage className="h-3.5 w-3.5" /> Hasil Akhir (JPG)
                              </button>
                              <button
                                onClick={() => setPosterTab("workspace")}
                                className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterTab === "workspace"
                                    ? "bg-white text-[#080810]"
                                    : "text-[#8080AA] hover:text-white"
                                  }`}
                              >
                                <LucideIcons.Sliders className="h-3.5 w-3.5" /> Workspace (PPT)
                              </button>
                            </div>

                            {/* Display selected image */}
                            <div
                              className="group/viewer relative overflow-hidden rounded-xl border border-white/10 bg-black cursor-pointer aspect-[3/4] flex items-center justify-center shadow-2xl"
                              onClick={() => setZoomedImage({
                                url: posterTab === "final" ? activeProject.image! : activeProject.workspaceImage!,
                                caption: posterTab === "final" ? "Hasil Akhir Desain Poster Match Day (Format JPG)" : "Workspace Editing Desain Poster di Microsoft PowerPoint"
                              })}
                              title="Klik untuk memperbesar gambar"
                            >
                              <img
                                src={posterTab === "final" ? activeProject.image : activeProject.workspaceImage}
                                alt={activeProject.name}
                                className="h-full w-full object-contain scale-100 transition-transform duration-500 hover:scale-[1.02]"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                                <span className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-white opacity-0 transition-opacity duration-300 group-hover/viewer:opacity-100">
                                  <ZoomIn className="h-4.5 w-4.5" />
                                </span>
                                <p className="font-mono text-[10px] text-white flex items-center gap-1.5 font-bold">
                                  <Sparkles className="h-3 w-3 text-[#00E5FF] animate-pulse" />
                                  {posterTab === "final" ? "Tampilan Hasil Desain Akhir (Ekspor JPG)" : "Proses Desain & Editing di PowerPoint (Workspace)"}
                                </p>
                              </div>
                            </div>

                            <div className="rounded-lg bg-[#12121f]/50 border border-white/5 p-3.5 text-xs text-[#8080AA] font-light leading-relaxed text-justify">
                              {posterTab === "final" ? (
                                <p>
                                  🇮🇩 🆚 🇹🇭 <strong>Hasil Akhir Poster Match Day</strong>: Poster bertema pertandingan sepak bola Indonesia vs Thailand. Dibuat menggunakan kombinasi aset cutout pemain sepak bola, perpaduan warna yang solid, efek bayangan, serta layout modern bertuliskan 'Match Day' secara vertikal. Semuanya disusun dan diedit secara penuh di Microsoft PowerPoint, lalu diekspor sebagai file JPG berkualitas tinggi.
                                </p>
                              ) : (
                                <p>
                                  💻 <strong>Proses Desain di PPT</strong>: Screenshot di atas menunjukkan tampilan antarmuka saat proses editing poster di Microsoft PowerPoint. Layouting dilakukan secara manual menggunakan fitur <em>remove background</em> gambar bawaan PPT, penggabungan elemen shape, pengaturan font teks, hingga overlay background bertema tekstur semen/grunge.
                                </p>
                              )}
                            </div>
                          </div>
                        ) : activeProject.downloadUrl ? (
                          /* PDF / File Downloader and Previewer */
                          <div className="flex flex-col gap-3 animate-shimmer">
                            {/* Document Switcher if downloadUrl2 exists */}
                            {activeProject.downloadUrl2 && (
                              <div className="flex rounded-lg bg-black/40 p-1 border border-white/5">
                                <button
                                  onClick={() => setPosterSide("front")}
                                  className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterSide === "front"
                                      ? "bg-white text-[#080810]"
                                      : "text-[#8080AA] hover:text-white"
                                    }`}
                                >
                                  <LucideIcons.FileText className="h-3.5 w-3.5" /> Bagian 1 (UTS)
                                </button>
                                <button
                                  onClick={() => setPosterSide("back")}
                                  className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterSide === "back"
                                      ? "bg-white text-[#080810]"
                                      : "text-[#8080AA] hover:text-white"
                                    }`}
                                >
                                  <LucideIcons.FileText className="h-3.5 w-3.5" /> Bagian 2 (UAS)
                                </button>
                              </div>
                            )}

                            {/* View mode toggle: Preview vs File Info */}
                            <div className="flex rounded-lg bg-black/40 p-1 border border-white/5">
                              <button
                                onClick={() => setPosterTab("final")}
                                className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterTab === "final"
                                    ? "bg-white text-[#080810]"
                                    : "text-[#8080AA] hover:text-white"
                                  }`}
                              >
                                <LucideIcons.Eye className="h-3.5 w-3.5" /> PDF Preview
                              </button>
                              <button
                                onClick={() => setPosterTab("workspace")}
                                className={`flex-1 flex justify-center items-center gap-1.5 py-1.5 font-mono text-[10px] uppercase font-semibold transition-all rounded cursor-pointer ${posterTab === "workspace"
                                    ? "bg-white text-[#080810]"
                                    : "text-[#8080AA] hover:text-white"
                                  }`}
                              >
                                <LucideIcons.Info className="h-3.5 w-3.5" /> Informasi File
                              </button>
                            </div>

                            {posterTab === "final" ? (
                              /* Embedded PDF Frame */
                              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#080810] aspect-[16/10] shadow-inner flex items-center justify-center">
                                <iframe
                                  key={posterSide === "front" ? activeProject.downloadUrl : activeProject.downloadUrl2}
                                  src={`${posterSide === "front" ? activeProject.downloadUrl : activeProject.downloadUrl2}#toolbar=0&navpanes=0`}
                                  className="h-full w-full rounded-lg border-0"
                                  title={`Preview ${activeProject.name}`}
                                />
                              </div>
                            ) : (
                              /* File Info and Download details */
                              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/40 p-6 flex flex-col items-center justify-center text-center gap-4 aspect-[16/10] shadow-inner">
                                {/* Floating glow behind file icon */}
                                <div 
                                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full opacity-[0.1] blur-2xl pointer-events-none" 
                                  style={{ backgroundColor: color }} 
                                />
                                
                                <div 
                                  className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/[0.02] border border-white/5 transition-colors shadow-inner" 
                                  style={{ color }}
                                >
                                  <LucideIcons.FileText className="h-10 w-10 text-cyan-400" style={{ color }} />
                                </div>
                                <div className="z-10">
                                  <h5 className="font-sans text-sm font-bold text-white max-w-[280px] mx-auto line-clamp-2">
                                    {activeProject.name} {activeProject.downloadUrl2 ? (posterSide === "front" ? "— Bagian 1 (UTS)" : "— Bagian 2 (UAS)") : ""}
                                  </h5>
                                  <p className="mt-1 font-mono text-[10px] text-[#8080AA] uppercase">
                                    Format: PDF • Ukuran: {
                                      posterSide === "front"
                                        ? (activeProject.downloadUrl?.includes("imk1") ? "601 KB" : activeProject.downloadUrl?.includes("pbo") ? "405 KB" : activeProject.downloadUrl?.includes("numerik") ? "1.1 MB" : "178 KB")
                                        : (activeProject.downloadUrl2?.includes("imk2") ? "292 KB" : "405 KB")
                                    }
                                  </p>
                                </div>

                                <div className="z-10 rounded border border-white/5 bg-black/40 px-3 py-1.5 font-mono text-[9px] text-[#8080AA] max-w-[280px] truncate">
                                  Path: {posterSide === "front" ? activeProject.downloadUrl : activeProject.downloadUrl2}
                                </div>
                              </div>
                            )}

                            {/* Download Action Row */}
                            <div className="flex gap-2">
                              <a
                                href={posterSide === "front" ? activeProject.downloadUrl : activeProject.downloadUrl2}
                                download
                                className="flex-1 group cursor-pointer rounded-lg bg-white py-3 font-sans text-xs font-bold text-[#080810] shadow-md transition-all hover:bg-[#00ffa3] hover:shadow-[0_0_15px_rgba(0,255,163,0.3)] active:scale-95 uppercase tracking-wider flex items-center justify-center gap-2"
                              >
                                <LucideIcons.Download className="h-4 w-4 icon-rotate-hover" />
                                Unduh PDF
                              </a>
                              <button
                                onClick={() => {
                                  const targetUrl = posterSide === "front" ? activeProject.downloadUrl : activeProject.downloadUrl2;
                                  const fullUrl = window.location.origin + targetUrl;
                                  navigator.clipboard.writeText(fullUrl);
                                  setCopiedPath(true);
                                  setTimeout(() => setCopiedPath(false), 2000);
                                }}
                                className="px-4 cursor-pointer rounded-lg bg-white/[0.02] border border-white/5 font-mono text-[10px] font-bold text-[#8080AA] hover:text-white hover:border-[#ffffff]/15 transition-all flex items-center justify-center gap-1.5"
                              >
                                {copiedPath ? (
                                  <>
                                    <LucideIcons.Check className="h-3.5 w-3.5 text-emerald-400" />
                                    Tersalin
                                  </>
                                ) : (
                                  <>
                                    <LucideIcons.Copy className="h-3.5 w-3.5" />
                                    Salin Link
                                  </>
                                )}
                              </button>
                            </div>

                            <div className="rounded-lg bg-[#12121f]/50 border border-white/5 p-3.5 text-xs text-[#8080AA] font-light leading-relaxed text-justify">
                              Dokumen akademik berupa {activeProject.name} ini dikonversi dari file format Word (.docx) ke file format PDF (.pdf) untuk mempermudah distribusi dan visualisasi portofolio.
                            </div>
                          </div>
                        ) : activeProject.projectUrl ? (
                          /* Web Project Viewer */
                          <div className="flex flex-col gap-3 animate-shimmer">
                            {/* Browser Mockup Container */}
                            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#080810] aspect-[16/10] shadow-inner flex flex-col">
                              {/* Browser Title Bar */}
                              <div className="flex items-center gap-2 bg-[#12121f] px-4 py-2.5 border-b border-white/5">
                                <div className="flex gap-1.5">
                                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                                </div>
                                <div className="flex-1 max-w-[400px] mx-auto bg-black/40 border border-white/5 rounded px-3 py-1 font-mono text-[9px] text-[#8080AA] truncate flex items-center justify-center gap-1.5 select-all">
                                  <LucideIcons.Globe className="h-3 w-3 text-cyan-400" style={{ color }} /> {activeProject.projectUrl}
                                </div>
                              </div>

                              {/* Website Image or Cyberpunk placeholder */}
                              <div className="flex-1 relative overflow-hidden flex items-center justify-center p-6 bg-black/20">
                                {activeProject.image ? (
                                  <img
                                    src={activeProject.image}
                                    alt={activeProject.name}
                                    className="absolute inset-0 w-full h-full object-cover opacity-25 filter blur-xs"
                                  />
                                ) : null}

                                <div className="z-10 flex flex-col items-center text-center gap-4 max-w-sm">
                                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/[0.02] border border-white/5 text-[#00E5FF] shadow-inner" style={{ color }}>
                                    <LucideIcons.Globe className="h-8 w-8 text-cyan-400" style={{ color }} />
                                  </div>
                                  <div>
                                    <h5 className="font-sans text-sm font-bold text-white">
                                      {activeProject.name}
                                    </h5>
                                    <p className="mt-2 text-xs leading-relaxed text-[#8080AA] font-light">
                                      Proyek berbasis web interaktif. Klik tombol di bawah untuk membuka dan berinteraksi langsung dengan aplikasi web yang dihosting secara online.
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* CTA Action Row */}
                            <div className="flex gap-2">
                              <a
                                href={activeProject.projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 group cursor-pointer rounded-lg bg-white py-3 font-sans text-xs font-bold text-[#080810] shadow-md transition-all hover:bg-[#00ffa3] hover:shadow-[0_0_15px_rgba(0,255,163,0.3)] active:scale-95 uppercase tracking-wider flex items-center justify-center gap-2"
                              >
                                <LucideIcons.ExternalLink className="h-4 w-4 icon-rotate-hover" />
                                Kunjungi Website Live
                              </a>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(activeProject.projectUrl!);
                                  setCopiedPath(true);
                                  setTimeout(() => setCopiedPath(false), 2000);
                                }}
                                className="px-4 cursor-pointer rounded-lg bg-white/[0.02] border border-white/5 font-mono text-[10px] font-bold text-[#8080AA] hover:text-white hover:border-[#ffffff]/15 transition-all flex items-center justify-center gap-1.5"
                              >
                                {copiedPath ? (
                                  <>
                                    <LucideIcons.Check className="h-3.5 w-3.5 text-emerald-400" />
                                    Tersalin
                                  </>
                                ) : (
                                  <>
                                    <LucideIcons.Copy className="h-3.5 w-3.5" />
                                    Salin Link
                                  </>
                                )}
                              </button>
                            </div>

                            <div className="rounded-lg bg-[#12121f]/50 border border-white/5 p-3.5 text-xs text-[#8080AA] font-light leading-relaxed text-justify">
                              Sistem ini dideploy dan dihosting secara publik menggunakan platform cloud serverless (seperti GitHub Pages atau Vercel) untuk memastikan aksesibilitas instan.
                            </div>
                          </div>
                        ) : (
                          /* General Image Viewer */
                          <div className="flex flex-col gap-3">
                            {activeProject.image && (
                              <div
                                className="group/viewer relative overflow-hidden rounded-xl border border-white/10 bg-black cursor-pointer aspect-[16/10] flex items-center justify-center shadow-2xl"
                                onClick={() => setZoomedImage({
                                  url: activeProject.image!,
                                  caption: activeProject.name
                                })}
                                title="Klik untuk memperbesar gambar"
                              >
                                <img
                                  src={activeProject.image}
                                  alt={activeProject.name}
                                  className="h-full w-full object-contain scale-100 transition-transform duration-500 hover:scale-[1.02]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                                  <span className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-white opacity-0 transition-opacity duration-300 group-hover/viewer:opacity-100">
                                    <ZoomIn className="h-4.5 w-4.5" />
                                  </span>
                                  <p className="font-mono text-[10px] text-white flex items-center gap-1.5 font-bold">
                                    <Sparkles className="h-3 w-3 text-[#00E5FF] animate-pulse" />
                                    Dokumentasi Antarmuka Sistem
                                  </p>
                                </div>
                              </div>
                            )}
                            <div className="rounded-lg bg-[#12121f]/50 border border-white/5 p-3.5 text-xs text-[#8080AA] font-light leading-relaxed text-justify">
                              Dokumentasi visual antarmuka proyek dan hasil implementasi tugas untuk semester ini.
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="rounded-xl border border-dashed border-white/10 py-16 text-center text-xs font-mono text-[#8080AA]">
                        Pilih proyek untuk melihat visualisasi media.
                      </div>
                    )}
                  </div>
                </motion.div>
              )}


            </AnimatePresence>

            {/* Bottom Actions footer with prev/next navigation */}
            {(() => {
              const currentIndex = semesters.findIndex((s) => s.id === semester.id);
              const prevSemester = currentIndex > 0 ? semesters[currentIndex - 1] : null;
              const nextSemester = currentIndex < semesters.length - 1 ? semesters[currentIndex + 1] : null;

              return (
                <div className="mt-12 flex flex-col gap-6 border-t border-white/5 pt-6">
                  <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                    {/* Previous Button */}
                    <div className="flex-1 text-left">
                      {prevSemester ? (
                        <button
                          onClick={() => {
                            onNavigate(prevSemester);
                            setActiveTab("journal"); // Reset tab to journal
                          }}
                          className="group flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-white/5 bg-white/[0.01] p-3 text-left transition-all hover:border-white/10 hover:bg-white/[0.04] sm:w-auto"
                        >
                          <ArrowLeft className="h-4 w-4 shrink-0 text-[#8080AA] transition-transform group-hover:-translate-x-1" style={{ color }} />
                          <div>
                            <span className="block font-mono text-[9px] tracking-wider text-white/30 uppercase">Kembali</span>
                            <span className="block font-sans text-xs font-bold text-white/80 group-hover:text-white line-clamp-1">
                              S{prevSemester.number}: {prevSemester.title}
                            </span>
                          </div>
                        </button>
                      ) : (
                        <div className="h-1" />
                      )}
                    </div>

                    {/* Tutup Button */}
                    <button
                      onClick={onClose}
                      className="cursor-pointer rounded-lg bg-white px-8 py-3 text-center font-sans text-xs font-bold tracking-wider text-[#080810] uppercase transition-all hover:bg-[#00E5FF] active:scale-95"
                    >
                      Tutup Jurnal Detail
                    </button>

                    {/* Next Button */}
                    <div className="flex-1 text-right flex justify-end">
                      {nextSemester ? (
                        <button
                          onClick={() => {
                            onNavigate(nextSemester);
                            setActiveTab("journal"); // Reset tab to journal
                          }}
                          className="group flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-white/5 bg-white/[0.01] p-3 text-right transition-all hover:border-white/10 hover:bg-white/[0.04] sm:w-auto"
                        >
                          <div className="text-right">
                            <span className="block font-mono text-[9px] tracking-wider text-white/30 uppercase">Lanjut</span>
                            <span className="block font-sans text-xs font-bold text-white/80 group-hover:text-white line-clamp-1">
                              S{nextSemester.number}: {nextSemester.title}
                            </span>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#8080AA] transition-transform group-hover:translate-x-1" style={{ color: colorGlow }} />
                        </button>
                      ) : (
                        <div className="h-1" />
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] text-white/20 uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#00FFA3]" />
                    Verifikasi Integritas Data Portfolio
                  </div>
                </div>
              );
            })()}
          </div>
        </motion.div>
      </motion.div>

      {/* LIGHTBOX OVERLAY VIEWER */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex cursor-pointer flex-col items-center justify-center bg-black/98 p-4 backdrop-blur-lg"
            onClick={() => setZoomedImage(null)}
          >
            <button
              className="absolute top-6 right-6 cursor-pointer rounded-full border border-white/10 bg-white/5 p-3 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              onClick={() => setZoomedImage(null)}
            >
              <X className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -10 }}
              transition={{ type: "spring", damping: 25 }}
              className="flex w-full max-w-4xl flex-col items-center gap-4 px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={zoomedImage.url}
                alt={zoomedImage.caption}
                className="max-h-[75vh] max-w-full rounded-xl border border-white/10 object-contain shadow-[0_0_80px_rgba(0,0,0,0.9)]"
              />
              <p className="max-w-xl rounded-lg border border-white/5 bg-white/[0.02] px-5 py-3 text-center font-mono text-xs text-[#8080AA] shadow-lg">
                {zoomedImage.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
