import { Semester } from "../types";

/**
 * Resolves public asset paths cleanly for both root and relative (base: './') builds.
 */
export function assetUrl(path?: string): string {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:") ||
    path.startsWith("#")
  ) {
    return path;
  }
  const clean = path.startsWith("/") ? path.slice(1) : path;
  const base = import.meta.env.BASE_URL || "./";
  return base.endsWith("/") ? `${base}${clean}` : `${base}/${clean}`;
}

export const WORKSPACE_FILTERS = [
  { id: "Semua", label: "Semua", desc: "Seluruh semester, proyek, dan mata kuliah" },
  { id: "Web Dev", label: "Web Dev", desc: "HTML, CSS, JS, React, Laravel, API" },
  { id: "AI & Python", label: "AI & Python", desc: "Python, Machine Learning, Automasi" },
  { id: "Database", label: "Database", desc: "SQL, ERD, Normalisasi, Postgres" },
  { id: "Algoritma & OOP", label: "Algoritma & OOP", desc: "C, Java OOP, Struktur Data, Logika" },
] as const;

export type WorkspaceFilterId = (typeof WORKSPACE_FILTERS)[number]["id"];

/**
 * Checks whether a semester matches the selected IDE filter category.
 */
export function matchesSemesterFilter(sem: Semester, filter: string): boolean {
  if (filter === "Semua") return true;
  const lowercaseTags = sem.tags.map((t) => t.toLowerCase());

  if (filter === "Web Dev") {
    return lowercaseTags.some(
      (t) =>
        t.includes("web") ||
        t.includes("stack") ||
        t.includes("api") ||
        t.includes("laravel")
    );
  }
  if (filter === "AI & Python") {
    return lowercaseTags.some(
      (t) =>
        t.includes("ai") ||
        t.includes("machine") ||
        t.includes("python") ||
        t.includes("automation") ||
        t.includes("coder") ||
        t.includes("vibe")
    );
  }
  if (filter === "Database") {
    return lowercaseTags.some(
      (t) => t.includes("database") || t.includes("sql") || t.includes("stack")
    );
  }
  if (filter === "Algoritma & OOP") {
    return lowercaseTags.some(
      (t) =>
        t.includes("algoritma") ||
        t.includes("struktur") ||
        t.includes("oop") ||
        t.includes("logika") ||
        t.includes("pointer")
    );
  }
  return false;
}

/**
 * Checks whether an individual project matches a filter category using both its own tags/text and parent semester.
 */
export function matchesProjectFilter(
  projectText: string,
  projectTags: string[] | undefined,
  sem: Semester,
  filter: string
): boolean {
  if (filter === "Semua") return true;
  const hay = `${projectText} ${(projectTags || []).join(" ")}`.toLowerCase();

  if (filter === "Web Dev") {
    return (
      hay.includes("web") ||
      hay.includes("react") ||
      hay.includes("html") ||
      hay.includes("css") ||
      hay.includes("bootstrap") ||
      hay.includes("javascript") ||
      hay.includes("tailwind") ||
      hay.includes("vercel") ||
      hay.includes("landing") ||
      matchesSemesterFilter(sem, filter)
    );
  }
  if (filter === "AI & Python") {
    return (
      hay.includes("python") ||
      hay.includes("ai") ||
      hay.includes("machine learning") ||
      hay.includes("scikit") ||
      hay.includes("automasi") ||
      hay.includes("youtube") ||
      hay.includes("vibe")
    );
  }
  if (filter === "Database") {
    return (
      hay.includes("database") ||
      hay.includes("sql") ||
      hay.includes("erd") ||
      hay.includes("normalisasi") ||
      hay.includes("google sheet")
    );
  }
  if (filter === "Algoritma & OOP") {
    return (
      hay.includes("java") ||
      hay.includes("oop") ||
      hay.includes("gui") ||
      hay.includes("numerik") ||
      hay.includes("logika") ||
      hay.includes("matematika") ||
      hay.includes("ewb")
    );
  }
  return matchesSemesterFilter(sem, filter);
}

/**
 * Checks whether an individual course matches a filter category.
 */
export function matchesCourseFilter(
  courseName: string,
  courseDesc: string | undefined,
  sem: Semester,
  filter: string
): boolean {
  if (filter === "Semua") return true;
  const hay = `${courseName} ${courseDesc || ""}`.toLowerCase();

  if (filter === "Web Dev") {
    return (
      hay.includes("client side") ||
      hay.includes("server side") ||
      hay.includes("framework") ||
      hay.includes("web") ||
      hay.includes("interaksi manusia")
    );
  }
  if (filter === "AI & Python") {
    return (
      hay.includes("kecerdasan buatan") ||
      hay.includes("deep learning") ||
      hay.includes("data mining") ||
      hay.includes("computer vision") ||
      hay.includes("citra digital") ||
      hay.includes("statistik")
    );
  }
  if (filter === "Database") {
    return hay.includes("basis data") || hay.includes("data mining");
  }
  if (filter === "Algoritma & OOP") {
    return (
      hay.includes("algoritma") ||
      hay.includes("berorientasi objek") ||
      hay.includes("gui") ||
      hay.includes("numerik") ||
      hay.includes("diskrit") ||
      hay.includes("arsitek") ||
      hay.includes("rpl")
    );
  }
  return matchesSemesterFilter(sem, filter);
}
