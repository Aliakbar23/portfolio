import { useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Download,
  FolderGit2,
  Github,
  Globe,
} from "lucide-react";
import PageIntro from "../components/PageIntro";
import DownloadGate from "../components/DownloadGate";
import { sourceProjects } from "../content";
import type { SourceCategory } from "../types";
import { assetUrl } from "../utils/assets";

const CATEGORY_META: Record<
  SourceCategory,
  { label: string; accent: string }
> = {
  web: { label: "Web & PWA", accent: "#22D3EE" },
  android: { label: "Android", accent: "#FFA45C" },
  windows: { label: "Windows", accent: "#FF7AC6" },
  ekstensi: { label: "Ekstensi", accent: "#C6F24E" },
};

type CategoryFilter = SourceCategory | "semua";

interface SourceCodePageProps {
  tiktokUrl: string;
}

export default function SourceCodePage({ tiktokUrl }: SourceCodePageProps) {
  const categories = (
    Object.keys(CATEGORY_META) as SourceCategory[]
  ).filter((category) =>
    sourceProjects.some((project) => project.category === category)
  );
  const [active, setActive] = useState<CategoryFilter>("semua");
  const [gate, setGate] = useState<{ fileName: string; href: string } | null>(
    null
  );
  const visible =
    active === "semua"
      ? sourceProjects
      : sourceProjects.filter((project) => project.category === active);

  const filters: Array<{
    id: CategoryFilter;
    label: string;
    accent: string;
    count: number;
  }> = [
    {
      id: "semua",
      label: "Semua",
      accent: "#22D3EE",
      count: sourceProjects.length,
    },
    ...categories.map((category) => ({
      id: category,
      label: CATEGORY_META[category].label,
      accent: CATEGORY_META[category].accent,
      count: sourceProjects.filter((project) => project.category === category)
        .length,
    })),
  ];

  return (
    <>
      <PageIntro
        kicker="Source Code · publik"
        accent="#22D3EE"
        title={
          <>
            Kode yang sudah{" "}
            <span className="text-candy-cyan">jalan.</span>
          </>
        }
        description={`${sourceProjects.length} proyek yang aku rawat. Buka source di GitHub, coba versi live, atau unduh repo sebagai ZIP.`}
      />

      <section className="mx-auto max-w-[1240px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-center gap-2">
          {filters.map((filter) => {
            const selected = active === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActive(filter.id)}
                aria-pressed={selected}
                style={selected ? { backgroundColor: filter.accent } : undefined}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                  selected
                    ? "border-[#080A12] text-[#080A12] shadow-[3px_3px_0_#080A12]"
                    : "border-line bg-panel text-muted hover:border-candy-cyan/60 hover:text-ink"
                }`}
              >
                {filter.label}
                <span
                  className={`rounded-full px-1.5 text-[10px] ${
                    selected ? "bg-[#080A12]/15" : "bg-[#080A12]"
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project, index) => {
            const meta = CATEGORY_META[project.category];
            const initials = project.name.slice(0, 2).toUpperCase();

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.3, delay: index * 0.035 }}
                style={{ "--accent": meta.accent } as CSSProperties}
                className="play-card group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-line bg-[#080A12]">
                  {project.image ? (
                    <img
                      src={assetUrl(project.image)}
                      alt={`Cuplikan ${project.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center gap-2"
                      style={{
                        background: `radial-gradient(circle at 70% 20%, ${meta.accent}26, transparent 60%), linear-gradient(160deg, #161B2A, #080A12)`,
                      }}
                    >
                      <span className="font-display text-4xl font-extrabold text-ink/80">
                        {initials}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                        {project.language}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-2xl leading-tight font-extrabold text-ink">
                      {project.name}
                    </h2>
                    <span className="shrink-0 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted">
                      {project.language}
                    </span>
                  </div>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  {project.note && (
                    <p className="mt-3 rounded-lg border border-candy-orange/30 bg-candy-orange/5 px-2.5 py-1.5 font-mono text-[10px] leading-relaxed text-candy-orange">
                      {project.note}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-line pt-4">
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost px-3.5 py-2 text-xs"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        Source
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost px-3.5 py-2 text-xs"
                      >
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        Live
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {project.repo && (
                      <button
                        type="button"
                        onClick={() =>
                          setGate({
                            fileName: `${project.name}.zip`,
                            href: `${project.repo}/archive/HEAD.zip`,
                          })
                        }
                        className="btn-pop ml-auto cursor-pointer px-3.5 py-2 text-xs"
                        title={`Unduh ${project.name} sebagai ZIP`}
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        ZIP
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {visible.length === 0 && (
          <div className="rounded-[22px] border-2 border-dashed border-line bg-panel/60 p-8 text-center">
            <FolderGit2 className="mx-auto h-6 w-6 text-muted" aria-hidden="true" />
            <p className="mt-3 font-display text-lg font-extrabold text-ink">
              Belum ada proyek di kategori ini.
            </p>
            <button
              type="button"
              onClick={() => setActive("semua")}
              className="btn-ghost mt-4 px-4 py-2 text-xs"
            >
              Lihat semua
            </button>
          </div>
        )}

        <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-[22px] border-2 border-dashed border-line bg-panel/60 p-5 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            ZIP diambil dari GitHub HEAD dan berisi source code proyek (cocok dibuka di laptop/PC); kalau mau langsung pasang di HP/Windows, cek halaman APK. Tombol ZIP membuka TikTok dulu untuk follow; tombol Source dan Live selalu langsung ke aslinya.
          </p>
          <a
            href="https://github.com/Aliakbar23?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost shrink-0 px-4 py-2 text-xs"
          >
            Semua repo
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      <DownloadGate
        open={Boolean(gate)}
        onClose={() => setGate(null)}
        tiktokUrl={tiktokUrl}
        fileName={gate?.fileName ?? ""}
        href={gate?.href ?? "#"}
        external
      />
    </>
  );
}
