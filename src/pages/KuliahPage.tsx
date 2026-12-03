import { useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BookOpen, GraduationCap, MapPin } from "lucide-react";
import IdeWorkspace, { WorkspaceMode } from "../components/IdeWorkspace";
import PageIntro from "../components/PageIntro";
import SemesterDetail, { DetailTab } from "../components/SemesterDetail";
import { campus } from "../content";
import type { Course, Project, Semester } from "../types";
import { WorkspaceFilterId } from "../utils/assets";

interface KuliahPageProps {
  semesters: Semester[];
}

interface ModalState {
  semester: Semester;
  tab: DetailTab;
  courseName?: string | null;
  projectName?: string | null;
}

const SEMESTER_ACCENTS = [
  "#C6F24E",
  "#22D3EE",
  "#FF7AC6",
  "#FFA45C",
  "#8B93FF",
  "#5EEAD4",
];

export default function KuliahPage({ semesters }: KuliahPageProps) {
  const [modalState, setModalState] = useState<ModalState | null>(null);
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>("projects");
  const [selectedFilter, setSelectedFilter] = useState<WorkspaceFilterId>("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const totalCourses = semesters.reduce(
    (sum, sem) => sum + (sem.courses?.length ?? sem.materials.length),
    0
  );

  const openSemesterModal = (
    semester: Semester,
    tab: DetailTab = "journal",
    courseName: string | null = null,
    projectName: string | null = null
  ) => {
    setModalState({ semester, tab, courseName, projectName });
  };

  return (
    <>
      <PageIntro
        kicker="Kuliah · 6 semester"
        accent="#C6F24E"
        title={
          <>
            Jejak kuliah,{" "}
            <span className="block text-candy-lime">
              bukan sekadar nilai.
            </span>
          </>
        }
        description="Dari algoritma C sampai React dan AI. Buka jurnal, mata kuliah, kuis, dan galeri proyek tiap semester."
      >
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="col-span-2 rounded-[22px] border-2 border-line bg-panel px-4 py-3.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted uppercase">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Kampus
            </div>
            <p className="mt-1.5 text-sm font-semibold text-ink">{campus.name}</p>
          </div>
          <div className="rounded-[22px] border-2 border-line bg-panel px-4 py-3.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted uppercase">
              <GraduationCap className="h-3 w-3" aria-hidden="true" />
              IPK
            </div>
            <p className="mt-1.5 font-display text-2xl font-extrabold text-candy-lime">
              {campus.ipk}
            </p>
          </div>
          <div className="rounded-[22px] border-2 border-line bg-panel px-4 py-3.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted uppercase">
              <BookOpen className="h-3 w-3" aria-hidden="true" />
              Silabus
            </div>
            <p className="mt-1.5 font-display text-2xl font-extrabold text-candy-cyan">
              {totalCourses}
            </p>
          </div>
        </div>
      </PageIntro>

      <section className="mx-auto max-w-[1240px] px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mb-6 max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Enam semester, satu cerita.
          </h2>
          <p className="mt-2 text-sm text-muted">
            Klik kartu buat buka jurnal lengkap semester itu.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {semesters.map((sem, index) => {
            const accent = SEMESTER_ACCENTS[index % SEMESTER_ACCENTS.length];
            const courseCount = sem.courses?.length ?? sem.materials.length;
            return (
              <motion.button
                key={sem.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                onClick={() => openSemesterModal(sem, "journal")}
                style={{ "--accent": accent } as CSSProperties}
                className="play-card group flex cursor-pointer flex-col p-5 text-left"
              >
                <span
                  className="font-display text-5xl leading-none font-extrabold"
                  style={{ color: accent }}
                >
                  {sem.number}
                </span>

                <h3 className="mt-4 font-display text-xl font-extrabold text-ink">
                  {sem.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {sem.shortDesc}
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t-2 border-dashed border-line pt-3 font-mono text-[11px] text-muted">
                  <span>
                    {courseCount} matkul · {sem.projects.length} proyek
                  </span>
                  <span
                    className="inline-flex items-center gap-1 font-semibold"
                    style={{ color: accent }}
                  >
                    Jurnal
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      <IdeWorkspace
        semesters={semesters}
        mode={workspaceMode}
        onModeChange={setWorkspaceMode}
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenProject={(semester: Semester, project: Project) =>
          openSemesterModal(semester, "projects", null, project.name)
        }
        onOpenCourse={(semester: Semester, course: Course) =>
          openSemesterModal(semester, "courses", course.name, null)
        }
      />

      <AnimatePresence>
        {modalState && (
          <SemesterDetail
            key={`${modalState.semester.id}-${modalState.tab}-${modalState.courseName || ""}-${modalState.projectName || ""}`}
            semester={modalState.semester}
            semesters={semesters}
            initialTab={modalState.tab}
            initialCourseName={modalState.courseName}
            initialProjectName={modalState.projectName}
            onNavigate={(sem) =>
              setModalState({
                semester: sem,
                tab: "journal",
                courseName: null,
                projectName: null,
              })
            }
            onClose={() => setModalState(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
