# PROJECT_CONTEXT.md — MY_JOURNEY.V.1

> **Tujuan file ini**: Memberikan ringkasan arsitektur & konteks lengkap agar AI/developer bisa langsung produktif tanpa membaca ulang semua file. Terakhir diperbarui: 2026-06-03.

---

## 1. Ringkasan Proyek

Website **portfolio interaktif** perjalanan belajar **Aliakbar** selama 6 semester kuliah Informatika (2023–2027). Tampilan dark futuristic/cyberpunk dengan animasi motion, kuis interaktif, dan media center (video, poster depan/belakang, workspace view).

- **URL Live**: https://ali-three-beta.vercel.app/
- **Bahasa UI**: Campuran Indonesia & Inggris (judul Inggris, deskripsi Indonesia)

---

## 2. Tech Stack

| Layer | Teknologi | Versi |
|-------|-----------|-------|
| Framework | React | 19.0.1 |
| Bundler | Vite | 6.2.3 |
| Language | TypeScript | ~5.8.2 |
| Styling | Tailwind CSS v4 (via `@tailwindcss/vite` plugin) | 4.1.14 |
| Animation | Motion (Framer Motion) — import dari `motion/react` | 12.23.24 |
| Icons | lucide-react | 0.546.0 |
| Fonts | Google Fonts: **Syne** (sans), **Syne Mono** (mono), **DM Sans** (body) |
| Deployment | Vercel |

### Dev Commands
```bash
npm run dev      # vite --port=3000 --host=0.0.0.0
npm run build    # vite build
npm run lint     # tsc --noEmit
```

### Prettier Config
```json
{ "semi": true, "singleQuote": false, "tabWidth": 2, "trailingComma": "es5" }
```
Plugin: `prettier-plugin-tailwindcss` (stylesheet: `./src/index.css`)

---

## 3. Struktur Folder

```
MY_JOURNEY.V.1/
├── index.html              # Entry HTML (lang="id"), loads Google Fonts, bg #080810
├── vite.config.ts           # React + TailwindCSS v4 plugin, alias @/ → root
├── tsconfig.json            # ES2022, bundler moduleResolution, jsx: react-jsx
├── package.json
├── metadata.json            # Project metadata untuk AI Studio
├── .prettierrc
├── .gitignore
├── PROJECT_CONTEXT.md       # ← File ini
│
├── public/                  # Static assets (images, video)
│   ├── logo.png             # Logo brand MAARB
│   ├── sem1.png … sem6.png  # Screenshot utama tiap semester
│   ├── sem1_ai_poster_front.jpg    # Adobe Illustrator poster (depan)
│   ├── sem1_ai_poster_back.jpg     # Adobe Illustrator poster (belakang)
│   ├── sem1_matchday_poster.jpg    # Poster Match Day hasil akhir (JPG)
│   ├── sem1_matchday_ppt.png       # Workspace PPT screenshot
│   ├── sem1_ppt_home.png           # Halaman utama PPT (thumbnail video)
│   └── semi_video.mp4              # Video tutorial desain PPT (~28MB)
│
└── src/
    ├── main.tsx             # React entry: StrictMode → <App />
    ├── App.tsx              # ~810 lines — Single-page app utama (semua section)
    ├── types.ts             # Semua TypeScript interfaces
    ├── portfolio.json       # Data konten utama (semesters, profile, stats)
    ├── courseSyllabus.ts    # ~2298 lines — Detail silabus, topik, dan kuis per mata kuliah
    ├── index.css            # Global CSS: variabel, animasi kustom, scrollbar
    └── components/
        ├── SemesterCard.tsx # ~149 lines — Card di timeline + getSemesterColors()
        └── SemesterDetail.tsx # ~1186 lines — Modal detail semester (3 tab)
```

---

## 4. Data Model (types.ts)

```typescript
// Proyek tugas per semester
interface Project {
  name: string;
  description: string;
  image?: string;           // Path gambar utama (/sem1.png)
  videoUrl?: string;        // Path video (/semi_video.mp4) → triggers VIDEO_FEED mode
  workspaceImage?: string;  // Gambar workspace PPT → triggers SPLIT_VIEW (final/workspace toggle)
  backImage?: string;       // Gambar sisi belakang → triggers DUAL_SIDE (front/back toggle)
  downloadUrl?: string;     // Path file download (/docs/semi_pai.pdf) → triggers DOWNLOAD_MODE
  projectUrl?: string;      // URL external website -> triggers WEB_VIEW mode
  tags?: string[];
}

interface SemImage { url: string; caption: string; }

interface StudyTopic {
  title: string;
  description: string;
  keyConcept: string;       // Konsep kunci ringkas
}

interface QuickQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tutorial?: string[];      // Step-by-step pembahasan detail
}

interface Course {
  name: string;
  sks: number;
  grade: string;            // "A", "B", "C", "D"
  description?: string;
  topics?: StudyTopic[];
  quizzes?: QuickQuiz[];
}

interface Material {
  name: string;
  description: string;
  iconName: string;         // Nama icon dari lucide-react (e.g. "Code2", "Database")
}

interface Semester {
  id: string;               // "semester-1" … "semester-6"
  number: string;           // "01" … "06"
  colorKey: string;         // "s1"…"s6" → maps to color palette
  iconName: string;         // Lucide icon name
  title: string;            // e.g. "The Beginning", "Vibe Coder Mode"
  shortDesc: string;
  fullDescription: string[];
  topics: string[];         // Filter categories: "web", "ai", "programming", etc.
  tags: string[];           // Display tags
  materials: Material[];    // Daftar mata kuliah ringkas (icon + desc)
  projects: Project[];
  images?: SemImage[];
  courses?: Course[];       // Data nilai akademik (SKS, grade)
}

interface Profile {
  name, program, period, github, portfolio: string;
  email?, linkedInUrl?, instagramUrl?, tiktokUrl?: string;
  tagline?, bio?: string;
  skills?: string[];
}

interface Stats { semesters, matkul, projects, lessons: string; }

interface PortfolioData { profile: Profile; semesters: Semester[]; stats: Stats; }
```

---

## 5. Arsitektur Komponen

```
App.tsx (root)
├── Navbar (fixed, transparent blur)
│   ├── Logo + brand name
│   ├── Desktop nav links (Timeline, About Me, GitHub, Kontak)
│   └── Mobile hamburger menu (AnimatePresence)
│
├── Hero Section (min-h-90dvh)
│   ├── Gradient glow backgrounds + grid overlay
│   ├── Hero heading: "BUILT FROM NOTHING / This Is My Journey"
│   ├── CTA buttons → scrollToId()
│   └── Stats bar (Semester, Matkul, Projects, Lessons)
│
├── About Me Section (collapsible, AnimatePresence)
│   ├── Bio text + contact links
│   └── Skills grid with dynamic icons (getSkillIcon())
│
├── Marquee Scroller (infinite horizontal scroll of semester names)
│
├── Timeline Section
│   ├── Search input (fuzzy search across all semester data)
│   ├── Filter buttons (Semua, Web Dev, AI & Python, Database, Algoritma & OOP)
│   ├── Spine line (vertical timeline connector, desktop only)
│   └── SemesterCard[] (filtered + searched)
│       └── onClick → setActiveSemester()
│
├── Footer
│   ├── Social media icons (LinkedIn, Instagram, TikTok)
│   └── CTA buttons (GitHub, Back to top)
│
├── SemesterDetail (modal overlay, AnimatePresence)
│   ├── 3 Tabs: "Jurnal & Materi" | "Mata Kuliah" | "Proyek & Galeri"
│   ├── Tab 1 - Journal: fullDescription + Materials grid + Images gallery
│   ├── Tab 2 - Courses: Interactive Learning Portal
│   │   ├── Course list with grades + IPS/GPA calculator
│   │   ├── Per-course detail panel (loads from courseSyllabus.ts)
│   │   ├── Study Topics accordion
│   │   └── QuickQuiz interactive (shake wrong, pulse correct)
│   ├── Tab 3 - Projects: Media Center
│   │   ├── Project list (left column)
│   │   └── Interactive Media Center (right column)
│   │       ├── VIDEO_FEED mode: <video> with poster
│   │       ├── DUAL_SIDE mode: Front/Back toggle (Adobe Illustrator)
│   │       ├── SPLIT_VIEW mode: Final/Workspace toggle (PPT)
│   │       └── STATIC_IMG mode: Single image viewer
│   ├── Prev/Next semester navigation
│   └── Lightbox overlay (zoomedImage)
│
└── Scroll-to-top FAB button
```

---

## 6. Warna & Design System

### Semester Color Palette (getSemesterColors in SemesterCard.tsx)

| colorKey | color (primary) | colorGlow (light) | RGB |
|----------|----------------|-------------------|-----|
| s1 | #FF4D6D | #FF8FA3 | 255, 77, 109 |
| s2 | #FF9E00 | #FFCA6E | 255, 158, 0 |
| s3 | #C8F03C | #E0FF80 | 200, 240, 60 |
| s4 | #00E5FF | #80F0FF | 0, 229, 255 |
| s5 | #BF6BFF | #DFA8FF | 191, 107, 255 |
| s6 | #00FFA3 | #80FFD0 | 0, 255, 163 |

### CSS Variables (index.css :root)

```
--bg: #080810        (latar utama)
--bg2: #0d0d1a       (footer, marquee)
--surf: #12121f      (card surfaces)
--surf2: #1a1a2e     (hover surfaces)
--b: rgba(255,255,255,0.06)   (border default)
--b2: rgba(255,255,255,0.11)  (border hover)
--t: #f0f0ff         (text primary)
--t2: #8080aa        (text secondary — BANYAK dipakai)
--t3: #40405a        (text tertiary/muted)
--s1…--s6, --s1g…--s6g: Semester colors (same as table above)
```

### Typography

| Var | Font | Usage |
|-----|------|-------|
| `--font-sans` | Syne | Headings, bold text, nav, brand |
| `--font-mono` | Syne Mono | Labels, tags, uppercase captions, code-like text |
| `--font-body` | DM Sans | Body text, descriptions |

### Custom Animations (index.css)
- `marquee`: Infinite horizontal scroll (14s)
- `shake`: Wrong quiz answer (0.2s × 2)
- `pulse-glow`: Correct quiz answer (emerald glow, 1.5s infinite)
- `float-slow-1/2`: Ambient glow blobs (14s/18s)
- `shimmer-sweep`: One-time metal/glass shine on entry (1.4s)
- `icon-pulse-glowing`: Pulsing icon glow (2s)
- `spin-slow`: Slow icon rotation (12s)

---

## 7. Data Flow

```
portfolio.json ──→ App.tsx (destructure: profile, semesters, stats)
                      │
                      ├─→ SemesterCard (receives: semester, onClick, index)
                      │
                      └─→ SemesterDetail (receives: semester, semesters, onNavigate, onClose)
                              │
                              └─→ courseSyllabus.ts (lookup by course.name)
                                   Returns: { description, topics[], quizzes[] }
```

### courseSyllabus.ts Structure
- Exported as `Record<string, CourseDetails>` where key = exact course name (e.g. `"Pendidikan Agama Islam"`)
- `CourseDetails = Omit<Course, "name" | "sks" | "grade">`
- Contains ~2298 lines covering ALL 38 courses across 6 semesters
- Each course has: description, 3-4 StudyTopics, 2-3 QuickQuizzes

---

## 8. Konvensi Kode & Pola Penting

### Styling
- **100% Tailwind CSS v4 utility classes** — TIDAK ada CSS modules, styled-components, atau inline style objects kecuali untuk dynamic colors
- Dynamic `style={{ color }}` digunakan untuk semester-specific colors yang tidak bisa di-hardcode di Tailwind
- Warna hex sering ditulis langsung di className: `text-[#8080AA]`, `bg-[#12121F]`
- Opacity sering pakai format: `bg-white/5`, `border-white/10`

### Animation
- Import dari `motion/react` (BUKAN `framer-motion`)
- `AnimatePresence` membungkus semua conditional renders (tabs, modals, menus)
- Entry/exit patterns konsisten: `initial={{ opacity: 0, y: 15 }}` → `animate={{ opacity: 1, y: 0 }}`

### Icon Pattern
- Static icons: import langsung dari `lucide-react`
- Dynamic icons (dari JSON `iconName`): `(LucideIcons as any)[iconName]` dengan fallback `LucideIcons.Rocket`

### State Management
- **Murni React useState** — tidak ada state management library
- State di App.tsx: `activeSemester`, `selectedFilter`, `searchQuery`, `mobileMenuOpen`, `showAboutSection`, `showScrollTop`
- State di SemesterDetail: `activeTab`, `zoomedImage`, `selectedCourse`, quiz states, `selectedProject`, `posterTab`, `posterSide`

### Project Media Center Modes
Ditentukan berdasarkan field yang ada di Project object:
1. **VIDEO_FEED**: `videoUrl` ada → `<video>` player (or `<iframe>` for Google Drive links)
2. **DUAL_SIDE**: `backImage` ada → toggle Depan/Belakang (Adobe Illustrator posters)
3. **SPLIT_VIEW**: `workspaceImage` ada → toggle Hasil Akhir/Workspace (PPT posters)
4. **DOWNLOAD_MODE**: `downloadUrl` ada → PDF preview iframe & premium download/copy link panel
5. **WEB_VIEW**: `projectUrl` ada → browser mockup interface with external link CTA
6. **STATIC_IMG**: Hanya `image` → single image viewer

Priority check order: `videoUrl` → `backImage` → `workspaceImage` → `downloadUrl` → `projectUrl` → fallback `image`

### Asset Naming Convention
```
/public/sem{N}.png                    # Screenshot utama semester N
/public/sem{N}_{nama_proyek}.jpg|png  # Asset proyek spesifik
/public/sem{N}_video.mp4              # Video proyek (note: typo "semi_video.mp4" exists)
```

---

## 9. Portfolio Data Ringkasan (portfolio.json)

### Profile
- **Nama**: Aliakbar
- **Program**: Informatika, 2023–2027
- **Email**: aliakbar14074@gmail.com
- **GitHub**: https://github.com/Aliakbar23
- **Skills**: React/Vite, Node.js, Laravel, Python, ML, MySQL/Postgres, C++/Java OOP, Automasi

### Semester Overview

| Sem | Title | colorKey | iconName | Materials | Projects | Key Topics |
|-----|-------|----------|----------|-----------|----------|------------|
| 01 | The Beginning | s1 | Sprout | 6 | 6 | Algoritma C, Desain Grafis (AI & PPT), Video, Makalah PAI & Math (PDF), Simulasi Arkom EWB |
| 02 | Getting Deeper | s2 | Ruler | 6 | 3 | Java OOP, Struktur Data, Numerik, IMK |
| 03 | Level Up | s3 | Zap | 6 | 4 | HTML/CSS/JS, PHP MySQL, Web Dev, Java GUI, SQL |
| 04 | Building Things | s4 | Wrench | 7 | 4 | VR/AR, CAD, Web Dev |
| 05 | AI Era Begins | s5 | Bot | 7 | 4 | Python ML, YouTube Automation, Web Money Management, Deep Learning |
| 06 | Vibe Coder Mode | s6 | Rocket | 6 | 1 | React + TypeScript, Tailwind v4, Motion, Vibe Coding, Vercel |

### Stats: 6 Semesters, 38 Matkul, 22 Projects, ∞ Lessons

---

## 10. Semester 1 Projects (Detail — paling kompleks secara media)

| # | Project Name | Media Mode | Fields |
|---|-------------|------------|--------|
| 1 | Desain Gift Voucher F45 — Adobe Illustrator | DUAL_SIDE | `image` + `backImage` |
| 2 | Poster Match Day — Indonesia vs Thailand | SPLIT_VIEW | `image` + `workspaceImage` |
| 3 | Video Pembuatan Desain di PowerPoint | VIDEO_FEED | `image` (poster) + `videoUrl` |
| 4 | Tugas Makalah Pendidikan Agama Islam | DOWNLOAD_MODE | `downloadUrl` |
| 5 | Tugas Matematika Dasar | DOWNLOAD_MODE | `downloadUrl` |
| 6 | Simulasi Rangkaian Logika Digital — Electronics Workbench (EWB) | VIDEO_FEED | `image` (poster) + `videoUrl` |

---

## 11. Semester 2 Projects (Detail)

| # | Project Name | Media Mode | Fields | Thumbnail |
|---|-------------|------------|--------|-----------|
| 1 | Sistem Informasi Akademik Berbasis OOP Java | DOWNLOAD_MODE | `downloadUrl` + `image` | `/sem2_java_oop.png` |
| 2 | Penyelesaian Matematis Secara Numerik — Simpson 1/3 & Trapezoid | DOWNLOAD_MODE | `downloadUrl` + `image` | `/sem2_numerik.png` |
| 3 | Analisis & Rancangan UI/UX Aplikasi Sewa Lapangan | DOWNLOAD_MODE | `downloadUrl` + `downloadUrl2` + `image` | `/sem2_imk.png` |

**Gallery images**: 3 entri (sem2_java_oop.png, sem2_numerik.png, sem2_imk.png) — masing-masing per proyek, TIDAK lagi menggunakan `/sem2.png`.

---

## 12. Semester 3 Projects (Detail)

| # | Project Name | Media Mode | Fields | Thumbnail |
|---|-------------|------------|--------|-----------|
| 1 | Website Interaktif Client-Side Programming (UAS-CSP) | WEB_VIEW | `projectUrl` + `image` | `/sem3_csp.png` |
| 2 | Website Portofolio Responsif — Bootstrap | WEB_VIEW | `projectUrl` + `image` | `/sem3_bootstrap.png` |
| 3 | Video Penjelasan & Demonstrasi Pemrograman GUI Java | VIDEO_FEED | `image` + `videoUrl` (Google Drive embed) | `/sem3_gui_java.png` |
| 4 | Laporan Perancangan & Implementasi Basis Data Relasional | DOWNLOAD_MODE | `downloadUrl` + `image` | `/sem3_database.png` |

**Gallery images**: 4 entri (sem3_csp.png, sem3_bootstrap.png, sem3_gui_java.png, sem3_database.png) — masing-masing per proyek, TIDAK lagi menggunakan `/sem3.png`.

---

## 13. Semester 4 Projects (Detail)

| # | Project Name | Media Mode | Fields |
|---|-------------|------------|--------|
| 1 | Virtual Reality & Augmented Reality (VR/AR) - Tour Kampus Interaktif | WEB_VIEW | `projectUrl` + `image` |
| 2 | Desain 3D Rumah Tinggal Sederhana — CAD | STATIC_IMG | `image` |
| 3 | Website Portofolio Perjalanan Belajar Interaktif (My Journey v1) | WEB_VIEW | `projectUrl` + `image` |
| 4 | Website Dark Blush Landing Page | WEB_VIEW | `projectUrl` + `image` |

## 15. Semester 6 Projects (Detail)

| # | Project Name | Media Mode | Fields | Thumbnail |
|---|-------------|------------|--------|-----------|
| 1 | Learning Journey Interactive Website (MY JOURNEY v1) | WEB_VIEW | `projectUrl` + `image` | `/sem6_learning_journey.png` |

**Catatan**: 2 proyek placeholder (Dompetku & YouTube Automation Dashboard) **dihapus** karena belum ada proyek nyata. Semester 6 hanya 1 proyek aktif saat ini.

---

## 16. Hal Penting / Gotchas

1. **Tailwind v4**: Menggunakan `@tailwindcss/vite` plugin (bukan PostCSS). Import: `@import "tailwindcss"` di index.css.
2. **Motion import**: `from "motion/react"` — BUKAN `"framer-motion"`.
3. **No routing**: Single-page app tanpa React Router. Navigasi via scroll (`scrollToId()`) dan state toggle.
4. **courseSyllabus.ts sangat besar** (~134KB, 2298 lines). Lookup by exact course name string.
5. **All grades are "A"** — GPA/IPS selalu 4.00 untuk semua semester saat ini.
6. **Typo "semi_video.mp4"**: Filename seharusnya "sem1_video.mp4" tapi sudah di-commit sebagai "semi_video.mp4".
7. **SemesterDetail.tsx sangat besar** (~1186 lines) — berisi 3 tab lengkap dengan semua logic.
8. **Image zoom**: Lightbox overlay di SemesterDetail menggunakan `zoomedImage` state (SemImage | null).
9. **Filter matching**: matchesFilter() di App.tsx cocokkan filter label ke semester.tags via lowercased .includes().
10. **Semester navigation**: Prev/Next di SemesterDetail reset activeTab ke "journal".

---

## 17. Rencana Pengembangan (Konteks Ongoing)

User menambahkan proyek & tugas per semester secara bertahap:
- ✅ Semester 1: 6 proyek selesai (Illustrator poster, PPT poster, PPT video, Makalah PAI, Tugas Matematika, Simulasi Arkom EWB video)
- ✅ Semester 2: 3 proyek selesai + thumbnail AI per proyek (`/sem2_java_oop.png`, `/sem2_numerik.png`, `/sem2_imk.png`)
- ✅ Semester 3: 4 proyek selesai + thumbnail AI per proyek (`/sem3_csp.png`, `/sem3_bootstrap.png`, `/sem3_gui_java.png`, `/sem3_database.png`)
- ✅ Semester 4: 4 proyek selesai + thumbnail AI per proyek (`/sem4_vrar.png`, `/sem4_cad_house.png`, `/sem4_ali_three_beta.png`, `/sem4_darkkk_blush.png`)
- ✅ Semester 5: 4 proyek selesai + thumbnail AI per proyek (`/sem5_youtube_bot.png`, `/sem5_ml_property.png`, `/sem5_money_management.png`, `/sem5_money_control.png`)
- ✅ Semester 6: 1 proyek aktif (Learning Journey Website — `/sem6_learning_journey.png`). 2 placeholder (Dompetku & YouTube Dashboard) dihapus karena belum ada proyek nyata.
- User akan mengirim aset (gambar, video, poster) secara bertahap per semester
- Setiap proyek baru perlu: update `portfolio.json`, copy aset ke `/public/`, dan mungkin tambah field baru di `types.ts` + handler di `SemesterDetail.tsx`

### Thumbnail Assets Summary (public/)

| Semester | File | Proyek |
|----------|------|--------|
| Sem 1 | `/sem1_*.png` | 6 files (poster-illustrator, poster-ppt, dll.) |
| Sem 2 | `/sem2_java_oop.png` | OOP Java |
| Sem 2 | `/sem2_numerik.png` | Metode Numerik |
| Sem 2 | `/sem2_imk.png` | UI/UX Sewa Lapangan |
| Sem 3 | `/sem3_csp.png` | CSP Web |
| Sem 3 | `/sem3_bootstrap.png` | Bootstrap Portofolio |
| Sem 3 | `/sem3_gui_java.png` | GUI Java Swing |
| Sem 3 | `/sem3_database.png` | Basis Data ERD |
| Sem 4 | `/sem4_vrar.png` | VR/AR Tour Kampus |
| Sem 4 | `/sem4_cad_house.png` | CAD 3D Rumah |
| Sem 4 | `/sem4_ali_three_beta.png` | Portfolio Pribadi |
| Sem 4 | `/sem4_darkkk_blush.png` | Dark Blush Web |
| Sem 5 | `/sem5_youtube_bot.png` | YouTube Bot |
| Sem 5 | `/sem5_ml_property.png` | ML Property |
| Sem 5 | `/sem5_money_management.png` | Money Management |
| Sem 5 | `/sem5_money_control.png` | Money Control v3 |
| Sem 6 | `/sem6_learning_journey.png` | MY JOURNEY v1 |
