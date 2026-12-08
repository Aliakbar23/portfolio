import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Boxes,
  Check,
  Copy,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import PageIntro from "../components/PageIntro";
import { skillCategories, skillEntries, skillPacks } from "../content";
import type { SkillCategoryId, SkillEntry } from "../types";

type SkillLabel = NonNullable<SkillEntry["labels"]>[number];
type CategoryFilter = SkillCategoryId | "semua";
type LabelFilter = SkillLabel | "semua";

const LABELS: Array<{ id: SkillLabel; text: string; className: string }> = [
  {
    id: "resmi",
    text: "Resmi",
    className: "border-candy-cyan/45 bg-candy-cyan/10 text-candy-cyan",
  },
  {
    id: "teruji",
    text: "Teruji",
    className: "border-candy-lime/45 bg-candy-lime/10 text-candy-lime",
  },
  {
    id: "populer",
    text: "Populer",
    className: "border-candy-orange/45 bg-candy-orange/10 text-candy-orange",
  },
  {
    id: "komunitas",
    text: "Komunitas",
    className: "border-line bg-panel text-muted",
  },
];

const STEPS = [
  {
    title: "Apa itu skill?",
    body: "Folder berisi SKILL.md dan kadang skrip. Agent membacanya otomatis saat tugasnya cocok, jadi kamu tidak perlu menulis prompt panjang tiap kali.",
    icon: Sparkles,
    iconClass: "text-candy-lime",
  },
  {
    title: "Cara pasang",
    body: "Buka terminal di folder proyek, tempel perintah npx skills add …, lalu pilih agent. Butuh Node.js. Skill masuk ke folder agent yang kamu pakai.",
    icon: Terminal,
    iconClass: "text-candy-cyan",
  },
  {
    title: "Cek sebelum pasang",
    body: "Skill berjalan dengan izin agent. Pilih label Resmi atau Teruji, baca SKILL.md dan folder scripts/, dan waspada repo tiruan dengan nama mirip.",
    icon: ShieldCheck,
    iconClass: "text-candy-orange",
  },
  {
    title: "Jangan pasang semua",
    body: "Terlalu banyak skill membuat agent bingung dan boros token. Pasang 2–3 yang kamu butuh, pakai di proyek nyata, baru tambah lagi.",
    icon: Boxes,
    iconClass: "text-candy-pink",
  },
];

const PRINCIPLES = [
  "Masalah dulu, kode kemudian.",
  "Satu perubahan, satu alasan.",
  "Tes sebelum percaya.",
  "Hapus lebih baik daripada menambah.",
];

function repoName(repo: string) {
  return repo.split("/")[1] ?? repo;
}

export default function SkillsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("semua");
  const [label, setLabel] = useState<LabelFilter>("semua");
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
    } catch {
      setCopied("gagal");
    }
  };

  const search = query.trim().toLowerCase();
  const visible = skillEntries
    .filter((entry) => {
      const matchCategory =
        category === "semua" || entry.category === category;
      const matchLabel =
        label === "semua" || entry.labels?.includes(label) === true;
      const matchSearch =
        !search ||
        `${entry.repo} ${entry.description} ${entry.install} ${entry.note ?? ""}`
          .toLowerCase()
          .includes(search);
      return matchCategory && matchLabel && matchSearch;
    })
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  const resetFilters = () => {
    setQuery("");
    setCategory("semua");
    setLabel("semua");
  };

  return (
    <>
      <PageIntro
        kicker="Skill · open source"
        accent="#FF7AC6"
        title={
          <>
            Skill yang aku pakai.{" "}
            <span className="block text-candy-pink">Bukan daftar comotan.</span>
          </>
        }
        description="Skill open-source yang aku pakai untuk website, video, dan agent. Salin perintahnya, pilih yang kamu butuh."
      />

      <section className="mx-auto max-w-[1240px] px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mb-6 max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Bingung pilih? Pasang satu paket.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Tiap paket berisi tiga skill yang saling melengkapi. Satu tombol,
            tiga perintah.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {skillPacks.map((pack, index) => {
            const commands = pack.repos
              .map((repo) => skillEntries.find((entry) => entry.repo === repo)?.install)
              .filter((command): command is string => Boolean(command));
            const copyKey = `pack-${pack.id}`;

            return (
              <motion.article
                key={pack.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.32, delay: index * 0.06 }}
                style={{ "--accent": pack.accent } as CSSProperties}
                className="play-card flex flex-col p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="font-display text-4xl leading-none font-extrabold"
                    style={{ color: pack.accent }}
                  >
                    0{index + 1}
                  </span>
                  <span className="rounded-full border-2 border-line bg-[#080A12] px-2.5 py-1 font-mono text-[10px] text-muted">
                    {pack.repos.length} skill
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-extrabold text-ink">
                  {pack.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {pack.description}
                </p>

                <ul className="mt-4 flex-1 space-y-2 border-t-2 border-dashed border-line pt-4">
                  {pack.repos.map((repo) => (
                    <li
                      key={repo}
                      className="flex items-center gap-2 font-mono text-xs text-ink"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: pack.accent }}
                      />
                      <span className="truncate" title={repo}>
                        {repo}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    copy(copyKey, commands.join("\n"))
                  }
                  className="btn-ghost mt-5 w-full px-4 py-2.5 text-xs"
                >
                  {copied === copyKey ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-candy-lime" aria-hidden="true" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Salin {commands.length} perintah
                    </>
                  )}
                </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Semua skill.
          </h2>
          <p className="mt-2 font-mono text-xs text-muted" aria-live="polite">
            {visible.length} dari {skillEntries.length} skill
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl border-2 border-line bg-panel px-4 transition-colors focus-within:border-candy-pink">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari skill, repo, atau fungsi…"
            aria-label="Cari skill"
            className="min-h-12 min-w-0 flex-1 bg-transparent font-mono text-sm text-ink outline-none placeholder:text-muted"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-[#080A12] hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          className="mt-3 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter kategori"
        >
          <button
            type="button"
            onClick={() => setCategory("semua")}
            aria-pressed={category === "semua"}
            className={`cursor-pointer rounded-full border-2 px-3.5 py-2 font-mono text-xs font-semibold transition-all ${
              category === "semua"
                ? "border-[#080A12] bg-candy-pink text-[#080A12] shadow-[3px_3px_0_#080A12]"
                : "border-line bg-panel text-muted hover:border-candy-pink/60 hover:text-ink"
            }`}
          >
            Semua
          </button>
          {skillCategories.map((item) => {
            const selected = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                aria-pressed={selected}
                style={selected ? { backgroundColor: item.accent } : undefined}
                className={`cursor-pointer rounded-full border-2 px-3.5 py-2 font-mono text-xs font-semibold transition-all ${
                  selected
                    ? "border-[#080A12] text-[#080A12] shadow-[3px_3px_0_#080A12]"
                    : "border-line bg-panel text-muted hover:border-candy-pink/60 hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          className="mt-2 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter label"
        >
          {[
            { id: "semua" as const, text: "Semua label" },
            ...LABELS.map((item) => ({ id: item.id, text: item.text })),
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLabel(item.id)}
              aria-pressed={label === item.id}
              className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                label === item.id
                  ? "border-candy-lime bg-candy-lime/10 text-candy-lime"
                  : "border-line bg-panel/60 text-muted hover:border-candy-lime/50 hover:text-ink"
              }`}
            >
              {item.text}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((entry) => {
            const meta =
              skillCategories.find((item) => item.id === entry.category) ??
              skillCategories[0];
            const [owner] = entry.repo.split("/");
            const copyKey = `skill-${entry.repo}`;

            return (
              <article
                key={entry.repo}
                style={{ "--accent": meta.accent } as CSSProperties}
                className={`play-card flex flex-col p-5 ${
                  entry.featured ? "md:col-span-2 xl:col-span-3" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] font-semibold tracking-[0.08em] uppercase"
                    style={{ color: meta.accent }}
                  >
                    {meta.label}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {entry.labels?.map((item) => {
                      const labelMeta = LABELS.find((l) => l.id === item);
                      if (!labelMeta) return null;
                      return (
                        <span
                          key={item}
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${labelMeta.className}`}
                        >
                          {labelMeta.text}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <h3 className="mt-3 font-display text-lg leading-snug font-extrabold break-words text-ink">
                  <span className="text-muted">{owner}/</span>
                  {repoName(entry.repo)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {entry.description}
                </p>

                {entry.note && (
                  <p className="mt-3 rounded-lg border border-candy-orange/30 bg-candy-orange/5 px-2.5 py-1.5 font-mono text-[10px] leading-relaxed text-candy-orange">
                    {entry.note}
                  </p>
                )}

                <div className="mt-4 flex items-center gap-2 rounded-xl border-2 border-line bg-[#080A12] p-1.5 pl-3">
                  <code
                    className="min-w-0 flex-1 truncate font-mono text-[11px] text-candy-lime"
                    title={entry.install}
                  >
                    {entry.install}
                  </code>
                  <button
                    type="button"
                    onClick={() => copy(copyKey, entry.install)}
                    aria-label={`Salin perintah ${entry.repo}`}
                    className={`inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 font-mono text-[10px] font-bold transition-colors ${
                      copied === copyKey
                        ? "bg-candy-lime text-[#080A12]"
                        : "bg-panel text-muted hover:bg-candy-lime hover:text-[#080A12]"
                    }`}
                  >
                    {copied === copyKey ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        OK
                      </>
                    ) : (
                      <Copy className="h-3 w-3" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <a
                  href={`https://github.com/${entry.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 self-start font-mono text-[11px] text-muted transition-colors hover:text-ink"
                >
                  Buka repo
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        {visible.length === 0 && (
          <div className="mt-6 rounded-[22px] border-2 border-dashed border-line bg-panel/60 p-6 text-center">
            <p className="font-display text-lg font-extrabold text-ink">
              Tidak ada skill yang cocok.
            </p>
            <p className="mt-1 text-sm text-muted">
              Coba kata kunci lain atau reset filternya.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-ghost mt-4 px-4 py-2 text-xs"
            >
              Reset filter
            </button>
          </div>
        )}

        <div className="mt-8 rounded-[22px] border-2 border-line bg-panel p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-candy-lime" aria-hidden="true" />
            <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-muted uppercase">
              Prinsip yang aku pakai
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item, index) => (
              <div
                key={item}
                className="flex items-start gap-2.5 border-t-2 border-line pt-3 text-sm text-ink"
              >
                <span className="font-mono text-[10px] text-candy-pink">
                  0{index + 1}
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-6 max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Cara pakai &amp; aman.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((step, index) => (
            <article
              key={step.title}
              className="rounded-[22px] border-2 border-line bg-panel p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-candy-lime">
                  0{index + 1}
                </span>
                <step.icon
                  className={`h-4 w-4 ${step.iconClass}`}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-3 font-display text-lg font-extrabold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.body}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted">
          Arti label: <b className="text-candy-cyan">Resmi</b> dari pembuat
          alatnya, <b className="text-candy-lime">Teruji</b> sudah dipakai di
          proyek nyata, <b className="text-candy-orange">Populer</b> banyak
          dipakai komunitas. Angka bintang tidak ditampilkan karena berubah tiap
          hari. Cek langsung di repo aslinya. Semua skill milik pembuatnya
          masing-masing; halaman ini hanya menautkan ke sumbernya.
        </p>
      </section>
    </>
  );
}
