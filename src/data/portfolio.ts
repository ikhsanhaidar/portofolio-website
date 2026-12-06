/**
 * Sumber tunggal konten publik. Semua teks pengunjung menggunakan bahasa Inggris.
 * null = belum tersedia; visible = kendali publikasi. Jangan ganti URL null dengan '#'.
 * Catatan ownerNotes tidak dirender atau disertakan dalam metadata publik.
 */
import type { IconName } from '../components/Icon';

export type Asset = { src: string; alt: string; width: number; height: number };
export type Metric = { value: string; label: string; context?: string };
/** Screenshot halaman penuh di halaman detail; `source` relatif terhadap folder project/ (di-ignore git). */
export type GalleryImage = Asset & { source: string };
export type Project = {
  /** Screenshot (relatif project/) yang ditempel ke layar foto laptop untuk `cover`. */
  screenSource?: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  /** Status proyek di halaman detail (Demo, Completed, Academic project, Coursework). */
  status: string;
  summary: string;
  /** Ikon untuk daftar proyek di beranda. */
  icon: IconName;
  featured: boolean;
  visible: boolean;
  detailPage: boolean;
  repositoryUrl: string | null;
  demoUrl: string | null;
  /** Mockup laptop 4:3, dibuat scripts/prepare-project-media.mjs dari `screenSource`. */
  cover: Asset | null;
  gallery: GalleryImage[];
  stack: string[];
  overview: string[];
  approach: string[];
  highlights: string[];
  evaluation: string[];
  limitations: string[];
  metrics: Metric[];
  ownerNotes: string;
};
export type CredentialEvidence = {
  id: string;
  title: string;
  issuer: string;
  date: string | null;
  src: string;
  format: 'PDF' | 'PNG' | 'JPG';
  image: Asset;
  sourceFile: string;
  previewRotation?: number;
  note?: string;
};
export type Credential = {
  logo?: LogoName;
  title: string;
  issuer: string | null;
  summary: string;
  date: string | null;
  image: Asset | null;
  verificationUrl: string | null;
  evidence: CredentialEvidence[];
  visible: boolean;
  ownerNotes: string;
};
export type WritingEntry = {
  title: string;
  url: string | null;
  published: boolean;
  visible: boolean;
  date: string | null;
};
export type StoryChapter = {
  title: string;
  body: string | null;
  image: {
    /** Nama file sumber di story/ (di-ignore git); versi web dibuat oleh prepare-story-media.mjs. */
    source: string;
    src: string;
    alt: string;
    width: number;
    height: number;
    credit: { name: string; url: string };
  };
};
export type FocusArea = { title: string; icon: IconName; description: string };
export type Experience = {
  visible: boolean;
  featured: boolean;
  type: string;
  role: string;
  organization: string;
  logo: LogoName;
  period: string;
  description: string;
  certificate: string | null;
};
export type OrganizationLogoAsset = { source: string; src: string; alt: string; dark?: boolean };
const defineCredentials = (entries: Credential[]): Credential[] => entries;
const defineWriting = (entries: WritingEntry[]): WritingEntry[] => entries;

// Read from the supplied certificate originals; dates are issue/completion dates.
// sourceFile and previewRotation are build inputs, not visitor-facing content.
const defineEvidence = (
  id: string,
  sourceFile: string,
  title: string,
  issuer: string,
  date: string | null,
  width = 960,
  height = 679,
  previewRotation = 0,
  note?: string,
): CredentialEvidence => {
  const extension = sourceFile.split('.').pop()!.toLowerCase();
  return {
    id,
    sourceFile,
    title,
    issuer,
    date,
    previewRotation,
    note,
    src: `/documents/certificates/${id}.${extension}`,
    format: extension.toUpperCase() as CredentialEvidence['format'],
    image: { src: `/images/certificates/${id}.webp`, alt: `${title} — ${issuer}`, width, height },
  };
};
export const certificateFiles = {
  ibmEthics: defineEvidence(
    'ibm-ai-ethics',
    'AI-ethics.pdf',
    'AI Ethics',
    'IBM SkillsBuild',
    '31 May 2026',
    960,
    742,
    90,
  ),
  ibmAiIntro: defineEvidence(
    'ibm-introduction-ai',
    'introduction-to-artificial-intelligence.pdf',
    'Introduction to Artificial Intelligence',
    'IBM SkillsBuild',
    '6 May 2026',
    960,
    742,
    90,
  ),
  ibmGenIntro: defineEvidence(
    'ibm-introduction-generative-ai',
    'introduction-to-generative-ai.pdf',
    'Introduction to Generative AI',
    'IBM SkillsBuild',
    '31 May 2026',
    960,
    742,
    90,
  ),
  dicodingProductivity: defineEvidence(
    'dicoding-ai-productivity',
    'sertifikat_course_ai-praktis-untuk-produktifitas.pdf',
    'Practical AI for Productivity',
    'Dicoding',
    '30 April 2026',
  ),
  dicodingAwsCloud: defineEvidence(
    'dicoding-aws-cloud-genai',
    'sertifikat_course_belajar-dasar-cloud-dan-gen-ai-di-aws.pdf',
    'Cloud & Generative AI Foundations on AWS',
    'Dicoding',
    '1 June 2026',
  ),
  dicodingGit: defineEvidence(
    'dicoding-git-github',
    'sertifikat_course_belajar-dasar-git-dengan-github.pdf',
    'Git & GitHub Foundations',
    'Dicoding',
    '24 August 2026',
  ),
  dicodingMl: defineEvidence(
    'dicoding-machine-learning',
    'sertifikat_course_belajar-machine-learning-untuk-pemula.pdf',
    'Machine Learning for Beginners',
    'Dicoding',
    '4 July 2026',
  ),
  dicodingFabric: defineEvidence(
    'dicoding-microsoft-fabric',
    'sertifikat_course_belajar-penerapan-data-science-dengan-microsoft-azure.pdf',
    'Applied Data Science with Microsoft Fabric',
    'Dicoding',
    '5 August 2026',
  ),
  dicodingGenUse: defineEvidence(
    'dicoding-using-generative-ai',
    'sertifikat_course_belajar-penggunaan-generative-ai.pdf',
    'Using Generative AI',
    'Dicoding',
    '3 May 2026',
  ),
  dicodingAzure: defineEvidence(
    'dicoding-azure-genai',
    'sertifikat_course_membangun-aplikasi-gen-ai-dengan-microsoft-azure.pdf',
    'Building Generative AI Applications with Microsoft Azure',
    'Dicoding',
    '12 September 2026',
  ),
  dicodingLogic: defineEvidence(
    'dicoding-programming-logic',
    'sertifikat_course_pengenalan-ke-logika-pemrograman.pdf',
    'Programming Logic 101',
    'Dicoding',
    '22 August 2026',
  ),
  dicodingKiro: defineEvidence(
    'dicoding-spec-driven-kiro',
    'sertifikat_course_spec-driven-dengan-kiro.pdf',
    'Spec-Driven Development with Kiro',
    'Dicoding',
    '7 May 2026',
  ),
  ibmAgentBadge: defineEvidence(
    'ibm-build-ai-agent',
    'BuildanAIAgent_Badge20260811-21-lu699a.pdf',
    'Build an AI Agent',
    'IBM SkillsBuild',
    '29 July 2026',
    960,
    742,
  ),
  ibmLlm: defineEvidence(
    'ibm-introduction-llms',
    'sertifikat1.pdf',
    'Introduction to Large Language Models',
    'IBM SkillsBuild',
    '28 July 2026',
    960,
    742,
    90,
  ),
  ibmCodeLab: defineEvidence(
    'ibm-code-troubleshooting',
    'sertifikat2.pdf',
    'Lab: Troubleshoot Your Code Using IBM Bob',
    'IBM SkillsBuild',
    '28 July 2026',
    960,
    742,
    90,
  ),
  ibmAgentCourse: defineEvidence(
    'ibm-intelligent-by-design',
    'sertfikat3.pdf',
    'Intelligent by Design: Build an AI Agent',
    'IBM SkillsBuild',
    '29 July 2026',
    960,
    742,
    90,
  ),
  ibmPrompts: defineEvidence(
    'ibm-precise-prompts',
    'sertifikat4.pdf',
    'Craft Precise Prompts for AI Models',
    'IBM SkillsBuild',
    '12 August 2026',
    960,
    742,
    90,
  ),
  dicodingDeepLearning: defineEvidence(
    'dicoding-deep-learning',
    'sertifikat_course_fundamental-deep-learning.pdf',
    'Deep Learning Fundamentals',
    'Dicoding',
    '5 July 2026',
  ),
  dicodingGenerativeAi: defineEvidence(
    'dicoding-generative-ai',
    'sertifikat_course_fundamental-generative-ai.pdf',
    'Generative AI Fundamentals',
    'Dicoding',
    '28 August 2026',
  ),
  dicodingSoftware: defineEvidence(
    'dicoding-software-foundations',
    'sertifikat_course_dasar-pengembangan-untuk-menjadi-software-engineer.pdf',
    'Programming Foundations for Software Developers',
    'Dicoding',
    '22 August 2026',
  ),
  dicodingMlops: defineEvidence(
    'dicoding-mlops',
    'sertifikat_course_MLops.pdf',
    'Machine Learning Operations (MLOps)',
    'Dicoding',
    '31 August 2026',
  ),
  aiMiniCamp: defineEvidence(
    'dicoding-ai-mini-camp',
    'AI Mini Camp - Mohamad Ikhsan Haidar.jpg',
    'AI Mini Camp',
    'Dicoding',
    '30 May 2026',
  ),
  bdt: defineEvidence(
    'badan-ekraf-digital-talent',
    '[BDT] Sertifikat - Mohamad Ikhsan Haidar.png',
    'Badan Ekraf Digital Talent 2026',
    'Kementerian Ekonomi Kreatif / Badan Ekonomi Kreatif',
    '31 May 2026',
  ),
  awsAcademy: defineEvidence(
    'aws-ai-academy',
    'Sertifikat AWS AI Academy - Mohamad Ikhsan Haidar.png',
    'AWS AI Academy 2026 — Basic & Beginner',
    'Dicoding × AWS',
    '7 August 2026',
    960,
    640,
  ),
  publicSpeaking: defineEvidence(
    'public-speaking',
    'Sertifikat Pelatihan Public Speaking.pdf',
    'Public Speaking Training',
    'Inkubator Pentahelix × Choky Sitohang × FOR WMAN',
    '13 January 2024',
  ),
  huaweiAi: defineEvidence(
    'huawei-overview-ai',
    'overview-of-ai.png',
    'Overview of AI — course badge',
    'Huawei ICT Academy',
    null,
    600,
    600,
    0,
    'Course badge; recipient name and issue date are not shown.',
  ),
  museumVolunteer: defineEvidence(
    'museum-catur-volunteer',
    'Sertifikat Apresiasi - Museum Catur Indonesia.pdf',
    'Volunteer Facilitator — Certificate of Appreciation',
    'Museum Catur Indonesia',
    '11 September 2026',
  ),
  bemMembership: defineEvidence(
    'bem-bina-insani',
    'Sertifikat Terpilih Pengurus Bem.pdf',
    'BEM Universitas Bina Insani — 2024/2025 Membership',
    'BEM Universitas Bina Insani',
    '29 September 2025',
  ),
};

export const organizationLogos = {
  asah: { source: 'logo-asah.png', src: '/images/logos/asah.webp', alt: 'ASAH' },
  aws: { source: 'logo-aws-ai-academy.png', src: '/images/logos/aws.webp', alt: 'AWS Academy' },
  ekraf: { source: 'logo-badan-ekraf.jpeg', src: '/images/logos/ekraf.webp', alt: 'Badan Ekraf Digital Talent' },
  bem: { source: 'LOGO-BEM-BIU.png', src: '/images/logos/bem.webp', alt: 'BEM Universitas Bina Insani' },
  dicoding: { source: 'logo-dicoding.png', src: '/images/logos/dicoding.webp', alt: 'Dicoding' },
  ibm: { source: 'logo-ibm-skillsbuild.png', src: '/images/logos/ibm.webp', alt: 'IBM SkillsBuild' },
  museum: {
    source: 'logo-light-museum-catur-indonesia.png',
    src: '/images/logos/museum.webp',
    alt: 'Museum Catur Indonesia',
    dark: true,
  },
  nawatara: { source: 'logo-nawatara.png', src: '/images/logos/nawatara.webp', alt: 'NawaTara Tech' },
  osis: { source: 'logo-MAS-Alfalahpng.jpeg', src: '/images/logos/osis.webp', alt: 'MAS Al-Falah' },
  ospaa: {
    source: 'logo-pondok-pesantren-al-quran-alfalahjpeg.jpeg',
    src: '/images/logos/ospaa.webp',
    alt: 'Pesantren Al-Quran Al-Falah',
  },
} satisfies Record<string, OrganizationLogoAsset>;

/** Nama logo yang tersedia; salah ketik ditolak oleh tsc. */
export type LogoName = keyof typeof organizationLogos;

const projects: Project[] = [
  {
    slug: 'supportops-ai',
    status: 'Demo',
    icon: 'shield',
    screenSource: 'screens/supportops-ai/screen.png',
    title: 'SupportOps AI',
    shortTitle: 'SupportOps AI',
    category: 'Applied AI · Backend integration',
    summary:
      'Connecting support tickets, policy retrieval, and response drafting—with people in control of sensitive decisions.',
    featured: true,
    visible: true,
    detailPage: true,
    repositoryUrl: 'https://github.com/ikhsanhaidar/supportops-ai',
    demoUrl: null,
    cover: {
      src: '/images/projects/supportops-ai.webp',
      alt: 'SupportOps AI agent desk on a laptop: ticket queue, ticket detail, and a policy-grounded draft.',
      width: 1600,
      height: 1200,
    },
    gallery: [
      {
        source: 'screens/supportops-ai/01-login.png',
        src: '/images/projects/supportops-ai/01.webp',
        alt: 'Sign-in page with demo shortcuts for the customer, agent, and administrator roles.',
        width: 1440,
        height: 900,
      },
      {
        source: 'screens/supportops-ai/02-customer.png',
        src: '/images/projects/supportops-ai/02.webp',
        alt: 'Customer portal for creating a ticket and tracking its status.',
        width: 1440,
        height: 902,
      },
      {
        source: 'screens/supportops-ai/03-agent.png',
        src: '/images/projects/supportops-ai/03.webp',
        alt: 'Agent desk with a cancellation ticket, an Ollama draft reply, and the retrieved policy sources.',
        width: 1440,
        height: 1515,
      },
      {
        source: 'screens/supportops-ai/04-admin.png',
        src: '/images/projects/supportops-ai/04.webp',
        alt: 'Administrator view with an order-cancellation request waiting for approval.',
        width: 1440,
        height: 1053,
      },
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'SQLite', 'scikit-learn', 'Ollama', 'Docker'],
    overview: [
      'An Indonesian-language local customer-support application that connects ticket classification, policy retrieval, and response drafting to an administrator-approved cancellation workflow.',
      'This is a learning prototype built with synthetic data. It explores how practical AI features can fit into software with explicit permissions and human review.',
    ],
    approach: [
      'A scikit-learn classifier categorizes tickets. A keyword fallback flags its results for manual review. TF-IDF retrieves relevant local policy documents with source references.',
      'Ollama generates local response drafts. When the model is unavailable, a clearly labeled deterministic fallback provides a predictable alternative. People review drafts before use.',
    ],
    highlights: [
      'Customer, agent, and administrator roles enforced by backend authorization.',
      'Sensitive order cancellations begin as proposals and require administrator approval.',
      'Transactional cancellation processing with audit records, idempotency, and status rechecks.',
    ],
    evaluation: [
      'The supplied release audit recorded 17 passing backend tests and one passing browser end-to-end scenario. These are recorded audit results, not a live CI status.',
    ],
    limitations: [
      'Synthetic data and local prototype scope; no production deployment or customer adoption is claimed.',
      'Policy retrieval uses TF-IDF, not embeddings. Draft generation is assistive and requires human review.',
    ],
    metrics: [
      { value: '17', label: 'Backend tests passed', context: 'Supplied release audit' },
      { value: '1', label: 'Browser scenario passed', context: 'Supplied release audit' },
    ],
    ownerNotes: 'Tambahkan screenshot berbasis data sintetis dan referensi audit jika tersedia.',
  },
  {
    slug: 'hr-policy-rag-assistant',
    status: 'Completed',
    icon: 'network',
    screenSource: 'HR-Policy-RAG-Assistant.png',
    title: 'HR Policy RAG Assistant',
    shortTitle: 'HR Policy RAG Assistant',
    category: 'Retrieval-augmented generation',
    summary:
      'Indonesian-language answers grounded in policy documents, with source references and room to say “I don’t know.”',
    featured: true,
    visible: true,
    detailPage: true,
    repositoryUrl: 'https://github.com/ikhsanhaidar/hr-policy-rag-assistant',
    demoUrl: null,
    cover: {
      src: '/images/projects/hr-policy-rag-assistant.webp',
      alt: 'HR Policy RAG Assistant on a laptop: a policy question answered with cited sources.',
      width: 1600,
      height: 1200,
    },
    gallery: [
      {
        source: 'HR-Policy-RAG-Assistant.png',
        src: '/images/projects/hr-policy-rag-assistant/01.webp',
        alt: 'Streamlit chat answering an annual-leave question, with the cited policy chunks and similarity scores expanded.',
        width: 1600,
        height: 798,
      },
    ],
    stack: ['Python', 'FastAPI', 'Streamlit', 'PyMuPDF', 'EmbeddingGemma', 'Qdrant', 'Ollama', 'Qwen 2.5'],
    overview: [
      'A completed local application for Indonesian-language question answering grounded in HR policy documents. It connects document ingestion, semantic retrieval, local language-model generation, and source references.',
      'The project is oriented toward local or on-premise use and includes handling for questions that the available documents cannot answer.',
    ],
    approach: [
      'PyMuPDF supports document ingestion and Qdrant supports semantic retrieval. The supplied implementation screenshot shows EmbeddingGemma embeddings and Qwen 2.5 generation; an earlier iteration used multilingual-e5-base.',
      'FastAPI and Streamlit connect the retrieval workflow with local generation through Ollama and a question-answering interface.',
    ],
    highlights: [
      'Document-grounded answers accompanied by source references.',
      'Handling for questions outside the knowledge available in the supplied documents.',
      'Local language-model generation as part of the application workflow.',
      'The supplied screen demonstrates a synthetic leave-policy question with expandable source citations, document and chunk IDs, and similarity scores.',
    ],
    evaluation: [
      'The local application is complete. Its screenshot displays Retrieval Hit@3 and RAG test pass rate of 100%, explicitly labeled as a baseline on a small synthetic dataset. A full evaluation protocol has not been supplied; these figures do not establish broader accuracy or enterprise performance.',
    ],
    limitations: [
      'Answers are limited by the available documents and model behavior.',
      'Real employer documents, internal names, and confidential screenshots are not shared here.',
      'This software project is separate from the co-authored eCampus testing journal article.',
    ],
    metrics: [],
    ownerNotes: 'Hanya gunakan dokumen sintetis/nonrahasia untuk screenshot. URL artikel Medium belum diberikan.',
  },
  {
    slug: 'agriscan-ai',
    status: 'Academic project',
    icon: 'leaf',
    screenSource: 'screens/agriscan-ai/screen.png',
    title: 'AgriScan AI — Corn Leaf Disease Detection',
    shortTitle: 'AgriScan AI',
    category: 'Computer vision · Academic project',
    summary:
      'Combining corn leaf image classification with environmental context to support disease assessment and management recommendations.',
    featured: true,
    visible: true,
    detailPage: true,
    repositoryUrl: 'https://github.com/ikhsanhaidar/corn-leaf-disease-detection',
    demoUrl: null,
    cover: {
      src: '/images/projects/agriscan-ai.webp',
      alt: 'AgriScan AI home page on a laptop.',
      width: 1600,
      height: 1200,
    },
    gallery: [
      {
        source: 'screens/agriscan-ai/01-home.png',
        src: '/images/projects/agriscan-ai/01.webp',
        alt: 'Home page with leaf-image upload, environmental inputs, and the hybrid system overview.',
        width: 1440,
        height: 2307,
      },
      {
        source: 'screens/agriscan-ai/02-result.png',
        src: '/images/projects/agriscan-ai/02.webp',
        alt: 'Analysis of a corn leaf with rust symptoms: classified as Karat (rust), CNN and hybrid confidence, class probabilities, expert-rule notes, and treatment recommendations.',
        width: 1440,
        height: 3396,
      },
    ],
    stack: ['Python', 'TensorFlow / Keras', 'OpenCV', 'Flask'],
    overview: [
      'An academic project combining CNN image classification with a rule-based expert system to support corn leaf disease assessment and management recommendations.',
      'The dataset consists of 5,368 public images; it was not personally collected in the field.',
    ],
    approach: [
      'CNN image classification is combined with rules for humidity, season, temperature, and plant age. A weighted fusion combines CNN confidence (75%) with contextual expert-system confidence (25%).',
      'The project connects image processing and model inference with a Flask application.',
    ],
    highlights: [
      'Computer vision combined with a rule-based expert system.',
      'Environmental factors included alongside leaf imagery.',
      'Four output classes: leaf blight, leaf spot, rust, and healthy. The interface explains confidence adjustments and presents staged Integrated Pest Management recommendations.',
    ],
    evaluation: [
      'Academic report results: 96.8% accuracy for the combined approach, 94.2% baseline accuracy, and a dataset of 5,368 public images.',
      'The report describes the hybrid workflow but does not establish a reproducible evaluation split or an independent comparison. These figures do not establish field performance, generalization, or statistical significance.',
    ],
    limitations: [
      'Reported academic results should be read with the evaluation context above.',
      'Performance in agricultural field conditions has not been established.',
    ],
    metrics: [
      { value: '96.8%', label: 'Combined accuracy', context: 'Reported academic result' },
      { value: '94.2%', label: 'Baseline accuracy', context: 'Reported academic result' },
      { value: '5,368', label: 'Public dataset images' },
    ],
    ownerNotes:
      'Lengkapi URL repo/demo, sumber dataset, pembagian evaluasi, dan konteks perbandingan. Jangan mengarang protokol validasi.',
  },
  {
    slug: 'pestguard',
    status: 'Academic project',
    icon: 'scan',
    screenSource: 'pestguard.png',
    title: 'PestGuard — AI Pest Detection',
    shortTitle: 'PestGuard',
    category: 'Computer vision · Academic project',
    summary:
      'Mustard-leaf pest classification using a public dataset, with a dashboard for model evaluation and reporting.',
    featured: false,
    visible: true,
    detailPage: true,
    repositoryUrl: 'https://github.com/ikhsanhaidar/project-hama-sawi',
    demoUrl: null,
    cover: {
      src: '/images/projects/pestguard.webp',
      alt: 'PestGuard pest detection page on a laptop, with results from four models.',
      width: 1600,
      height: 1200,
    },
    gallery: [
      {
        source: 'pestguard.png',
        src: '/images/projects/pestguard/01.webp',
        alt: 'Pest detection page with an analyzed mustard leaf and results from four models.',
        width: 917,
        height: 730,
      },
      {
        source: 'screens/pestguard/02-analysis.png',
        src: '/images/projects/pestguard/02.webp',
        alt: 'Image analysis page before upload, with model selection.',
        width: 1440,
        height: 900,
      },
    ],
    stack: ['Python', 'TensorFlow', 'Flask'],
    overview: [
      'An academic mustard-leaf pest classification project using a public/Kaggle dataset. AI tools assisted development.',
    ],
    approach: [
      'Compared a CNN trained from scratch with VGG16, Xception, and NASNetMobile transfer-learning models. RGB images are resized to 128 × 128 and normalized before inference.',
      'The report describes 1,000 public images from the Kaggle caisim dataset, split into 80% training, 10% validation, and 10% testing using random_state=123.',
    ],
    highlights: [
      'An administrator dashboard presents accuracy, loss, confusion matrices, and classification reports.',
      'The image-analysis screen compares model outputs for With Pest and Without Pest, with confidence scores per model.',
    ],
    evaluation: [
      'The supplied academic report records 96% test accuracy for NASNetMobile and 95% for Xception on the described 80/10/10 split. These are report results, not a newly reproduced benchmark.',
    ],
    limitations: ['No established use by farmers or field performance is claimed.'],
    metrics: [
      { value: '96%', label: 'NASNetMobile test accuracy', context: 'Supplied academic report' },
      { value: '95%', label: 'Xception test accuracy', context: 'Supplied academic report' },
      { value: '1,000', label: 'Dataset images', context: '80 / 10 / 10 split' },
    ],
    ownerNotes: 'Tambahkan sumber dataset dan kondisi evaluasi ketika tersedia.',
  },
  {
    slug: 'museum-catur',
    status: 'Academic project',
    icon: 'building',
    screenSource: 'MuseumCatur.png',
    title: 'Museum Catur Indonesia — Event Registration & Payment',
    shortTitle: 'Museum Catur Indonesia',
    category: 'Web development · UI/UX',
    summary:
      'Frontend, UI/UX, initial application logic, and Midtrans Snap integration for event registration and payment.',
    featured: false,
    visible: true,
    detailPage: true,
    repositoryUrl: null,
    demoUrl: null,
    cover: {
      src: '/images/projects/museum-catur.webp',
      alt: 'Museum Catur Indonesia website on a laptop.',
      width: 1600,
      height: 1200,
    },
    gallery: [
      {
        source: 'MuseumCatur.png',
        src: '/images/projects/museum-catur/01.webp',
        alt: 'Museum Catur Indonesia website hero section.',
        width: 1600,
        height: 722,
      },
    ],
    stack: ['PHP', 'CodeIgniter 3', 'MySQL', 'Midtrans', 'Bootstrap', 'jQuery'],
    overview: ['A contribution to an online event registration and payment application for Museum Catur Indonesia.'],
    approach: [
      'My work covered the frontend and UI/UX, initial application logic and design, and integration with Midtrans Snap.',
    ],
    highlights: [
      'Interface and user-experience work for online registration.',
      'Midtrans Snap integration for the payment flow.',
      'The team report documents event discovery, participant registration, payment status, and administrator management within a CodeIgniter MVC application.',
    ],
    evaluation: [
      'The contribution described here focuses on implementation. No transaction counts or measured business outcomes are claimed.',
    ],
    limitations: [
      'My contribution focused on frontend, UI/UX, initial application logic, and payment integration within a team project.',
      'The museum repository is private and is not published with this portfolio.',
      'The museum technology-facilitation volunteer activity is a separate confirmed experience.',
    ],
    metrics: [],
    ownerNotes:
      'Tambahkan repo/demo bila diizinkan dan tersedia. Jangan mengasumsikan hubungan proyek dengan kegiatan relawan.',
  },
  {
    slug: 'machine-learning-workflow',
    status: 'Coursework',
    icon: 'layers',
    title: 'MLOps / Machine Learning Workflow',
    shortTitle: 'Machine Learning Workflow',
    category: 'Coursework · Machine learning',
    summary: 'A coursework project covering preprocessing, model training, experiment tracking, and CI workflows.',
    featured: false,
    // Disembunyikan 2026-12-06: belum ada tautan repo atau halaman detail.
    visible: false,
    detailPage: false,
    repositoryUrl: null,
    demoUrl: null,
    cover: null,
    gallery: [],
    stack: ['Python', 'MLflow', 'DagsHub', 'GitHub Actions', 'Docker'],
    overview: [],
    approach: [],
    highlights: [],
    evaluation: [],
    limitations: [],
    metrics: [],
    ownerNotes:
      'Judul pasti, URL, dataset, lingkup, dan hasil menunggu bukti. Jangan mengklaim deployment atau monitoring.',
  },
];

/** Anchor halaman /about/ yang boleh ditautkan dari tempat lain. */
export const ABOUT_ANCHORS = [
  'profile',
  'skills',
  'experience',
  'education',
  'credentials',
  'research',
  'contact',
] as const;

export const portfolio = {
  meta: {
    title: 'Mohamad Ikhsan Haidar — Aspiring AI Engineer',
    description:
      'Informatics Engineering student exploring practical machine learning, retrieval-augmented generation, computer vision, and backend integration. Based in Bekasi, Indonesia.',
    socialImage: '/images/social-preview.png',
    socialAlt: 'Mohamad Ikhsan Haidar. Building practical AI, from models to applications.',
    language: 'en',
  },
  nav: [
    { label: 'Index', href: '/' },
    { label: 'About', href: '/about/' },
  ],
  intro: { loaderText: 'Portfolio of Mohamad Ikhsan Haidar' },
  credits: [
    { label: 'Design inspired by', name: 'danu.is-a.dev', url: 'https://danu.is-a.dev/' },
    { label: 'Built with', name: 'Next.js', url: 'https://nextjs.org/' },
    { label: 'Animated with', name: 'GSAP', url: 'https://gsap.com/' },
    { label: 'Smooth scroll by', name: 'Lenis', url: 'https://lenis.darkroom.engineering/' },
    { label: 'Typeface', name: 'Inter by Rasmus Andersson', url: 'https://rsms.me/inter/' },
    { label: 'Story photography via', name: 'Unsplash', url: 'https://unsplash.com/' },
    { label: 'Laptop mockup photo by', name: 'Devin Pickell', url: 'https://unsplash.com/@nextiva' },
  ] satisfies { label: string; name: string; url: string }[],
  profile: {
    name: 'Mohamad Ikhsan Haidar',
    brand: 'ikhsan haidar',
    initials: 'ih',
    identity: 'Informatics Engineering Student · Aspiring AI Engineer',
    heroName: ['Ikhsan', 'Haidar'],
    intro:
      'Informatics student and aspiring AI engineer based in Bekasi, Indonesia. Currently interning at NawaTara; open to opportunities from February 2027.',
    introduction:
      'I’m Ikhsan, an Informatics Engineering student connecting machine learning with software people can use.',
    location: 'Bekasi, Indonesia',
    opportunityArea: 'Bekasi, Jakarta, and surrounding areas, Indonesia',
    portrait: {
      src: '/images/portrait.webp',
      alt: 'Mohamad Ikhsan Haidar smiling in a brown shirt and beige trousers on a garden lawn.',
      width: 960,
      height: 1280,
    } satisfies Asset,
    cv: '/documents/mohamad-ikhsan-haidar-cv.pdf',
    portraitNote: 'Curious by nature. An engineer in the making.',
    disciplines: ['Machine learning', 'Retrieval-augmented generation', 'Computer vision', 'Backend integration'],
    languages: [
      { name: 'Indonesian', level: 'Native' },
      { name: 'English', level: 'Intermediate' },
    ],
  },
  availability: {
    visible: true,
    label: 'Currently interning at NawaTara',
    schedule: 'Open to opportunities from February 2027',
    opportunities: 'Internships · Part-time / freelance · Collaboration',
    modes: 'Remote · Hybrid · On-site',
    // Perkiraan pribadi, tidak dirender dalam situs/JSON-LD.
    ownerPreferenceHoursPerWeek: 20,
  },
  contact: {
    email: 'mhmmdikhsan09@gmail.com',
    linkedin: 'https://www.linkedin.com/in/mohamad-ikhsan-haidar/',
    github: 'https://github.com/ikhsanhaidar',
    medium: 'https://medium.com/@mhmmdikhsan09',
    title: 'Let’s build something useful.',
    description: 'Have an internship, a project, or an idea to explore? I’d love to hear from you.',
  },
  labels: {
    portfolio: 'Portfolio',
    grid: 'Grid',
    list: 'List',
    darkMode: 'Dark mode',
    view: '(view)',
    next: 'Next',
    type: 'Type',
    status: 'Status',
    link: 'Link',
    contributions: 'Contributions',
    credits: 'Credits',
    connect: 'Connect',
    playground: 'Playground',
    nextChapter: 'Next chapter',
    photo: 'Photo',
    aboutLink: 'About',
    skip: 'Skip to content',
    navigation: 'Main navigation',
    explore: 'Explore my work',
    cv: 'Download CV',
    cvShort: 'CV',
    emailShort: 'Email',
    repository: 'View repository',
    demo: 'View demo',
    github: 'GitHub',
    medium: 'Medium',
    linkedin: 'LinkedIn',
    back: 'Back to selected work',
    overview: 'Overview',
    approach: 'Approach',
    highlights: 'Implementation highlights',
    technology: 'Technology',
    evaluation: 'Evaluation context',
    limitations: 'Limitations',
    results: 'Results',
    verify: 'View credential',
    certificate: 'View certificate',
    degreeStatus: 'In progress',
    gpa: 'Current GPA',
    coursework: 'Relevant coursework',
    languages: 'Languages',
    readPublication: 'Read journal article',
    doi: 'View DOI',
    authors: 'Co-authored by',
    moreWork: 'A few more explorations',
    focus: 'Technical focus',
    elsewhere: 'Elsewhere',
    evidence: 'Certificates & learning records',
    evidenceToggle: 'View evidence',
    suppliedBadge: 'View learning badge',
    notFound: 'A small detour.',
    notFoundBody: 'This page couldn’t be found. Let’s get you back to the work.',
    notFoundAction: 'Back to home',
  },
  sections: {
    work: {
      number: '01',
      label: 'Selected work',
      title: 'Ideas, put into practice.',
      description: 'A closer look at what I’m building, how it works, and what I’m learning along the way.',
    },
    about: { number: '02', label: 'A little about me', title: 'Curiosity is the starting point.' },
    experience: { number: '03', label: 'Experience & leadership', title: 'Learning beyond the code.' },
    education: { number: '04', label: 'Education & learning', title: 'Building the foundations.' },
    research: { number: '05', label: 'Research & writing', title: 'Making room for reflection.' },
    contact: { number: '06', label: 'Let’s connect' },
  },
  projects,
  story: {
    title: 'From Curiosity to Code',
    chapters: [
      {
        title: 'It started with a question',
        body: 'How does a machine learn to recognize what it sees, or answer what it is asked? That curiosity is where this started, and it still shapes the work I choose.',
        image: {
          source: '01.jpg',
          src: '/images/story/01.webp',
          alt: 'A desk with a laptop and a lamp in a dark room at night.',
          width: 2400,
          height: 1603,
          credit: { name: 'Bunny Lau', url: 'https://unsplash.com/@bunnystudio' },
        },
      },
      {
        title: 'Learning the foundations',
        body: 'I study Informatics Engineering at Universitas Bina Insani, with coursework in artificial intelligence and machine learning. Alongside it, the ASAH Next-Gen AI Engineer path by Dicoding keeps the fundamentals moving.',
        image: {
          source: '02.jpg',
          src: '/images/story/02.webp',
          alt: 'A laptop, a mug, and notebooks on a dark desk, seen from above.',
          width: 2400,
          height: 1352,
          credit: { name: 'Dhony Koswara', url: 'https://unsplash.com/@dhony24' },
        },
      },
      {
        title: 'Teaching machines to see',
        body: 'AgriScan classifies corn leaf images and adds environmental context to support disease assessment. PestGuard identifies pests on mustard leaves. In both, the model is one part; data, evaluation, and reporting matter just as much.',
        image: {
          source: '03.jpg',
          src: '/images/story/03.webp',
          alt: 'Close-up of tall corn leaves.',
          width: 2400,
          height: 1602,
          credit: { name: 'Lucas van Oort', url: 'https://unsplash.com/@switch_dtp_fotografie' },
        },
      },
      {
        title: 'Answers grounded in documents',
        body: 'HR Policy RAG Assistant applies retrieval-augmented generation to HR policy questions: Indonesian-language answers grounded in policy documents, with source references and room to say “I don’t know.”',
        image: {
          source: '04.jpg',
          src: '/images/story/04.webp',
          alt: 'Stacks of paper documents tied into bundles.',
          width: 2400,
          height: 1800,
          credit: { name: 'Sear Greyson', url: 'https://unsplash.com/@seargreyson' },
        },
      },
      {
        title: 'People stay in control',
        body: 'SupportOps AI connects ticket classification, policy retrieval, and response drafting. Sensitive actions such as order cancellations still wait for an administrator’s approval. AI assists; people decide.',
        image: {
          source: '05.jpg',
          src: '/images/story/05.webp',
          alt: 'Hands typing on a laptop keyboard.',
          width: 2400,
          height: 1600,
          credit: { name: 'Kaitlyn Baker', url: 'https://unsplash.com/@kaitlynbaker' },
        },
      },
      {
        title: 'Beyond the code',
        body: 'Onboarding new members at BEM Universitas Bina Insani and guiding visitors through technology at Museum Catur Indonesia gave me practice in communication, coordination, and leadership.',
        image: {
          source: '06.jpg',
          src: '/images/story/06.webp',
          alt: 'People around a wooden table taking notes during a discussion.',
          width: 2400,
          height: 1600,
          credit: { name: 'Dylan Gillis', url: 'https://unsplash.com/@mainermedia' },
        },
      },
      {
        title: 'Building for real clients',
        body: 'At NawaTara I build Next.js features to client requirements: the ikamo.id alumni platform from start to finish, and modules such as asset management with maps for Le easy ERP. Testing roles and business flows keeps me thinking about the people who use them.',
        image: {
          source: '07.jpg',
          src: '/images/story/07.webp',
          alt: 'Lines of JavaScript code on a monitor in a dark room.',
          width: 2400,
          height: 1600,
          credit: { name: 'Pankaj Patel', url: 'https://unsplash.com/@pankajpatel' },
        },
      },
      {
        title: 'Still learning. Still building.',
        body: null,
        image: {
          source: '08.jpg',
          src: '/images/story/08.webp',
          alt: 'An empty road stretching toward the horizon under a cloudy sky.',
          width: 2400,
          height: 1600,
          credit: { name: 'Ashim D’Silva', url: 'https://unsplash.com/@randomlies' },
        },
      },
    ] satisfies StoryChapter[],
  },
  about: {
    paragraphs: [
      'I’m Mohamad Ikhsan Haidar, an Informatics Engineering student at Universitas Bina Insani working toward a career in AI Engineering. My projects span computer vision, document-grounded assistants, and AI-supported application workflows.',
      'I’m especially interested in connecting models to software that people can use, while understanding the decisions, evaluation, and limitations behind each system.',
      'Student organizations and technology facilitation have also given me space to practice communication, coordination, and leadership. Through the ASAH Next-Gen AI Engineer learning path and independent projects, I’m continuing to strengthen my skills in machine learning and application development.',
    ],
    focus: [
      { title: 'Models & perception', icon: 'brain', description: 'Python, scikit-learn, TensorFlow / Keras, OpenCV' },
      {
        title: 'Retrieval & language',
        icon: 'network',
        description: 'Document ingestion, semantic retrieval, Qdrant, Ollama',
      },
      {
        title: 'Software & workflows',
        icon: 'terminal',
        description: 'FastAPI, Flask, React, Next.js, TypeScript, PostgreSQL, SQL, Docker',
      },
      {
        title: 'Quality assurance',
        icon: 'shield',
        description: 'Black-box testing, Role & permission testing, Business-flow testing, Bug reporting',
      },
    ] satisfies FocusArea[],
  },
  experiences: [
    {
      visible: true,
      featured: true,
      type: 'Internship',
      role: 'Software Engineer Intern',
      organization: 'PT Nawasena Nusantara Teknologi (NawaTara) · Bekasi · Hybrid',
      logo: 'nawatara',
      period: 'October 2026 – Present',
      description:
        'Building and extending Next.js web applications to client requirements. Developed ikamo.id, the IKAMO POLMAN Bandung alumni platform, from start to finish, and built features for Le easy ERP (dawa.leeasy.id, erp-id.leeasy.id), including a freelancer and salary-expense feature and an asset management feature with map integration, both deployed. Also performed black-box, business-flow, and role/permission testing on dawa-control.leeasy.id and reported bugs to the development team. Currently building an AI-assisted QA automation tool for the team.',
      certificate: null as string | null,
    },
    {
      visible: true,
      featured: true,
      type: 'Volunteer',
      role: 'Volunteer Technology Facilitator',
      organization: 'Museum Catur Indonesia',
      logo: 'museum',
      period: '24 November 2025',
      description:
        'Introduced and explained the technology available at the museum to participants during an Information Technology Implementation activity.',
      certificate: certificateFiles.museumVolunteer.src as string | null,
    },
    {
      visible: true,
      featured: true,
      type: 'University organization',
      role: 'Member of Human Resource Development Division',
      organization: 'BEM Universitas Bina Insani',
      logo: 'bem',
      period: 'September 2024 – September 2025',
      description:
        'Contributed to recruitment, selection, and a four-month onboarding and development program, including training and mentorship for new members.',
      certificate: certificateFiles.bemMembership.src as string | null,
    },
    {
      visible: true,
      featured: false,
      type: 'Student leadership',
      role: 'Vice President',
      organization: 'OSIS MAS Al-Falah Nagreg Bandung',
      logo: 'osis',
      period: 'June 2022 – February 2023',
      description: 'Helped coordinate organizational operations and student divisions for school activities.',
      certificate: null as string | null,
    },
    {
      visible: true,
      featured: false,
      type: 'Student leadership',
      role: 'Chief Treasurer',
      organization: 'OSPAA · Organisasi Santri Pesantren Al-Qur’an Alfalah',
      logo: 'ospaa',
      period: 'June 2022 – February 2023',
      description: 'Handled financial administration, budgeting, and reporting.',
      certificate: null as string | null,
    },
  ] satisfies Experience[],
  education: {
    institution: 'Universitas Bina Insani',
    degree: 'Bachelor’s degree in Informatics Engineering',
    period: 'August 2023 – expected October 2027',
    gpa: '3.89',
    gpaScale: '/ 4.00',
    coursework: ['Artificial Intelligence', 'Machine Learning', 'Web Development'],
    training: { title: 'ASAH 2026 by Dicoding', path: 'Next-Gen AI Engineer', status: 'Ongoing learning program' },
    credentialsLabel: 'Selected learning & participation',
  },
  credentials: defineCredentials([
    {
      title: 'AI agents, language models & prompt design',
      issuer: 'IBM SkillsBuild',
      summary:
        'Course completion and a learning badge covering AI foundations, ethics, generative AI, agents, language models, prompts, and code troubleshooting.',
      date: null,
      image: null,
      verificationUrl: null,
      logo: 'ibm',
      evidence: [
        certificateFiles.ibmEthics,
        certificateFiles.ibmAiIntro,
        certificateFiles.ibmGenIntro,
        certificateFiles.ibmAgentBadge,
        certificateFiles.ibmLlm,
        certificateFiles.ibmAgentCourse,
        certificateFiles.ibmPrompts,
        certificateFiles.ibmCodeLab,
      ],
      visible: true,
      ownerNotes:
        'Bukti asli menunjukkan IBM SkillsBuild. Program Hacktiv8 disebut pada brief; tidak menambahkan penerbit yang tidak tertulis pada bukti.',
    },
    {
      title: 'AI & software engineering foundations',
      issuer: 'Dicoding',
      summary:
        'Completed courses in machine learning, deep learning, generative AI, MLOps, Git, programming logic, and spec-driven development.',
      date: null,
      image: null,
      verificationUrl: null,
      logo: 'dicoding',
      evidence: [
        certificateFiles.dicodingMl,
        certificateFiles.dicodingGit,
        certificateFiles.dicodingLogic,
        certificateFiles.dicodingKiro,
        certificateFiles.dicodingDeepLearning,
        certificateFiles.dicodingGenerativeAi,
        certificateFiles.dicodingSoftware,
        certificateFiles.dicodingMlops,
      ],
      visible: true,
      ownerNotes: 'Judul Inggris merupakan terjemahan ringkas judul kursus pada PDF asli.',
    },
    {
      title: 'AI & digital talent programs',
      issuer: 'Dicoding · Badan Ekraf',
      summary: 'Participation in AI Mini Camp and Badan Ekraf Digital Talent 2026.',
      date: null,
      image: null,
      verificationUrl: null,
      logo: 'ekraf',
      evidence: [certificateFiles.aiMiniCamp, certificateFiles.bdt],
      visible: true,
      ownerNotes: 'Penerbit dan tanggal per sertifikat mengikuti dokumen asli.',
    },
    {
      title: 'AWS AI Academy 2026',
      issuer: 'Dicoding × AWS',
      summary: 'Completed the Basic & Beginner training levels of the AWS AI Academy program.',
      date: '7 August 2026',
      image: null,
      verificationUrl: null,
      logo: 'aws',
      evidence: [certificateFiles.awsAcademy],
      visible: true,
      ownerNotes:
        'Sertifikat kelulusan program pelatihan, bukan AWS Certified AI Practitioner. Sertifikasi profesional itu belum diklaim.',
    },
    {
      title: 'Cloud, data & applied generative AI',
      issuer: 'Dicoding',
      logo: 'dicoding',
      summary: 'Learning across AWS Cloud, Microsoft Fabric, Azure AI, and practical generative AI use.',
      date: null,
      image: null,
      verificationUrl: null,
      evidence: [
        certificateFiles.dicodingAzure,
        certificateFiles.dicodingFabric,
        certificateFiles.dicodingAwsCloud,
        certificateFiles.dicodingGenUse,
        certificateFiles.dicodingProductivity,
      ],
      visible: true,
      ownerNotes:
        'Titles read from certificate contents, including Microsoft Fabric despite the source filename mentioning Azure.',
    },
    {
      title: 'Public speaking training',
      issuer: 'Inkubator Pentahelix · Choky Sitohang · FOR WMAN',
      summary: 'Participation in public speaking training in Bekasi.',
      date: '13 January 2024',
      image: null,
      verificationUrl: null,
      evidence: [certificateFiles.publicSpeaking],
      visible: true,
      ownerNotes: 'Sertifikat apresiasi peserta; bukan lisensi profesional.',
    },
    {
      title: 'Overview of AI',
      issuer: 'Huawei ICT Academy',
      summary: 'A supplied course badge. The image does not display a recipient name or issue date.',
      date: null,
      image: null,
      verificationUrl: null,
      evidence: [certificateFiles.huaweiAi],
      visible: true,
      ownerNotes: 'Tampilkan sebagai learning badge saja; tidak menjadi bukti sertifikasi pribadi.',
    },
  ]),
  // Skripsi belum berjudul publik: jangan menambah judul atau menautkannya ke proyek mana pun.
  thesis: {
    label: 'Undergraduate thesis',
    status: 'In progress',
    description: 'Thesis work in applied AI, currently in the proposal stage.',
  },
  publication: {
    visible: true,
    label: 'Journal article',
    title: 'Pengujian Fungsional Website eCampus Universitas Bina Insani Menggunakan Alpha dan Beta Testing',
    subtitle: 'Functional and user-acceptance testing of a university academic website.',
    description:
      'Co-authored research on functional and user-acceptance testing of the eCampus website at Universitas Bina Insani, using alpha and beta testing.',
    journal: 'CHAIN: Journal of Computer Technology, Computer Engineering, and Informatics',
    authors: [
      'Firdan Margian Ramadhan',
      'Bagas Adi Pratama Wijanarko',
      'Mohamad Ikhsan Haidar',
      'Tri Aji Santoso',
      'Willy Andika Nugraha',
    ],
    url: 'https://ejournal.techcart-press.com/index.php/chain/article/view/343',
    doi: 'https://doi.org/10.58602/chain.v4i4.343',
    // Diverifikasi 16 September 2026; tanggal metadata masih di masa depan.
    publisherDate: '2026-10-01',
    issue: 'Volume 4, Number 4 · Issue in Progress',
    ownerNotes:
      'Penerbit mencantumkan 1 Oktober 2026, halaman 482–494. Pakai label netral, tanpa klaim LoA atau status penerimaan.',
  },
  writing: {
    title: 'Notes from the learning process.',
    description: 'A space for writing about AI projects, technical decisions, and the things I learn while building.',
    action: 'Read my writing on Medium',
    entries: defineWriting([
      { title: 'HR Policy RAG Assistant', url: null, published: false, visible: false, date: null },
    ]),
  },
  footer: { note: 'Built with curiosity and a little persistence.', copyright: 'Mohamad Ikhsan Haidar' },
};

/** Validasi gagal saat build untuk konten wajib/slugs/URL yang tidak valid. */
export function validatePortfolio() {
  for (const [key, value] of Object.entries({
    name: portfolio.profile.name,
    email: portfolio.contact.email,
    title: portfolio.meta.title,
    description: portfolio.meta.description,
  })) {
    if (!value.trim()) throw new Error(`Required portfolio field is empty: ${key}`);
  }
  const slugs = new Set<string>();
  for (const project of portfolio.projects) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug))
      throw new Error(`Invalid or duplicate project slug: ${project.slug}`);
    slugs.add(project.slug);
    if (!project.title.trim() || !project.summary.trim()) throw new Error(`Missing project content: ${project.slug}`);
    if (project.visible && project.featured && !project.detailPage)
      throw new Error(`Featured project needs a detail page: ${project.slug}`);
    if (
      project.visible &&
      project.detailPage &&
      (!project.overview.length ||
        !project.approach.length ||
        !project.evaluation.length ||
        !project.limitations.length)
    )
      throw new Error(`Incomplete project narrative: ${project.slug}`);
  }
  const urls = [
    portfolio.contact.linkedin,
    portfolio.contact.github,
    portfolio.contact.medium,
    portfolio.publication.url,
    portfolio.publication.doi,
    ...portfolio.projects.flatMap(p => [p.repositoryUrl, p.demoUrl]),
    ...portfolio.credentials.map(c => c.verificationUrl),
    ...portfolio.writing.entries.map(a => a.url),
  ];
  for (const value of urls) {
    if (value === null) continue;
    const url = new URL(value);
    if (url.protocol !== 'https:' || /example\.(com|org|net)|localhost/.test(url.hostname))
      throw new Error(`Invalid public URL: ${value}`);
  }
}
validatePortfolio();
