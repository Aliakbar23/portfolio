export interface Project {
  name: string;
  description: string;
  image?: string;
  videoUrl?: string;
  videoUrl2?: string;
  workspaceImage?: string;
  backImage?: string;
  downloadUrl?: string;
  downloadUrl2?: string;
  projectUrl?: string;
  tags?: string[];
}

export interface SemImage {
  url: string;
  caption: string;
}

export interface StudyTopic {
  title: string;
  description: string;
  keyConcept: string;
}

export interface QuickQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;       // ringkasan singkat mengapa jawaban benar
  tutorial?: string[];       // langkah-langkah pembahasan detail (step-by-step)
}

// New interface for Course data
export interface Course {
  name: string;
  sks: number;
  grade: string;
  description?: string;
  topics?: StudyTopic[];
  quizzes?: QuickQuiz[];
}

export interface Material {
  name: string;
  description: string;
  iconName: string;
}

export interface Semester {
  id: string;
  number: string;
  colorKey: string;
  iconName: string;
  title: string;
  shortDesc: string;
  fullDescription: string[];
  topics: string[];
  tags: string[];
  materials: Material[];
  projects: Project[];
  images?: SemImage[]; // Optional images per semester
  courses?: Course[]; // Optional courses per semester
}

export interface Profile {
  name: string;
  program: string;
  period: string;
  github: string;
  portfolio: string;
  email?: string;
  linkedInUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  tagline?: string;
  bio?: string;
  skills?: string[];
}

export interface Stats {
  semesters: string;
  matkul: string;
  projects: string;
  lessons: string;
}

export type AppPlatform = "android" | "windows";

export interface AppRelease {
  id: string;
  name: string;
  platform: AppPlatform;
  fileName: string;
  fileUrl: string;
  description: string;
  version: string;
  fileSize: string;
  status: "active" | "coming_soon";
  image?: string;
  sourceUrl?: string;
  liveUrl?: string;
  notesUrl?: string;
}

export type SourceCategory = "web" | "android" | "windows" | "ekstensi";

export interface SourceProject {
  id: string;
  name: string;
  description: string;
  category: SourceCategory;
  language: string;
  tags: string[];
  image?: string;
  repo?: string;
  liveUrl?: string;
  note?: string;
}

export type SkillCategoryId = "agent" | "web" | "video" | "riset" | "hemat";

export interface SkillEntry {
  repo: string;
  description: string;
  category: SkillCategoryId;
  install: string;
  labels?: Array<"resmi" | "teruji" | "populer" | "komunitas">;
  note?: string;
  featured?: boolean;
}

export interface SkillPack {
  id: string;
  title: string;
  description: string;
  accent: string;
  repos: string[];
}

export interface PortfolioData {
  profile: Profile;
  semesters: Semester[];
  stats: Stats;
}
