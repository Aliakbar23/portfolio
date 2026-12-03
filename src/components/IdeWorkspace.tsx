import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileDown,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  PenTool,
  RotateCcw,
  Search,
  Terminal,
  Video,
  X,
} from "lucide-react";
import { Course, Project, Semester } from "../types";
import { courseSyllabus } from "../courseSyllabus";
import {
  WORKSPACE_FILTERS,
  WorkspaceFilterId,
  assetUrl,
  matchesCourseFilter,
  matchesProjectFilter,
} from "../utils/assets";

export type WorkspaceMode = "projects" | "courses";

interface ProjectItem {
  semester: Semester;
  project: Project;
  modeLabel: string;
}

interface CourseItem {
  semester: Semester;
  course: Course;
  topicCount: number;
  quizCount: number;
  description: string;
}

interface IdeWorkspaceProps {
  semesters: Semester[];
  mode: WorkspaceMode;
  onModeChange: (mode: WorkspaceMode) => void;
  selectedFilter: WorkspaceFilterId;
  onFilterChange: (filter: WorkspaceFilterId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenProject: (semester: Semester, project: Project) => void;
  onOpenCourse: (semester: Semester, course: Course) => void;
}

function getFilterIcon(id: WorkspaceFilterId) {
  switch (id) {
    case "Semua":
      return <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "Web Dev":
      return <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "AI & Python":
      return <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "Database":
      return <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "Algoritma & OOP":
      return <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

function getProjectMode(project: Project): string {
  if (project.videoUrl) return "VIDEO";
  if (project.backImage) return "DUAL-SIDE";
  if (project.workspaceImage) return "SPLIT-VIEW";
  if (project.downloadUrl) return "PDF";
  if (project.projectUrl) return "WEB LIVE";
  return "GALERI";
}

function getProjectIcon(project: Project) {
  if (project.videoUrl) return <Video className="h-4 w-4 shrink-0 text-candy-cyan" aria-hidden="true" />;
  if (project.backImage) return <PenTool className="h-4 w-4 shrink-0 text-candy-pink" aria-hidden="true" />;
  if (project.workspaceImage) return <Layout className="h-4 w-4 shrink-0 text-candy-cyan" aria-hidden="true" />;
  if (project.downloadUrl) return <FileDown className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />;
  if (project.projectUrl) return <Globe className="h-4 w-4 shrink-0 text-candy-lime" aria-hidden="true" />;
  return <Terminal className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />;
}

export default function IdeWorkspace({
  semesters,
  mode,
  onModeChange,
  selectedFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  onOpenProject,
  onOpenCourse,
}: IdeWorkspaceProps) {
  const allProjects = useMemo<ProjectItem[]>(() => {
    return semesters.flatMap((semester) =>
      semester.projects.map((project) => ({
        semester,
        project,
        modeLabel: getProjectMode(project),
      }))
    );
  }, [semesters]);

  const allCourses = useMemo<CourseItem[]>(() => {
    return semesters.flatMap((semester) =>
      (semester.courses || []).map((course) => {
        const syllabus = courseSyllabus[course.name];
        return {
          semester,
          course,
          topicCount: syllabus?.topics?.length ?? 4,
          quizCount: syllabus?.quizzes?.length ?? 3,
          description:
            syllabus?.description ||
            course.description ||
            "Silabus pembelajaran dan uji pemahaman interaktif.",
        };
      })
    );
  }, [semesters]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProjects.filter(({ semester, project }) => {
      const filterOk = matchesProjectFilter(
        `${project.name} ${project.description}`,
        project.tags,
        semester,
        selectedFilter
      );
      if (!filterOk) return false;
      if (!q) return true;

      return (
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        semester.title.toLowerCase().includes(q) ||
        `semester ${semester.number}`.includes(q) ||
        (project.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allProjects, selectedFilter, searchQuery]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCourses.filter(({ semester, course, description }) => {
      const filterOk = matchesCourseFilter(
        course.name,
        description,
        semester,
        selectedFilter
      );
      if (!filterOk) return false;
      if (!q) return true;

      return (
        course.name.toLowerCase().includes(q) ||
        description.toLowerCase().includes(q) ||
        semester.title.toLowerCase().includes(q) ||
        `semester ${semester.number}`.includes(q) ||
        semester.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allCourses, selectedFilter, searchQuery]);

  const [selectedProjectKey, setSelectedProjectKey] = useState<string>("");
  const [selectedCourseKey, setSelectedCourseKey] = useState<string>("");

  useEffect(() => {
    if (
      filteredProjects.length > 0 &&
      !filteredProjects.some(
        (item) => `${item.semester.id}::${item.project.name}` === selectedProjectKey
      )
    ) {
      setSelectedProjectKey(
        `${filteredProjects[0].semester.id}::${filteredProjects[0].project.name}`
      );
    }
  }, [filteredProjects, selectedProjectKey]);

  useEffect(() => {
    if (
      filteredCourses.length > 0 &&
      !filteredCourses.some(
        (item) => `${item.semester.id}::${item.course.name}` === selectedCourseKey
      )
    ) {
      setSelectedCourseKey(
        `${filteredCourses[0].semester.id}::${filteredCourses[0].course.name}`
      );
    }
  }, [filteredCourses, selectedCourseKey]);

  const activeProjectItem =
    filteredProjects.find(
      (item) => `${item.semester.id}::${item.project.name}` === selectedProjectKey
    ) || filteredProjects[0];

  const activeCourseItem =
    filteredCourses.find(
      (item) => `${item.semester.id}::${item.course.name}` === selectedCourseKey
    ) || filteredCourses[0];

  const activeCount =
    mode === "projects" ? filteredProjects.length : filteredCourses.length;

  return (
    <section
      id="workspace"
      className="mx-auto max-w-[1240px] scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mb-8 max-w-2xl">
        <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          Workspace proyek &amp; mata kuliah.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Cari dan saring {allProjects.length} proyek dan {allCourses.length} mata kuliah dengan silabus dan kuis
          dari {semesters.length} semester.
        </p>
      </div>

      {/* IDE Container */}
      <div className="overflow-hidden rounded-[22px] border-2 border-line bg-panel shadow-[6px_6px_0_rgba(0,0,0,0.45)]">
        {/* IDE Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-line bg-[#080A12] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-candy-pink/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-candy-orange/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-candy-lime/80" />
            </div>
            <span className="truncate font-mono text-xs text-muted">
              ~/aliakbar/workspace/
              <span className="text-ink">
                {mode === "projects" ? "proyek.json" : "silabus-matkul.ts"}
              </span>
            </span>
          </div>

          {/* Mode Tabs */}
          <div
            role="tablist"
            aria-label="Mode workspace"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "projects"}
              onClick={() => onModeChange("projects")}
              className={`cursor-pointer whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                mode === "projects"
                  ? "border-[#080A12] bg-candy-cyan text-[#080A12] shadow-[3px_3px_0_#080A12]"
                  : "border-line bg-panel text-muted hover:text-ink"
              }`}
            >
              Proyek ({allProjects.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "courses"}
              onClick={() => onModeChange("courses")}
              className={`cursor-pointer whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                mode === "courses"
                  ? "border-[#080A12] bg-candy-cyan text-[#080A12] shadow-[3px_3px_0_#080A12]"
                  : "border-line bg-panel text-muted hover:text-ink"
              }`}
            >
              Mata Kuliah ({allCourses.length})
            </button>
          </div>
        </div>

        {/* IDE Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr]">
          {/* Sidebar Filter */}
          <aside className="border-b-2 border-line bg-[#080A12]/60 p-4 lg:border-r-2 lg:border-b-0">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-muted uppercase">
                Filter Topik
              </span>
              {(selectedFilter !== "Semua" || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange("Semua");
                    onSearchChange("");
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-candy-cyan hover:underline"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 lg:flex-col">
              {WORKSPACE_FILTERS.map((f) => {
                const isActive = selectedFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    title={f.desc}
                    onClick={() => onFilterChange(f.id)}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2 text-left font-mono text-xs transition-colors ${
                      isActive
                        ? "border-candy-cyan/60 bg-bg-elevated text-candy-cyan"
                        : "border-transparent text-muted hover:bg-bg-elevated/60 hover:text-ink"
                    }`}
                  >
                    {getFilterIcon(f.id)}
                    <span className="whitespace-nowrap">{f.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 hidden border-t-2 border-dashed border-line pt-4 lg:block">
              <p className="font-mono text-[11px] leading-relaxed text-muted">
                Menampilkan{" "}
                <span className="font-semibold text-ink">
                  {activeCount}
                </span>{" "}
                item untuk kategori{" "}
                <span className="text-candy-cyan">{selectedFilter}</span>.
              </p>
            </div>
          </aside>

          {/* Right Pane: Search + List + Preview */}
          <div className="flex flex-col gap-5 p-4 sm:p-6">
            {/* Search Input */}
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Cari proyek, mata kuliah, atau tag"
                placeholder={
                  mode === "projects"
                    ? "search --proyek (misal: React, Python, SQL, Poster, VR)..."
                    : "search --matkul (misal: OOP, Deep Learning, Basis Data)..."
                }
                className="w-full rounded-xl border-2 border-line bg-[#080A12] py-2.5 pr-24 pl-10 font-mono text-xs text-ink placeholder-muted transition-colors focus:border-candy-cyan focus:outline-none sm:text-sm"
              />
              <div className="absolute right-2.5 flex items-center gap-2">
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    aria-label="Hapus kata kunci"
                    className="cursor-pointer rounded-full p-1 text-muted hover:bg-bg-elevated hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <span className="hidden rounded-full border border-line bg-panel px-2.5 py-0.5 font-mono text-[11px] text-muted sm:inline-block">
                  {activeCount} hasil
                </span>
              </div>
            </div>

            {/* Content Area */}
            {mode === "projects" && (
              <>
                {filteredProjects.length > 0 ? (
                  <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                    {/* Result List */}
                    <div className="flex max-h-[460px] flex-col gap-2 overflow-y-auto pr-1 xl:col-span-6">
                      {filteredProjects.map((item) => {
                        const itemKey = `${item.semester.id}::${item.project.name}`;
                        const isSelected =
                          activeProjectItem &&
                          `${activeProjectItem.semester.id}::${activeProjectItem.project.name}` ===
                            itemKey;
                        return (
                          <button
                            key={itemKey}
                            type="button"
                            onClick={() => setSelectedProjectKey(itemKey)}
                            className={`w-full cursor-pointer rounded-[22px] border-2 p-3.5 text-left transition-colors ${
                              isSelected
                                ? "border-candy-cyan/70 bg-bg-elevated"
                                : "border-line bg-[#080A12]/70 hover:border-candy-cyan/40 hover:bg-bg-elevated/50"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex min-w-0 items-start gap-2.5">
                                <span className="mt-0.5">
                                  {getProjectIcon(item.project)}
                                </span>
                                <div className="min-w-0">
                                  <h3 className="line-clamp-1 text-sm font-semibold text-ink">
                                    {item.project.name}
                                  </h3>
                                  <p className="mt-1 line-clamp-1 text-xs text-muted">
                                    {item.project.description}
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 rounded-full border border-line bg-panel px-2 py-0.5 font-mono text-[10px] text-candy-cyan">
                                S{item.semester.number}
                              </span>
                            </div>

                            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                              <span className="rounded-full bg-bg-elevated px-2 py-0.5 font-mono text-[10px] text-candy-indigo">
                                {item.modeLabel}
                              </span>
                              {item.project.tags?.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Preview Pane */}
                    {activeProjectItem && (
                      <div className="flex flex-col justify-between gap-4 rounded-[22px] border-2 border-line bg-[#080A12] p-5 xl:col-span-6">
                        <div>
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs text-candy-cyan">
                              Semester {activeProjectItem.semester.number} ·{" "}
                              {activeProjectItem.semester.title}
                            </span>
                            <span className="rounded-full border border-line bg-panel px-2.5 py-0.5 font-mono text-[10px] text-muted">
                              {activeProjectItem.modeLabel}
                            </span>
                          </div>

                          {activeProjectItem.project.image ? (
                            <div className="mb-4 aspect-[16/9] overflow-hidden rounded-xl border-2 border-line bg-panel">
                              <img
                                src={assetUrl(activeProjectItem.project.image)}
                                alt={activeProjectItem.project.name}
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="mb-4 flex aspect-[16/9] items-center justify-center rounded-xl border-2 border-line bg-panel p-6 text-center">
                              <div className="flex flex-col items-center gap-2">
                                <FileDown
                                  className="h-8 w-8 text-candy-cyan"
                                  aria-hidden="true"
                                />
                                <span className="font-mono text-xs text-muted">
                                  Dokumen PDF siap dilihat &amp; diunduh
                                </span>
                              </div>
                            </div>
                          )}

                          <h3 className="font-display text-lg font-extrabold text-ink">
                            {activeProjectItem.project.name}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            {activeProjectItem.project.description}
                          </p>

                          {activeProjectItem.project.tags && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {activeProjectItem.project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-line bg-panel px-2.5 py-0.5 font-mono text-[11px] text-muted"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 border-t-2 border-dashed border-line pt-4">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenProject(
                                activeProjectItem.semester,
                                activeProjectItem.project
                              )
                            }
                            className="btn-pop flex-1 px-4 py-2.5 text-xs"
                          >
                            Buka Media Viewer
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          {activeProjectItem.project.projectUrl && (
                            <a
                              href={activeProjectItem.project.projectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-ghost px-4 py-2.5 font-mono text-xs"
                            >
                              Live Site
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}

                          {activeProjectItem.project.downloadUrl && (
                            <a
                              href={assetUrl(activeProjectItem.project.downloadUrl)}
                              download
                              className="btn-ghost px-4 py-2.5 font-mono text-xs"
                            >
                              Unduh PDF
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <EmptyWorkspaceState
                    query={searchQuery || selectedFilter}
                    onReset={() => {
                      onFilterChange("Semua");
                      onSearchChange("");
                    }}
                  />
                )}
              </>
            )}

            {mode === "courses" && (
              <>
                {filteredCourses.length > 0 ? (
                  <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                    {/* Courses List */}
                    <div className="flex max-h-[460px] flex-col gap-2 overflow-y-auto pr-1 xl:col-span-6">
                      {filteredCourses.map((item) => {
                        const itemKey = `${item.semester.id}::${item.course.name}`;
                        const isSelected =
                          activeCourseItem &&
                          `${activeCourseItem.semester.id}::${activeCourseItem.course.name}` ===
                            itemKey;
                        return (
                          <button
                            key={itemKey}
                            type="button"
                            onClick={() => setSelectedCourseKey(itemKey)}
                            className={`w-full cursor-pointer rounded-[22px] border-2 p-3.5 text-left transition-colors ${
                              isSelected
                                ? "border-candy-cyan/70 bg-bg-elevated"
                                : "border-line bg-[#080A12]/70 hover:border-candy-cyan/40 hover:bg-bg-elevated/50"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex min-w-0 items-start gap-2.5">
                                <BookOpen
                                  className="mt-0.5 h-4 w-4 shrink-0 text-candy-cyan"
                                  aria-hidden="true"
                                />
                                <div className="min-w-0">
                                  <h3 className="line-clamp-1 text-sm font-semibold text-ink">
                                    {item.course.name}
                                  </h3>
                                  <p className="mt-1 font-mono text-xs text-muted">
                                    S{item.semester.number} · {item.course.sks} SKS ·{" "}
                                    {item.topicCount} topik · {item.quizCount} kuis
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 rounded-full border border-candy-cyan/35 bg-panel px-2.5 py-0.5 font-mono text-xs font-semibold text-candy-cyan">
                                {item.course.grade}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Course Preview Pane */}
                    {activeCourseItem && (
                      <div className="flex flex-col justify-between gap-4 rounded-[22px] border-2 border-line bg-[#080A12] p-5 xl:col-span-6">
                        <div>
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs text-candy-cyan">
                              Semester {activeCourseItem.semester.number} ·{" "}
                              {activeCourseItem.course.sks} SKS
                            </span>
                            <span className="rounded-full border border-candy-cyan/35 bg-panel px-2.5 py-0.5 font-mono text-xs font-semibold text-candy-cyan">
                              Nilai {activeCourseItem.course.grade}
                            </span>
                          </div>

                          <h3 className="font-display text-lg font-extrabold text-ink">
                            {activeCourseItem.course.name}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            {activeCourseItem.description}
                          </p>

                          {/* Syllabus Topics Preview */}
                          <div className="mt-4 rounded-xl border-2 border-line bg-panel p-4">
                            <span className="font-mono text-[11px] font-semibold tracking-wider text-muted uppercase">
                              Topik Silabus ({activeCourseItem.topicCount})
                            </span>
                            <ul className="mt-2.5 flex flex-col gap-2">
                              {(
                                courseSyllabus[activeCourseItem.course.name]
                                  ?.topics || []
                              ).map((topic, idx) => (
                                <li
                                  key={topic.title}
                                  className="flex items-baseline gap-2.5 text-xs text-ink"
                                >
                                  <span className="font-mono text-[11px] text-candy-cyan">
                                    0{idx + 1}
                                  </span>
                                  <span>{topic.title}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="border-t-2 border-dashed border-line pt-4">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenCourse(
                                activeCourseItem.semester,
                                activeCourseItem.course
                              )
                            }
                            className="btn-pop w-full px-4 py-2.5 text-xs"
                          >
                            Buka Silabus &amp; Kerjakan {activeCourseItem.quizCount} Kuis
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <EmptyWorkspaceState
                    query={searchQuery || selectedFilter}
                    onReset={() => {
                      onFilterChange("Semua");
                      onSearchChange("");
                    }}
                  />
                )}
              </>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}

function EmptyWorkspaceState({
  query,
  onReset,
}: {
  query: string;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[22px] border-2 border-dashed border-line bg-[#080A12] px-6 py-12 text-center">
      <p className="font-mono text-sm text-muted">
        Tidak ditemukan hasil untuk{" "}
        <span className="text-ink">&quot;{query}&quot;</span>.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="btn-ghost mt-4 px-4 py-2 font-mono text-xs"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset Filter &amp; Pencarian
      </button>
    </div>
  );
}
