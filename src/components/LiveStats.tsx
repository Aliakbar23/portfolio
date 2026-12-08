import { useEffect, useState } from "react";
import {
  loadStats,
  STATS_UPDATED,
  type SiteStats,
} from "../utils/stats";

const numberFormat = new Intl.NumberFormat("id-ID");

export default function LiveStats() {
  const [stats, setStats] = useState<SiteStats | null>(null);

  useEffect(() => {
    let cancelled = false;

    const refresh = () => {
      void loadStats().then((next) => {
        if (!cancelled && next) setStats(next);
      });
    };

    refresh();
    window.addEventListener(STATS_UPDATED, refresh);

    return () => {
      cancelled = true;
      window.removeEventListener(STATS_UPDATED, refresh);
    };
  }, []);

  if (!stats) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <div className="flex items-center gap-1.5 rounded-full border border-candy-lime/25 bg-[#0B0E17]/90 px-3 py-1.5 font-mono text-[10px] shadow-[0_0_24px_rgba(198,242,78,0.08)] backdrop-blur sm:gap-2 sm:px-4 sm:text-[11px]">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-candy-lime opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-candy-lime" />
        </span>
        <span className="font-semibold tracking-[0.18em] text-candy-lime">LIVE</span>
        <span className="ml-0.5 font-bold text-ink">
          {numberFormat.format(stats.visits)}
        </span>
        <span className="text-muted">kunjungan</span>
        <span className="text-line">·</span>
        <span className="font-bold text-ink">
          {numberFormat.format(stats.downloads)}
        </span>
        <span className="text-muted">unduhan</span>
      </div>
    </div>
  );
}
