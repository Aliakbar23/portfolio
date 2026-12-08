import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Lock, X } from "lucide-react";
import { trackDownload } from "../utils/stats";
import TikTokIcon from "./TikTokIcon";

interface DownloadGateProps {
  open: boolean;
  onClose: () => void;
  tiktokUrl: string;
  fileName: string;
  href: string;
  download?: string;
  external?: boolean;
}

const GATE_STORAGE_KEY = "maarb_tiktok_gate_unlocked";

function readGateUnlocked(): boolean {
  try {
    return window.sessionStorage.getItem(GATE_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function saveGateUnlocked() {
  try {
    window.sessionStorage.setItem(GATE_STORAGE_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export default function DownloadGate({
  open,
  onClose,
  tiktokUrl,
  fileName,
  href,
  download,
  external,
}: DownloadGateProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [opened, setOpened] = useState(readGateUnlocked);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (open) {
      setOpened(readGateUnlocked());
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    }
  }, [open, href]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby="download-gate-title"
      className="m-auto max-h-[90vh] w-[min(92vw,460px)] overflow-y-auto rounded-[22px] border-2 border-line bg-[#10131F] p-0 text-ink shadow-[8px_8px_0_#080A12] backdrop:bg-[#080A12]/80 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="sticker rotate-[-2deg] bg-candy-pink">
            Sebelum unduh
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup gerbang unduhan"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-line text-muted transition-colors hover:border-candy-pink hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <h2
          id="download-gate-title"
          className="mt-4 font-display text-2xl leading-tight font-extrabold text-ink"
        >
          Follow TikTok dulu, ya.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Sebelum mengunduh{" "}
          <span className="font-mono text-xs break-all text-ink">
            {fileName}
          </span>
          , buka TikTok dan follow akunku. Setelah itu kembali ke tab ini.
        </p>

        <div className="mt-5 rounded-xl border-2 border-line bg-[#080A12] p-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-candy-pink font-mono text-[11px] font-bold text-[#080A12]">
              1
            </span>
            <p className="text-sm font-semibold text-ink">
              Buka &amp; follow TikTok
            </p>
          </div>
          <a
            href={tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              saveGateUnlocked();
              setOpened(true);
            }}
            style={{ backgroundColor: "#FF7AC6" }}
            className="btn-pop mt-3 w-full px-4 py-2.5 text-sm"
          >
            <TikTokIcon className="h-4 w-4" />
            {opened ? "Buka lagi TikTok" : "Buka TikTok"}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <div className="mt-4 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-candy-lime font-mono text-[11px] font-bold text-[#080A12]">
                2
              </span>
              <p className="text-sm font-semibold text-ink">Lanjut unduh</p>
            </div>
            {opened && (
              <span className="font-mono text-[10px] font-semibold text-candy-lime">
                Siap diunduh
              </span>
            )}
          </div>
          <a
            href={opened ? href : undefined}
            download={opened && !external ? download : undefined}
            target={opened && external ? "_blank" : undefined}
            rel={opened && external ? "noopener noreferrer" : undefined}
            aria-disabled={!opened}
            tabIndex={opened ? undefined : -1}
            onClick={(event) => {
              if (!opened) {
                event.preventDefault();
                return;
              }
              void trackDownload();
              if (closeTimerRef.current !== null) {
                window.clearTimeout(closeTimerRef.current);
              }
              closeTimerRef.current = window.setTimeout(() => {
                closeTimerRef.current = null;
                onClose();
              }, 150);
            }}
            className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-bold transition-all ${
              opened
                ? "border-[#080A12] bg-candy-lime text-[#080A12] shadow-[3px_3px_0_#080A12] hover:-translate-y-0.5"
                : "cursor-not-allowed border-line bg-panel text-muted opacity-50"
            }`}
          >
            {opened ? (
              <Download className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4" aria-hidden="true" />
            )}
            Lanjut unduh
          </a>
        </div>

        <p className="mt-4 border-t-2 border-dashed border-line pt-3 text-[11px] leading-relaxed text-muted">
          TikTok tidak mengirim status follow ke situs ini. Tombol unduh aktif
          setelah kamu membuka TikTok dari sini.
        </p>
      </div>
    </dialog>
  );
}
