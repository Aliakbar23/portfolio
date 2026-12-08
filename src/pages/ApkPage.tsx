import { useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import PageIntro from "../components/PageIntro";
import DownloadGate from "../components/DownloadGate";
import { appReleases } from "../content";
import type { AppPlatform, AppRelease } from "../types";
import { assetUrl } from "../utils/assets";

const PLATFORM_META: Record<
  AppPlatform,
  { label: string; accent: string; icon: typeof Smartphone }
> = {
  android: { label: "Android", accent: "#FFA45C", icon: Smartphone },
  windows: { label: "Windows", accent: "#22D3EE", icon: Monitor },
};

interface ApkPageProps {
  tiktokUrl: string;
}

export default function ApkPage({ tiktokUrl }: ApkPageProps) {
  const [platform, setPlatform] = useState<AppPlatform>("android");
  const [gateRelease, setGateRelease] = useState<AppRelease | null>(null);
  const visible = appReleases.filter((release) => release.platform === platform);
  const other = appReleases.find((release) => release.platform !== platform);
  const gateExternal = gateRelease?.fileUrl.startsWith("http") ?? false;

  return (
    <>
      <PageIntro
        kicker="APK · siap pasang"
        accent="#FFA45C"
        title={
          <>
            Unduh, pasang,{" "}
            <span className="block text-candy-orange">langsung pakai.</span>
          </>
        }
        description="Tiga APK Android dan satu installer Windows, siap dipasang hari ini. Versi, ukuran, dan source ada di tiap kartu."
      >
        <div className="mt-7 flex flex-wrap gap-2">
          {(["android", "windows"] as AppPlatform[]).map((item) => {
            const meta = PLATFORM_META[item];
            const count = appReleases.filter((r) => r.platform === item).length;
            const selected = platform === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setPlatform(item)}
                aria-pressed={selected}
                style={selected ? { backgroundColor: meta.accent } : undefined}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-semibold transition-all ${
                  selected
                    ? "border-[#080A12] text-[#080A12] shadow-[3px_3px_0_#080A12]"
                    : "border-line bg-panel text-muted hover:border-candy-orange/60 hover:text-ink"
                }`}
              >
                <meta.icon className="h-4 w-4" aria-hidden="true" />
                {meta.label}
                <span
                  className={`rounded-full px-1.5 font-mono text-[10px] ${
                    selected ? "bg-[#080A12]/15" : "bg-[#080A12]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </PageIntro>

      <section className="mx-auto max-w-[1240px] px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {visible.map((release, index) => {
            const meta = PLATFORM_META[release.platform];
            return (
              <motion.article
                key={release.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                style={{ "--accent": meta.accent } as CSSProperties}
                className="play-card group flex flex-col overflow-hidden"
              >
                {release.image && (
                  <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-line bg-[#080A12]">
                    <img
                      src={assetUrl(release.image)}
                      alt={`Pratinjau ${release.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#080A12]"
                      style={{ backgroundColor: meta.accent }}
                    >
                      <meta.icon className="h-6 w-6 text-[#080A12]" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border-2 border-line bg-[#080A12] px-2.5 py-1 font-mono text-[10px] font-semibold text-muted">
                      {release.version} · {release.fileSize}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">
                    {release.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {release.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-line pt-4">
                    {release.status === "active" ? (
                      <button
                        type="button"
                        onClick={() => setGateRelease(release)}
                        className="btn-pop cursor-pointer px-4 py-2.5 text-xs"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Unduh {meta.label}
                      </button>
                    ) : (
                      <span className="rounded-full border-2 border-line bg-[#080A12] px-4 py-2.5 font-mono text-xs text-muted">
                        Segera hadir
                      </span>
                    )}

                    {release.sourceUrl && (
                      <a
                        href={release.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost px-4 py-2.5 text-xs"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        Source
                      </a>
                    )}
                    {release.notesUrl && (
                      <a
                        href={release.notesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost px-4 py-2.5 text-xs"
                      >
                        Release notes
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {release.liveUrl && (
                    <a
                      href={release.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-ink"
                    >
                      Coba versi web
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}

          {other && (
            <aside className="flex flex-col justify-between rounded-[22px] border-2 border-dashed border-line bg-panel/40 p-5 sm:p-6 lg:col-span-2 lg:flex-row lg:items-center lg:gap-8">
              <div>
                <span
                  className="sticker rotate-[2deg]"
                  style={{ backgroundColor: PLATFORM_META[other.platform].accent }}
                >
                  {PLATFORM_META[other.platform].label}
                </span>
                <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">
                  Butuh versi {PLATFORM_META[other.platform].label}?
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {other.name} {other.version} · {other.fileSize}. Buka tab{" "}
                  {PLATFORM_META[other.platform].label} untuk lihat detail dan
                  tombol unduhnya.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlatform(other.platform)}
                className="btn-ghost mt-6 self-start px-4 py-2.5 text-xs lg:mt-0 lg:shrink-0"
              >
                Pindah ke {PLATFORM_META[other.platform].label}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </aside>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Catatan keamanan.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-[22px] border-2 border-line bg-panel p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-candy-orange" aria-hidden="true" />
              <h3 className="font-display text-lg font-extrabold text-ink">
                Android
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              APK ini hasil build sendiri dan sudah ditandatangani. Android
              mungkin meminta izin “install unknown apps”. Aktifkan hanya untuk
              browser atau file manager yang kamu percaya, lalu matikan lagi
              setelah selesai.
            </p>
          </div>

          <div className="rounded-[22px] border-2 border-line bg-panel p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-candy-cyan" aria-hidden="true" />
              <h3 className="font-display text-lg font-extrabold text-ink">
                Windows
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Installer Pintas berasal dari release resmi GitHub. SmartScreen
              bisa muncul karena build belum dibeli sertifikatnya; kalau ragu,
              bandingkan file dengan SHA256SUMS di halaman release sebelum
              menjalankan installer.
            </p>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted">
          Tombol unduh APK/EXE membuka TikTok dulu untuk follow. Tombol Source
          dan Release notes selalu langsung ke GitHub.
        </p>
      </section>

      <DownloadGate
        open={Boolean(gateRelease)}
        onClose={() => setGateRelease(null)}
        tiktokUrl={tiktokUrl}
        fileName={gateRelease?.fileName ?? ""}
        href={
          gateRelease
            ? gateExternal
              ? gateRelease.fileUrl
              : assetUrl(gateRelease.fileUrl)
            : "#"
        }
        download={
          gateRelease && !gateExternal ? gateRelease.fileName : undefined
        }
        external={gateExternal}
      />
    </>
  );
}
