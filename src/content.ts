import type {
  AppRelease,
  SkillCategoryId,
  SkillEntry,
  SkillPack,
  SourceProject,
} from "./types";

export const campus = {
  name: "Institut Teknologi dan Bisnis Asia Malang",
  program: "Informatika",
  period: "2023–2027",
  ipk: "4.00",
};

export const sourceProjects: SourceProject[] = [
  {
    id: "umkmku",
    name: "UMKMku",
    repo: "https://github.com/Aliakbar23/UMKMku",
    description:
      "Web PWA untuk UMKM yang dibangun dengan TypeScript. Satu tempat untuk profil usaha, katalog, dan informasi yang mudah dibuka dari HP.",
    category: "web",
    language: "TypeScript",
    tags: ["PWA", "TypeScript", "UMKM"],
    image: "/projects/umkmku.webp",
    note: "Deploy demo UMKMku belum aktif; source code lengkap tersedia di GitHub.",
  },
  {
    id: "cleanweb",
    name: "CleanWeb",
    repo: "https://github.com/Aliakbar23/CleanWeb",
    description:
      "Portofolio interaktif bertema premium playful neo-brutalist, lengkap dengan aurora background, lightbox sertifikat, dan CLI simulator.",
    category: "web",
    language: "HTML",
    tags: ["HTML", "CSS", "JavaScript", "Portfolio"],
    image: "/projects/cleanweb.webp",
    liveUrl: "https://aliakbar23.github.io/CleanWeb/",
  },
  {
    id: "toolbox",
    name: "ToolBoxIDMaarb",
    repo: "https://github.com/Aliakbar23/ToolBoxIDMaarb",
    description:
      "24 tools utilitas yang berjalan 100% di browser: PDF, gambar, CSV, dan lainnya. Tanpa login, tanpa upload, bisa dipasang sebagai PWA.",
    category: "web",
    language: "HTML",
    tags: ["PWA", "Client-side", "Offline"],
    image: "/projects/toolbox.webp",
    liveUrl: "https://tool-box-id-maarb.vercel.app",
  },
  {
    id: "al-quran",
    name: "Al-Quran Digital",
    repo: "https://github.com/Aliakbar23/Al-Quran-Digital",
    description:
      "PWA Al-Quran offline-first dengan tajwid berwarna, tafsir Kemenag, jadwal sholat, audio multi-qari, dan tuntunan ibadah.",
    category: "web",
    language: "TypeScript",
    tags: ["Next.js", "PWA", "Offline", "Islami"],
    image: "/projects/al-quran.webp",
    liveUrl: "https://al-quran-digital-xi.vercel.app",
  },
  {
    id: "mylope",
    name: "Mylope",
    description:
      "Our Story: ruang privat untuk mencatat momen perjalanan berdua. Ringan, romantis, dan bisa dibuka langsung dari HP.",
    category: "web",
    language: "TypeScript",
    tags: ["PWA", "Journal", "TypeScript"],
    image: "/projects/mylope.webp",
    liveUrl: "https://mine-eta-ten.vercel.app",
    note: "Repo Mylope belum publik; untuk sekarang hanya versi live yang bisa dibuka.",
  },
  {
    id: "ali",
    name: "ali (My Journey v1)",
    repo: "https://github.com/Aliakbar23/ali",
    description:
      "Portofolio enam semester dengan jurnal, silabus, kuis interaktif, dan media proyek. Versi pertama dari website yang sedang kamu baca.",
    category: "web",
    language: "TypeScript",
    tags: ["React", "Vite", "Tailwind", "Motion"],
    image: "/projects/ali.webp",
    liveUrl: "https://ali-three-beta.vercel.app",
  },
  {
    id: "moneycontrol",
    name: "MONEYCONTROL-V.3",
    repo: "https://github.com/Aliakbar23/MONEYCONTROL-V.3",
    description:
      "Pencatat pemasukan dan pengeluaran dengan ringkasan visual. Demo live tersedia di Vercel dan bisa dipakai langsung dari browser.",
    category: "web",
    language: "HTML",
    tags: ["Web App", "Dashboard", "Vercel"],
    image: "/projects/dompetku.webp",
    liveUrl: "https://moneycontrol-v-3.vercel.app",
  },
  {
    id: "vrar",
    name: "VRAR",
    repo: "https://github.com/Aliakbar23/VRAR",
    description:
      "Virtual tour kampus interaktif berbasis WebVR dan A-Frame. Navigasi ruang 3D imersif langsung dari browser, tanpa aplikasi tambahan.",
    category: "web",
    language: "HTML",
    tags: ["A-Frame", "Three.js", "WebVR"],
    image: "/projects/vrar.webp",
    liveUrl: "https://aliakbar23.github.io/VRAR/",
  },
  {
    id: "bacaku",
    name: "BacaKu",
    repo: "https://github.com/Aliakbar23/Ebook-Apk-free",
    description:
      "Aplikasi pembaca ebook EPUB gratis untuk Android. Buku tersimpan lokal, tampilan responsif, dan nyaman dibaca dalam mode portrait.",
    category: "android",
    language: "TypeScript",
    tags: ["React Native", "Expo", "EPUB", "Android"],
    image: "/projects/bacaku.webp",
  },
  {
    id: "agrilog",
    name: "AgriLog",
    repo: "https://github.com/Aliakbar23/Agrilog",
    description:
      "Aplikasi Android untuk mengecek kesehatan tanaman dari foto dengan AI vision, plus papan harga komoditas Malang Raya. APK tersedia di halaman APK.",
    category: "android",
    language: "TypeScript",
    tags: ["React Native", "Gemini", "Supabase", "Android"],
    image: "/projects/agrilog.webp",
  },
  {
    id: "autofill",
    name: "FormPilot AI",
    repo: "https://github.com/Aliakbar23/AutoFill",
    description:
      "Ekstensi Chrome/Brave untuk auto-submit Google Form berulang dan mengisi form apa pun dengan AI. Animasi pengisian bisa diverifikasi, API key milik sendiri.",
    category: "ekstensi",
    language: "JavaScript",
    tags: ["Chrome", "Manifest V3", "AI", "MIT"],
    image: "/projects/formpilot.webp",
  },
  {
    id: "pintas",
    name: "Pintas",
    repo: "https://github.com/Aliakbar23/Pintas",
    description:
      "Konversi dan kelola file langsung dari Explorer. Offline, tanpa upload, tanpa akun, dan tanpa telemetry. Dibuat untuk Windows 10/11 x64.",
    category: "windows",
    language: "C#",
    tags: ["WPF", ".NET", "FFmpeg", "Windows"],
    image: "/projects/pintas.webp",
  },
];

export const skillCategories: Array<{
  id: SkillCategoryId;
  label: string;
  accent: string;
}> = [
  { id: "agent", label: "Agent & workflow", accent: "#C6F24E" },
  { id: "web", label: "Web & UI", accent: "#22D3EE" },
  { id: "video", label: "Video & konten", accent: "#FF7AC6" },
  { id: "riset", label: "Riset & tulisan", accent: "#FFA45C" },
  { id: "hemat", label: "Hemat token", accent: "#8B93FF" },
];

export const skillEntries: SkillEntry[] = [
  {
    repo: "Jakeschincariol/replica-skill",
    description:
      "Sebelas skill untuk membongkar lalu membangun ulang aplikasi: recon, arsitektur, desain, build, backend, tes, brand, sampai deploy.",
    category: "agent",
    install: "npx skills add Jakeschincariol/replica-skill",
    labels: ["populer"],
    note: "Mulai dari /replica-recon, lalu jalankan berurutan. Butuh Python 3.8+.",
    featured: true,
  },
  {
    repo: "anthropics/skills",
    description:
      "Skill resmi Anthropic untuk dokumen Word/PDF/Excel/PPT, kanvas desain, pembuat MCP, dan pembuat skill baru.",
    category: "agent",
    install: "npx skills add anthropics/skills",
    labels: ["resmi"],
    note: "Titik awal paling aman untuk belajar struktur SKILL.md.",
  },
  {
    repo: "obra/superpowers",
    description:
      "Alur kerja agent yang disiplin: brainstorming, rencana, tes dulu, review, baru mengubah kode.",
    category: "agent",
    install: "npx skills add obra/superpowers",
    labels: ["teruji", "populer"],
  },
  {
    repo: "addyosmani/agent-skills",
    description:
      "Kumpulan skill rekayasa perangkat lunak siap produksi dari Addy Osmani (tim Chrome Google).",
    category: "agent",
    install: "npx skills add addyosmani/agent-skills",
    labels: ["resmi", "populer"],
  },
  {
    repo: "thedotmack/claude-mem",
    description:
      "Ingatan proyek yang tersimpan antarsesi, jadi agent tidak perlu menjelaskan ulang konteks dari nol.",
    category: "agent",
    install: "npx skills add thedotmack/claude-mem",
    labels: ["populer"],
  },
  {
    repo: "nextlevelbuilder/ui-ux-pro-max-skill",
    description:
      "79 style, 192 palet produk, 74 font pairing, dan 119 guideline UX yang bisa dicari langsung oleh agent.",
    category: "web",
    install: "npx skills add nextlevelbuilder/ui-ux-pro-max-skill",
    labels: ["teruji", "populer"],
  },
  {
    repo: "emilkowalski/skills",
    description:
      "Membuat animasi UI terasa rapi: kapan bergerak, berapa lama, dan easing apa yang dipakai.",
    category: "web",
    install: "npx skills add emilkowalski/skills",
    labels: ["resmi"],
  },
  {
    repo: "greensock/gsap-skills",
    description:
      "Skill resmi tim GSAP untuk timeline, animasi scroll, plugin, dan setup React yang benar.",
    category: "web",
    install: "npx skills add greensock/gsap-skills",
    labels: ["resmi"],
  },
  {
    repo: "pbakaus/impeccable",
    description:
      "Kosakata desain untuk merapikan, menebalkan, atau menenangkan tampilan UI tanpa menebak-nebak.",
    category: "web",
    install: "npx skills add pbakaus/impeccable",
    labels: ["populer"],
  },
  {
    repo: "addyosmani/web-quality-skills",
    description:
      "Cek kualitas web ala Lighthouse: kecepatan, aksesibilitas, dan SEO sebelum naik produksi.",
    category: "web",
    install: "npx skills add addyosmani/web-quality-skills",
    labels: ["resmi"],
  },
  {
    repo: "vercel-labs/agent-skills",
    description:
      "Skill resmi Vercel untuk React, Next.js, dan deploy. Cocok kalau proyekmu memang tinggal di Vercel.",
    category: "web",
    install: "npx skills add vercel-labs/agent-skills",
    labels: ["resmi"],
  },
  {
    repo: "Leonxlnx/taste-skill",
    description:
      "Memberi agent selera desain: art direction, pemilihan referensi, dan cara menghindari hasil template.",
    category: "web",
    install: "npx skills add Leonxlnx/taste-skill",
    labels: ["populer"],
  },
  {
    repo: "remotion-dev/skills",
    description:
      "Membuat agent jadi editor motion graphic berbasis kode: teks kinetik, explainer, caption, intro logo.",
    category: "video",
    install: "npx skills add remotion-dev/skills",
    labels: ["resmi", "teruji"],
    note: "Butuh Node.js dan proyek Remotion.",
  },
  {
    repo: "heygen-com/hyperframes",
    description:
      "Editor video AI open-source dari HeyGen: tulis HTML, render jadi MP4. Bisa untuk motion graphic dan video data.",
    category: "video",
    install: "npx skills add heygen-com/hyperframes",
    labels: ["resmi", "populer"],
    note: "Butuh Node.js 22 ke atas.",
  },
  {
    repo: "elevenlabs/skills",
    description:
      "Suara AI, efek suara, dan transkrip dari ElevenLabs langsung lewat agent.",
    category: "video",
    install: "npx skills add elevenlabs/skills",
    labels: ["resmi"],
    note: "Butuh API key ElevenLabs.",
  },
  {
    repo: "zhouxiaoka/autoclip",
    description:
      "Memotong video panjang jadi klip pendek otomatis, lengkap subtitle, sampul, dan judul.",
    category: "video",
    install: "npx skills add zhouxiaoka/autoclip",
    labels: ["populer"],
    note: "Ada aplikasi desktop di halaman release.",
  },
  {
    repo: "mvanhorn/last30days-skill",
    description:
      "Riset topik dari Reddit, X, YouTube, dan Hacker News sebulan terakhir. Enak buat cari ide konten.",
    category: "riset",
    install: "npx skills add mvanhorn/last30days-skill",
    labels: ["populer"],
  },
  {
    repo: "blader/humanizer",
    description:
      "Menghapus ciri tulisan AI dari caption, naskah, atau artikel supaya terdengar lebih manusiawi.",
    category: "riset",
    install: "npx skills add blader/humanizer",
    labels: ["populer"],
  },
  {
    repo: "Imbad0202/academic-research-skills",
    description:
      "Riset akademik: mencari sumber, menulis, lalu mereview seperti reviewer jurnal.",
    category: "riset",
    install: "npx skills add Imbad0202/academic-research-skills",
    labels: ["populer"],
  },
  {
    repo: "tt-a1i/archify",
    description:
      "Mengubah ide, rencana, atau kode menjadi diagram interaktif yang enak dilihat dan dijelaskan.",
    category: "riset",
    install: "npx skills add tt-a1i/archify",
    labels: ["populer"],
  },
  {
    repo: "coreyhaines31/marketingskills",
    description:
      "Copywriting, SEO, dan optimasi konversi untuk landing page, konten, dan kampanye kecil.",
    category: "riset",
    install: "npx skills add coreyhaines31/marketingskills",
    labels: ["populer"],
  },
  {
    repo: "DietrichGebert/ponytail",
    description:
      "Membuat agent menulis kode sesingkat dan sesederhana mungkin. Berguna untuk melawan over-engineering.",
    category: "hemat",
    install: "npx skills add DietrichGebert/ponytail",
    labels: ["populer"],
  },
  {
    repo: "JuliusBrussee/caveman",
    description:
      "Jawaban super ringkas supaya hemat token dan kuota, tanpa kehilangan inti instruksi.",
    category: "hemat",
    install: "npx skills add JuliusBrussee/caveman",
    labels: ["populer"],
  },
];

export const skillPacks: SkillPack[] = [
  {
    id: "web",
    title: "Paket Website",
    description: "Desain, animasi, dan cek kualitas dalam satu alur.",
    accent: "#22D3EE",
    repos: [
      "nextlevelbuilder/ui-ux-pro-max-skill",
      "emilkowalski/skills",
      "addyosmani/web-quality-skills",
    ],
  },
  {
    id: "agent",
    title: "Paket Agent",
    description: "Skill resmi, alur kerja disiplin, dan kode yang tidak berlebihan.",
    accent: "#C6F24E",
    repos: [
      "anthropics/skills",
      "obra/superpowers",
      "DietrichGebert/ponytail",
    ],
  },
  {
    id: "konten",
    title: "Paket Konten",
    description: "Video berbasis kode, suara, dan tulisan yang tidak terasa AI.",
    accent: "#FF7AC6",
    repos: [
      "remotion-dev/skills",
      "elevenlabs/skills",
      "blader/humanizer",
    ],
  },
];

export const appReleases: AppRelease[] = [
  {
    id: "mpvdroid",
    name: "MpvDroid",
    platform: "android",
    fileName: "app-release.apk",
    fileUrl:
      "https://github.com/Aliakbar23/MpvDroid/releases/download/v1.0.0/app-release.apk",
    description:
      "Pemutar video & foto Android berbasis libmpv (Flutter). Update terbaru: pencarian & sortir tanggal, resume playback, skip intro, gesture 2.0x/volume/kecerahan, subtitle .srt/.ass/.vtt, serta streaming URL & YouTube.",
    version: "v1.0.0 · Update",
    fileSize: "94 MB",
    status: "active",
    image: "/projects/mpvdroid.webp",
    sourceUrl: "https://github.com/Aliakbar23/MpvDroid",
    notesUrl: "https://github.com/Aliakbar23/MpvDroid/releases/tag/v1.0.0",
  },
  {
    id: "bacaku",
    name: "BacaKu",
    platform: "android",
    fileName: "BacaKu.apk",
    fileUrl: "/download/BacaKu.apk",
    description:
      "Pembaca ebook EPUB gratis untuk Android. Buku tersimpan lokal, tampilan responsif, dan nyaman dibaca dalam mode portrait.",
    version: "v1.0.0",
    fileSize: "76 MB",
    status: "active",
    image: "/projects/bacaku.webp",
    sourceUrl: "https://github.com/Aliakbar23/Ebook-Apk-free",
    notesUrl: "https://github.com/Aliakbar23/Ebook-Apk-free/releases",
  },
  {
    id: "agrilog",
    name: "AgriLog",
    platform: "android",
    fileName: "AgriLog-1.0.0.apk",
    fileUrl:
      "https://github.com/Aliakbar23/Agrilog/releases/download/v1.0.0/application-c5f83fb0-f14c-43cb-be35-bae38ed6c950.apk",
    description:
      "Cek kesehatan tanaman dari foto dengan AI vision, plus papan harga komoditas Malang Raya. Bekerja di Android 8.0 ke atas.",
    version: "v1.0.0",
    fileSize: "110 MB",
    status: "active",
    image: "/projects/agrilog.webp",
    sourceUrl: "https://github.com/Aliakbar23/Agrilog",
    notesUrl: "https://github.com/Aliakbar23/Agrilog/releases/tag/v1.0.0",
  },
  {
    id: "pintas",
    name: "Pintas",
    platform: "windows",
    fileName: "Pintas-0.2.2-setup.exe",
    fileUrl:
      "https://github.com/Aliakbar23/Pintas/releases/download/v0.2.2/Pintas-0.2.2-setup.exe",
    description:
      "Konversi dan kelola file langsung dari Explorer. Offline, tanpa upload, tanpa akun. Installer resmi untuk Windows 10/11 x64.",
    version: "v0.2.2",
    fileSize: "256 MB",
    status: "active",
    image: "/projects/pintas.webp",
    sourceUrl: "https://github.com/Aliakbar23/Pintas",
    notesUrl: "https://github.com/Aliakbar23/Pintas/releases/tag/v0.2.2",
  },
];
