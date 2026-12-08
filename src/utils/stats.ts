const API = "https://abacus.jasoncameron.dev";
const NAMESPACE = "aliakbar23.github.io";
const VISITS_KEY = "my-journey-visits";
const DOWNLOADS_KEY = "my-journey-downloads";
const SESSION_KEY = "maarb_stats_counted";
const CACHE_KEY = "maarb_stats_cache";

export const STATS_UPDATED = "maarb:stats-updated";

const IS_LOCAL =
  import.meta.env.DEV ||
  /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

export interface SiteStats {
  visits: number;
  downloads: number;
}

async function counter(action: "hit" | "get", key: string): Promise<number | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch(`${API}/${action}/${NAMESPACE}/${key}`, {
      signal: controller.signal,
      keepalive: true,
    });
    if (response.status === 404) return 0;
    if (!response.ok) return null;
    const data = (await response.json()) as { value?: number };
    return typeof data.value === "number" ? data.value : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function countedThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markCounted() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

function readCache(): SiteStats | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SiteStats>;
    if (typeof parsed.visits !== "number" || typeof parsed.downloads !== "number") {
      return null;
    }
    return { visits: parsed.visits, downloads: parsed.downloads };
  } catch {
    return null;
  }
}

function writeCache(stats: SiteStats) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

async function visitCount(): Promise<number | null> {
  if (!IS_LOCAL && !countedThisSession()) {
    const value = await counter("hit", VISITS_KEY);
    if (value !== null) markCounted();
    return value;
  }
  return counter("get", VISITS_KEY);
}

export async function loadStats(): Promise<SiteStats | null> {
  const cached = readCache();
  const [visits, downloads] = await Promise.all([
    visitCount(),
    counter("get", DOWNLOADS_KEY),
  ]);

  if (visits === null) return cached;

  const next = {
    visits,
    downloads: downloads ?? cached?.downloads ?? 0,
  };
  writeCache(next);
  return next;
}

export async function trackDownload(): Promise<void> {
  if (!IS_LOCAL) await counter("hit", DOWNLOADS_KEY);
  window.dispatchEvent(new Event(STATS_UPDATED));
}
