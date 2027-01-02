export interface CommunityEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "Meetup" | "Workshop" | "Sharing Session";
  status: "upcoming" | "past";
  description: string;
  speaker?: string;
}

export interface RoleDivision {
  role: string;
  division: string;
  summary: string;
  responsibilities: string[];
}

export interface MemberTier {
  name: string;
  badge: string;
  description: string;
  criteria: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  content: string[];
}

export interface FocusTrack {
  id: string;
  label: string;
  headline: string;
  description: string;
  stack: string[];
}

export interface ShowcaseProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "Web App" | "Open Source" | "Mobile" | "Tools";
  status: "Live" | "Open Source" | "In Progress";
  author: string;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface DirectoryMember {
  id: string;
  name: string;
  role: string;
  tier: "Founder" | "Core Team" | "Member";
  location: string;
  bio: string;
  skills: string[];
  github?: string;
}

export const COMMUNITY_STATS = [
  { value: "Batch #1", label: "Founding Members" },
  { value: "Segera", label: "Kopdar Perdana" },
  { value: "Gratis", label: "Terbuka & Kolaboratif" },
];

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: "kopdar-01",
    title: "BojonegoroDev Kickoff & Tech Kopdar #1",
    date: "Segera Diumumkan",
    time: "19.00 - 21.00 WIB",
    location: "Bojonegoro (Kafe / Coworking Space)",
    type: "Meetup",
    status: "upcoming",
    description:
      "Perkenalan antar pegiat IT Bojonegoro, diskusi arah komunitas, dan sharing santai seputar karir & tech stack modern.",
    speaker: "Core Team BojonegoroDev",
  },
  {
    id: "workshop-nextjs",
    title: "Build Modern Web dengan Next.js & Firebase",
    date: "Coming Soon",
    time: "13.00 - 16.00 WIB",
    location: "Bojonegoro / Hybrid",
    type: "Workshop",
    status: "upcoming",
    description:
      "Hands-on membangun aplikasi web komunitas lengkap dengan autentikasi dan database real-time menggunakan Firebase.",
    speaker: "Open Call for Speaker",
  },
];

export const STRUCTURE_DIVISIONS: RoleDivision[] = [
  {
    role: "Lead & Community Coordinator",
    division: "Core Leadership",
    summary: "Menjaga visi, arah komunitas, dan menjalin kemitraan strategis lokal maupun regional.",
    responsibilities: [
      "Menyusun roadmap kegiatan bulanan komunitas",
      "Menjadi penghubung dengan kampus, UMKM, dan komunitas kota lain",
      "Memastikan ruang komunitas tetap inklusif dan aktif",
    ],
  },
  {
    role: "Event & Program",
    division: "Acara & Edukasi",
    summary: "Merancang kopdar rutin, workshop teknis, dan sesi berbagi materi.",
    responsibilities: [
      "Mengelola jadwal meetup dan mencari pemateri (Call for Speakers)",
      "Menyiapkan venue, rundown, dan dokumentasi acara",
      "Mengumpulkan feedback peserta setelah event",
    ],
  },
  {
    role: "Tech & Engineering",
    division: "Platform & Open Source",
    summary: "Mengembangkan website bojonegoro.dev dan proyek kolaborasi open-source komunitas.",
    responsibilities: [
      "Memelihara repositori website dan sistem keanggotaan",
      "Review pull request dari kontributor komunitas",
      "Menginisiasi proyek digital berdampak untuk Bojonegoro",
    ],
  },
  {
    role: "Media & Community",
    division: "Publikasi & Konten",
    summary: "Mengelola publikasi media sosial, rekap acara, dan menyambut anggota baru.",
    responsibilities: [
      "Membuat desain publikasi event dan konten edukasi",
      "Mengelola blog komunitas dan newsletter",
      "Onboarding anggota baru di grup diskusi",
    ],
  },
];

export const MEMBER_TIERS: MemberTier[] = [
  {
    name: "Gabung & Diskusi",
    badge: "Terbuka untuk Semua",
    description: "Langkah awal kenalan dengan teman satu frekuensi, tanya-jawab santai, dan ikut kopdar.",
    criteria: [
      "Daftar akun di website & gabung grup WhatsApp",
      "Perkenalkan diri dan bidang yang sedang diminati",
      "Ikut obrolan santai atau kopdar perdana nanti",
    ],
  },
  {
    name: "Kolaborasi & Ngoding Bareng",
    badge: "Proyek & Open Source",
    description: "Bangun portofolio bareng, kerjakan proyek lokal, dan pamerkan karyamu di Showcase.",
    criteria: [
      "Ajukan atau ikut kontribusi di proyek komunitas",
      "Bagikan karya pribadi untuk dapat feedback",
      "Belajar alur Git & Pull Request bersama",
    ],
  },
  {
    name: "Berbagi & Jadi Pemateri",
    badge: "Sharing & Mentoring",
    description: "Bagikan pengalamanmu lewat sharing session, tulisan jurnal, atau bantu jawab pertanyaan.",
    criteria: [
      "Usulkan topik atau jadi pemateri di acara kopdar",
      "Tulis artikel/catatan belajar di Jurnal komunitas",
      "Bantu anggota pemula saat sesi diskusi",
    ],
  },
];

export const FOCUS_TRACKS: FocusTrack[] = [
  {
    id: "web",
    label: "Web & Full-Stack",
    headline: "Bangun aplikasi web modern yang cepat dan scalable.",
    description:
      "Diskusi rutin seputar React, Next.js, TypeScript, backend API, hingga deployment ke cloud.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase"],
  },
  {
    id: "design",
    label: "UI/UX & Product",
    headline: "Rancang antarmuka yang rapi, intuitif, dan nyaman dipakai.",
    description:
      "Belajar design system, riset pengguna sederhana, prototyping di Figma, dan kolaborasi dev-designer.",
    stack: ["Figma", "Design System", "Prototyping", "Accessibility"],
  },
  {
    id: "mobile",
    label: "Mobile & Cross-Platform",
    headline: "Eksplorasi aplikasi Android, iOS, dan ekosistem mobile.",
    description:
      "Sharing pengalaman membangun aplikasi mobile untuk kebutuhan lokal, UMKM, hingga produk komersial.",
    stack: ["Flutter", "React Native", "Kotlin", "REST API"],
  },
  {
    id: "ai",
    label: "AI & Open Source",
    headline: "Kolaborasi proyek terbuka dan pemanfaatan AI yang praktis.",
    description:
      "Menginisiasi proyek open-source Bojonegoro serta membahas workflow AI untuk produktivitas developer.",
    stack: ["Open Source", "Git/GitHub", "LLM Workflow", "Automation"],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "kenapa-bojonegorodev-hadir",
    title: "Kenapa BojonegoroDev Hadir: Membangun Ekosistem Tech dari Daerah",
    excerpt:
      "Belajar coding dan membangun produk digital tidak harus menunggu pindah ke kota besar. Ini cerita awal di balik lahirnya BojonegoroDev.",
    author: "Tim Inisiator",
    date: "Desember 2026",
    category: "Komunitas",
    readTime: "4 menit baca",
    content: [
      "Banyak talenta digital di Bojonegoro—mulai dari pelajar SMK, mahasiswa, hingga pekerja remote—yang sebenarnya aktif berkarya, tetapi belum memiliki wadah berkumpul yang terstruktur.",
      "BojonegoroDev hadir sebagai ruang terbuka untuk saling mengenal, bertukar pengalaman, dan membangun kolaborasi nyata tanpa batasan level keahlian.",
      "Harapannya, dari kopdar kecil dan proyek open-source lokal, lahir lebih banyak karya digital yang berdampak langsung bagi masyarakat dan UMKM di Bojonegoro.",
    ],
  },
  {
    slug: "roadmap-belajar-web-modern",
    title: "Roadmap Praktis Belajar Web Development di Tahun 2026",
    excerpt:
      "Panduan ringkas buat kamu yang baru mulai dari HTML/CSS hingga siap membangun aplikasi full-stack dengan Next.js dan Firebase.",
    author: "Divisi Edukasi",
    date: "Desember 2026",
    category: "Tutorial",
    readTime: "6 menit baca",
    content: [
      "Mulai dari fondasi: pahami struktur HTML semantik, layouting CSS (Flexbox & Grid), serta dasar JavaScript modern sebelum melompat ke framework.",
      "Setelah nyaman dengan dasar, gunakan React dan TypeScript untuk membangun komponen UI yang terstruktur, lalu lanjutkan ke Next.js untuk routing dan rendering modern.",
      "Terakhir, pelajari integrasi database & autentikasi (seperti Firebase atau PostgreSQL) sambil membiasakan diri memakai Git untuk setiap proyek latihan.",
    ],
  },
  {
    slug: "tips-kontribusi-open-source-pertama",
    title: "Cara Melakukan Pull Request Pertama di Repo Komunitas",
    excerpt:
      "Takut salah saat pakai Git? Simak langkah sederhana berkontribusi langsung ke website BojonegoroDev lewat GitHub.",
    author: "Divisi Tech",
    date: "Desember 2026",
    category: "Open Source",
    readTime: "5 menit baca",
    content: [
      "Kontribusi open-source tidak harus langsung menulis fitur besar. Memperbaiki typo, merapikan dokumentasi, atau menambah data event sudah sangat membantu.",
      "Alurnya sederhana: Fork repositori, buat branch baru untuk perubahanmu, lakukan commit yang jelas, lalu buka Pull Request agar tim Tech dapat melakukan review.",
      "Di BojonegoroDev, setiap PR akan direview dengan ramah sehingga pemula bisa belajar praktik kolaborasi tim seperti di dunia kerja.",
    ],
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "bojonegoro-dev-portal",
    title: "BojonegoroDev Portal",
    tagline: "Platform resmi komunitas & direktori talenta teknologi Bojonegoro.",
    description:
      "Dibangun secara kolaboratif menggunakan Next.js App Router, Tailwind CSS, dan Firebase untuk menghubungkan developer lokal.",
    category: "Open Source",
    status: "Live",
    author: "Core Team BojonegoroDev",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase"],
    repoUrl: "https://github.com/bojonegorodev",
    demoUrl: "/",
  },
];

export const DIRECTORY_MEMBERS: DirectoryMember[] = [];

export const DISCORD_INVITE_URL = "https://discord.gg/rPAdUzMmWq";
