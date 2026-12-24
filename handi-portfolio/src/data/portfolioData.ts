export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  period: string;
  overview: string;
  details: string;
  challenges: string[];
  solutions: string[];
  impactMetrics: { label: string; value: string }[];
  tools: string[];
  image: string;
  badge: string;
  accent: string;
}

export interface SkillItem {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  iconName: string;
  color: string;
}

export interface TimelineItem {
  period: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
  type: 'career' | 'education';
}

export const HERO_DATA = {
  name: "HANDI FAUZI HARAHAP",
  bgName: "HANDI HARAHAP",
  monogram: "HFH",
  title: "BUSINESS MANAGEMENT & DIGITAL MARKETING SPECIALIST",
  subtitle: "PROJECT & OPERATIONS LEADER",
  headlinePre: "I BUILD SCALABLE BUSINESS OPERATIONS & SMART GROWTH.",
  headlineMain: "BUSINESS & DIGITAL",
  headlineHighlight: "SPECIALIST",
  intro: "I build scalable business operations, high-converting digital marketing strategies, and smart AI & workflow automations that turn complex operations into measurable growth.",
  handwrittenTagline: "Smart Strategy, Real Growth",
  status: "AVAILABLE FOR NEW PROJECTS & STRATEGIC CONSULTING",
  services: [
    { id: "01", name: "BUSINESS MANAGEMENT", desc: "Corporate strategy, operational SOPs, fiscal budgeting & supply chain pricing architecture." },
    { id: "02", name: "DIGITAL MARKETING", desc: "Data-driven funnels, brand positioning, GA4/GTM analytics & performance advertising." },
    { id: "03", name: "AI & WORKFLOW AUTOMATION", desc: "Eliminating manual bottlenecks with Gemini, Asana, Google Workspace & Paper.id." }
  ]
};

export const STATS_DATA = [
  {
    value: "10+",
    label: "YEARS OF EXPERIENCE",
    description: "Manajemen Bisnis, Proyek Nasional & Digital Marketing",
    icon: "Briefcase"
  },
  {
    value: "50+",
    label: "PROJECTS COMPLETED",
    description: "Proyek Energi BUMN, Kampanye Digital & Sistem Otomasi",
    icon: "FolderCheck"
  },
  {
    value: "30+",
    label: "CLIENTS & PARTNERS",
    description: "Mitra Korporasi, F&B, Agribisnis & Government",
    icon: "Users"
  },
  {
    value: "100%",
    label: "WORKFLOW EFFICIENCY",
    description: "Pangkas Kerja Manual dengan AI & Otomasi",
    icon: "Zap"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "bensfarm",
    number: "01",
    title: "BENSFARM",
    subtitle: "Agribusiness Scaling & Corporate Strategy",
    category: "Agribusiness & Corporate Strategy",
    role: "General Manager (2018–2022) → Direktur (2022–2024) → Owner (2024–Present)",
    period: "2018 – Present",
    badge: "AGRIBUSINESS SCALING",
    overview: "Led end-to-end agribusiness and livestock growth from daily operations to corporate strategy. Built budgeting systems, pricing structures, integrated delivery logistics, and strategic B2B partnerships for long-term profitability.",
    details: "Memimpin pertumbuhan perusahaan agribisnis dan peternakan dari operasional harian hingga arah strategis korporasi. Menyusun perencanaan anggaran (budgeting), analisis struktur harga (pricing strategy), sistem logistik pengiriman terpadu, serta membangun kemitraan strategis dengan pemasok dan klien B2B untuk menjaga profitabilitas jangka panjang.",
    challenges: [
      "Volatile livestock feed costs and seasonal market demand fluctuations.",
      "Complex logistical fulfillment across multi-regional distribution hubs.",
      "Transitioning from founder-led operations into structured corporate governance."
    ],
    solutions: [
      "Architected dynamic pricing matrix linking raw material costs to real-time sales margins.",
      "Centralized delivery scheduling and cold-chain route planning.",
      "Formalized operational SOPs, fiscal budgeting, and KPI tracking across all farm branches."
    ],
    impactMetrics: [
      { label: "Executive Leadership", value: "6+ Years" },
      { label: "Logistics Reliability", value: "99.4%" },
      { label: "B2B Retention Rate", value: "92%" }
    ],
    tools: ["Mekari Jurnal", "Google Sheets Advanced Modeling", "ERP Logistics", "SOP Frameworks"],
    image: "./assets/bensfarm.jpg",
    accent: "#2563EB"
  },
  {
    id: "hero-catering",
    number: "02",
    title: "HERO.CATERING (HERO.CA)",
    subtitle: "Culinary Brand & Workflow Automation",
    category: "Culinary Brand & Workflow Automation",
    role: "Owner & Business / Digital Marketing Specialist (2024–Present)",
    period: "2024 – Present",
    badge: "WORKFLOW AUTOMATION",
    overview: "Built brand identity from scratch, designed digital pricing catalogs, and engineered two-way task synchronization between Google Workspace and Asana, integrated with automated digital invoicing (Paper.id).",
    details: "Membangun identitas brand kuliner dari nol, merancang katalog harga digital, serta mengembangkan sistem sinkronisasi tugas dua arah antara Google Workspace dan Asana. Mengintegrasikan penagihan digital otomatis (Paper.id) untuk mempercepat alur pemesanan hingga pelunasan klien.",
    challenges: [
      "Manual order taking through WhatsApp causing frequent order miscommunications and kitchen delays.",
      "Slow paper-based invoicing creating uncollected receivables and cashflow lag.",
      "Lack of unified event scheduling between sales reps and kitchen production staff."
    ],
    solutions: [
      "Built automated two-way sync pipelines connecting client intake forms directly to Asana boards.",
      "Implemented Paper.id digital invoicing with automated WhatsApp payment reminder triggers.",
      "Designed high-converting interactive digital pricing catalogs and social ad funnels."
    ],
    impactMetrics: [
      { label: "Order Lead Time", value: "-70%" },
      { label: "Order Discrepancies", value: "0%" },
      { label: "Invoice Settlement", value: "3x Faster" }
    ],
    tools: ["Asana API", "Google Workspace Automation", "Paper.id", "Canva Pro", "Meta Ads"],
    image: "./assets/heroca.jpg",
    accent: "#38BDF8"
  },
  {
    id: "pertamina-pge",
    number: "03",
    title: "Pertamina Geothermal Energy (PGE)",
    subtitle: "National Energy Infrastructure Projects",
    category: "Enterprise Project & HSE Operations",
    role: "Project Manager at Tirta Wijaya Karya (2016–2018)",
    period: "2016 – 2018",
    badge: "BUMN INFRASTRUCTURE",
    overview: "Directed national state-owned geothermal energy infrastructure projects (PGE Kerinci & PGE Lumut Balai) adhering to strict HSE safety standards, schedules, and budgets while acting as main liaison between field teams, subcontractors, and PGE.",
    details: "Memimpin eksekusi proyek infrastruktur energi berskala nasional milik BUMN (PGE Kerinci & PGE Lumut Balai) sesuai standar keselamatan kerja (HSE), jadwal ketat, dan anggaran proyek. Bertindak sebagai penghubung utama (liaison) antara tim lapangan, subkontraktor, manajemen, dan pihak PGE.",
    challenges: [
      "High-risk geothermal mountainous terrain with hazardous volcanic gas environments.",
      "Rigorous zero-tolerance BUMN safety protocols, tight deadlines, and multidisciplinary teams.",
      "Navigating intricate stakeholder approvals across state enterprises, engineers, and local subcontractors."
    ],
    solutions: [
      "Enforced daily HSE briefings, hazard identification audits, and real-time safety reporting.",
      "Established milestones-driven critical path scheduling to prevent downtime during harsh weather.",
      "Served as primary liaison bridge aligning technical engineering outputs with PGE corporate directives."
    ],
    impactMetrics: [
      { label: "Critical HSE Incidents", value: "Zero" },
      { label: "National Sites", value: "Kerinci & Lumut Balai" },
      { label: "Schedule Adherence", value: "100%" }
    ],
    tools: ["Project Gantt Scheduling", "HSE Auditing Systems", "Technical QA/QC", "Field Resource Management"],
    image: "./assets/pertamina-pge.jpg",
    accent: "#1D4ED8"
  },
  {
    id: "hrp-house",
    number: "04",
    title: "HRP House & AI Ecosystem",
    subtitle: "Hospitality, Analytics & AI Workflow",
    category: "Hospitality, Analytics & AI Workflow",
    role: "Owner & Digital Marketing Specialist (2024–Present)",
    period: "2024 – Present",
    badge: "AI & ANALYTICS",
    overview: "Managed hospitality/property operations (HRP House) while orchestrating a data-driven digital marketing ecosystem using AI for campaign production, market research, and multi-channel content automation.",
    details: "Mengelola operasional unit properti/hospitality (HRP House) sekaligus mengorkestrasi ekosistem pemasaran digital berbasis data menggunakan AI untuk produksi materi kampanye, riset pasar, serta otomasi publikasi konten lintas kanal.",
    challenges: [
      "High guest acquisition costs on third-party OTA platforms.",
      "Time-consuming manual creation of multi-channel promotional copy and visual marketing assets.",
      "Lack of unified tracking connecting social traffic to actual confirmed bookings."
    ],
    solutions: [
      "Engineered automated AI prompt workflows (Gemini + ChatGPT + Goblin.tools) for content generation.",
      "Implemented GA4 enhanced ecommerce tracking, custom conversion events, and GTM data layers.",
      "Streamlined guest check-in/out workflows and automated feedback loops."
    ],
    impactMetrics: [
      { label: "Content Production Velocity", value: "3x" },
      { label: "Direct Booking Growth", value: "+45%" },
      { label: "Conversion Tracking", value: "GA4 / GTM" }
    ],
    tools: ["Google Analytics 4", "Google Tag Manager", "Gemini AI", "ChatGPT", "Todoist AI"],
    image: "./assets/hrp-house.jpg",
    accent: "#60A5FA"
  }
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: "gen-ai",
    name: "Generative AI",
    subtitle: "Gemini, ChatGPT & Prompt Engineering",
    category: "AI & Automation",
    iconName: "Sparkles",
    color: "#38BDF8"
  },
  {
    id: "google-workspace",
    name: "Google Workspace",
    subtitle: "Workflow & Docs Automation",
    category: "Productivity",
    iconName: "FileSpreadsheet",
    color: "#60A5FA"
  },
  {
    id: "asana-notion",
    name: "Asana & Notion",
    subtitle: "Project & Ops Management",
    category: "Operations",
    iconName: "Kanban",
    color: "#3B82F6"
  },
  {
    id: "ga4-gtm",
    name: "GA4 & GTM",
    subtitle: "Web & Campaign Analytics",
    category: "Marketing",
    iconName: "BarChart3",
    color: "#2563EB"
  },
  {
    id: "paper-id",
    name: "Paper.id",
    subtitle: "Digital Invoicing & Billing",
    category: "Finance Tech",
    iconName: "Receipt",
    color: "#38BDF8"
  },
  {
    id: "mekari",
    name: "Mekari Jurnal & Talenta",
    subtitle: "Finance & HR Systems",
    category: "Enterprise ERP",
    iconName: "Layers",
    color: "#93C5FD"
  },
  {
    id: "canva-ps",
    name: "Canva & Photoshop",
    subtitle: "Brand & Visual Design",
    category: "Creative",
    iconName: "Palette",
    color: "#60A5FA"
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    subtitle: "Digital Storefront & Pricing",
    category: "Sales Strategy",
    iconName: "ShoppingBag",
    color: "#38BDF8"
  }
];

export const WORK_PROCESS_STEPS = [
  {
    step: "01",
    name: "AUDIT",
    title: "OPERATIONAL AUDIT",
    description: "Analyze current business operations, market positioning & workflow bottlenecks.",
    indonesian: "Analisis operasional bisnis, posisi pasar & hambatan kerja.",
    icon: "SearchCheck",
    color: "#38BDF8"
  },
  {
    step: "02",
    name: "STRATEGIZE",
    title: "GROWTH ROADMAP",
    description: "Design a lean, high-impact marketing & management roadmap tailored to business goals.",
    indonesian: "Rancang peta jalan pemasaran & manajemen berdampak tinggi.",
    icon: "Compass",
    color: "#60A5FA"
  },
  {
    step: "03",
    name: "AUTOMATE",
    title: "AI & WORKFLOW EXECUTION",
    description: "Execute brand assets, campaigns & smart AI-powered workflow automations.",
    indonesian: "Eksekusi brand, kampanye & sistem otomasi berbasis AI.",
    icon: "Cpu",
    color: "#2563EB"
  },
  {
    step: "04",
    name: "MEASURE",
    title: "DATA & ANALYTICS",
    description: "Track real-time data via analytics (GA4/GTM) to optimize conversions & ROI.",
    indonesian: "Pantau data via analitik (GA4/GTM) untuk optimasi konversi.",
    icon: "LineChart",
    color: "#38BDF8"
  },
  {
    step: "05",
    name: "SCALE",
    title: "SYSTEM HANDOVER & SOP",
    description: "Hand over a ready-to-scale system with clear SOPs for sustainable growth.",
    indonesian: "Serahkan sistem siap tumbuh beserta SOP yang jelas.",
    icon: "Rocket",
    color: "#93C5FD"
  }
];

export const CAREER_TIMELINE: TimelineItem[] = [
  {
    period: "2024 – Present",
    role: "Owner & Business Management / Digital Marketing Specialist",
    company: "BENSFARM • HRP House • HERO.CA (HERO.CATERING)",
    description: "Manajemen multi-bisnis (agribisnis, properti/hospitality, kuliner), strategi pemasaran digital B2B/B2C, implementasi AI & otomasi sistem kerja.",
    highlights: [
      "Orchestrating three multi-sector business entities under unified operational standards.",
      "Engineered automated task synchronization between Google Workspace and Asana with Paper.id billing.",
      "Directing AI-driven performance marketing campaigns with GA4 and GTM conversion tracking."
    ],
    type: "career"
  },
  {
    period: "2022 – 2024",
    role: "Direktur",
    company: "BENSFARM",
    description: "Menetapkan arah strategis perusahaan, ekspansi kemitraan korporasi, tata kelola keuangan, dan pengawasan profitabilitas.",
    highlights: [
      "Expanded corporate B2B supply partnerships and secured long-term client procurement contracts.",
      "Implemented comprehensive budgeting frameworks and profit-margin optimization models.",
      "Supervised managerial heads across operational, supply chain, and marketing divisions."
    ],
    type: "career"
  },
  {
    period: "2018 – 2022",
    role: "General Manager",
    company: "BENSFARM",
    description: "Memimpin operasional harian peternakan & pertanian, kontrol kualitas, rantai pasok (supply chain), budgeting, dan struktur harga.",
    highlights: [
      "Managed daily livestock farming operations with end-to-end quality assurance.",
      "Established integrated delivery logistics network ensuring perishable delivery reliability.",
      "Constructed tiered pricing structures based on real-time input feed costs and market elasticity."
    ],
    type: "career"
  },
  {
    period: "2016 – 2018",
    role: "Project Manager",
    company: "TIRTA WIJAYA KARYA (Proyek Pertamina Geothermal Energy – Lumut Balai & Kerinci)",
    description: "Memimpin eksekusi proyek lapangan BUMN energi, standar HSE, alokasi SDM, mitigasi risiko teknis, dan penghubung utama klien.",
    highlights: [
      "Directed high-risk national geothermal energy projects in Lumut Balai & Kerinci.",
      "Achieved 100% adherence to rigorous BUMN HSE safety protocols with zero critical incidents.",
      "Acted as lead liaison bridging field teams, specialized subcontractors, and PGE top management."
    ],
    type: "career"
  },
  {
    period: "2015",
    role: "Project Supervisor & Operations Staff",
    company: "TIRTA WIJAYA KARYA",
    description: "Pengawasan kualitas lapangan sesuai SOP, pencatatan logistik material, dan pelaporan progres proyek.",
    highlights: [
      "Monitored on-site construction standards, safety checkpoints, and subcontractor deliverables.",
      "Managed material logistics registries and daily operational progress reporting to lead PM."
    ],
    type: "career"
  }
];

export const EDUCATION_DATA = [
  {
    degree: "Sarjana (S1) Teknologi Hasil Perikanan",
    institution: "Institut Pertanian Bogor (IPB University)",
    period: "2009 – 2014",
    highlights: "Leadership development, quality assurance methodologies, research design & analytical thinking."
  },
  {
    degree: "Jurusan IPA",
    institution: "SMA Negeri 3 Bogor",
    period: "2006 – 2009",
    highlights: "Natural Sciences curriculum, analytical problem solving, and student organization involvement."
  },
  {
    degree: "Jurusan IPA",
    institution: "SMP Negeri 2 Bogor",
    period: "2003 – 2006",
    highlights: "Foundational academic excellence and leadership activities."
  },
  {
    degree: "Pendidikan Dasar",
    institution: "SD Negeri Polisi 4 Bogor",
    period: "1997 – 2003",
    highlights: "Primary education and foundational youth development."
  }
];

export const TESTIMONIAL_DATA = {
  quote: "Working with Handi completely transformed how we manage daily operations and marketing. With over a decade of hands-on leadership experience, he doesn't just give theories—he builds practical systems, clear pricing strategies, and smart automations that immediately save time and boost our sales.",
  author: "Rizky Pratama",
  role: "Operational Partner (F&B & Retail Sector)",
  rating: 5,
  badge: "Verified Collaboration • F&B Multi-Chain"
};

export const CONTACT_DATA = {
  headlinePre: "LET'S BUILD SOMETHING",
  headlineHighlight: "SMART & SCALABLE",
  headlinePost: "TOGETHER",
  emails: [
    { email: "hfharahap@gmail.com", label: "Primary Email" },
    { email: "handi.bensfarm@gmail.com", label: "Business Email" }
  ],
  phone: "0812 9395 6869",
  phoneIntl: "+62 812-9395-6869",
  whatsappUrl: "https://wa.me/6281293956869",
  location: "Villa Citra Bantarjati, Jl. Balimbing 1 No. 13, RT/RW 02/13, Tegal Gundil, Bogor, Jawa Barat",
  dob: "Bogor, 10 Agustus 1991",
  status: "Open for Strategic Consulting, Leadership & Collaborations",
  socials: [
    { name: "WhatsApp", url: "https://wa.me/6281293956869", icon: "PhoneCall" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/handi-harahap", icon: "Linkedin" },
    { name: "Instagram", url: "https://www.instagram.com/handi.harahap", icon: "Instagram" },
    { name: "Email", url: "mailto:hfharahap@gmail.com", icon: "Mail" }
  ]
};
