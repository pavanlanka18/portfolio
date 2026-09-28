/**
 * All site content lives here, separate from presentation.
 *
 * Every value below is verified personal information. Anything not yet
 * supplied is marked with CONTENT_REQUIRED — never replace it with invented copy.
 */

export const CONTENT_REQUIRED = "[CONTENT REQUIRED]";

export const identity = {
  name: "Pavan Lanka",
  role: "Web Developer",
  secondary: "AI Enthusiast",
  intro: [
    "Web Developer crafting immersive digital experiences.",
    "AI enthusiast exploring intelligent systems and creative technology.",
  ],
  tagline: "Every idea starts as a line on paper.",
} as const;

export const links = {
  github: "https://github.com/pavanlanka18",
  linkedin: "https://linkedin.com/in/pavanlanka18",
  email: "pavanlanka13@gmail.com",
} as const;

/** Section flow. `id` doubles as the anchor target. */
export const sheets = [
  { no: "01", id: "top", name: "Cover Sheet", label: "Hero" },
  { no: "02", id: "about", name: "Site Plan", label: "About" },
  { no: "03", id: "foundations", name: "Foundations", label: "Education" },
  { no: "04", id: "skills", name: "Structural Frame", label: "Skills" },
  { no: "05", id: "work", name: "Working Drawings", label: "Projects" },
  { no: "06", id: "experience", name: "Specifications", label: "Experience" },
  { no: "07", id: "elevation", name: "Elevation", label: "Reflection" },
  { no: "08", id: "contact", name: "Sign-off", label: "Contact" },
] as const;

export type SheetId = (typeof sheets)[number]["id"];

export function sheet(id: SheetId) {
  const s = sheets.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown sheet: ${id}`);
  return s;
}

/** Primary navigation. */
export const primaryNav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const about = {
  statement:
    "I'm Pavan Lanka — a web developer and AI enthusiast. A builder and a learner, drawn to the place where technology, interfaces and creative digital experiences meet.",
  plots: [
    { code: "A", title: "Web Developer" },
    { code: "B", title: "AI Enthusiast" },
    { code: "C", title: "Builder" },
    { code: "D", title: "Learner" },
    { code: "E", title: "Technology, interfaces & creative digital experiences" },
  ],
  /** Longer, personal About copy has not been supplied yet. */
  story: CONTENT_REQUIRED,
} as const;

export const education = {
  degree: "B.Tech",
  discipline: "Computer Science and Engineering",
  institution: "Raghu Engineering College",
  university: "JNTU-GV",
} as const;

export const experience = [
  {
    code: "06 10 00",
    role: "Freelance UI/UX Designer & Web Developer",
    period: "2025 — Present",
    type: "Freelance",
    scope: ["UI/UX design", "Web development"],
  },
] as const;

export const skills = [
  { code: "C-01", group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { code: "C-02", group: "Animation / Motion", items: ["GSAP", "Lenis"] },
  { code: "C-03", group: "3D / Creative Technology", items: ["Three.js", "React Three Fiber"] },
  { code: "C-04", group: "Backend / APIs", items: ["Python", "FastAPI", "Flask", "SQLAlchemy"] },
  { code: "C-05", group: "Database", items: ["MySQL", "SQLite"] },
  { code: "C-06", group: "Development / Infrastructure", items: ["Git", "GitHub", "Docker", "Docker Compose"] },
  { code: "C-07", group: "Computer Vision / Creative Tech", items: ["OpenCV", "MediaPipe", "Blender"] },
  { code: "C-08", group: "Other", items: ["Node.js", "Express.js", "WebSockets"] },
] as const;

/**
 * Full project schema. Only name / description / github render
 * in v1; the remaining fields are kept so the sheets can grow without a redesign.
 */
export type Project = {
  sheet: string;
  name: string;
  description: string;
  github: string;
  problem: string;
  solution: string;
  approach: string;
  architecture: string;
  stack: string[];
  features: string[];
  result: string;
  lesson: string;
  live: string;
  media: string;
};

export const projects: Project[] = [
  {
    sheet: "WD-01",
    name: "EduTale",
    description:
      "An AI-powered educational app that turns input material (PDF, images, text) into personalized, age-appropriate video story lessons.",
    github: "https://github.com/pavanlanka18/EduTale",
    problem: CONTENT_REQUIRED,
    solution:
      "Extract and retrieve content from source material, then generate a personalized, narrated video story lesson tailored to the learner.",
    approach:
      "Content extraction/OCR -> RAG-based content retrieval -> personalized story generation -> scene planning -> per-scene narration (text-to-speech) and visual generation (text-to-video) -> audio/visual sync via FFmpeg.",
    architecture:
      "Modular pipeline repo — frontend/, backend/ (FastAPI), models/, rag/, pipeline/, data/, config/, tests/, docs/.",
    stack: ["Python", "FastAPI", "RAG / vector retrieval", "OCR", "TTS", "text-to-video", "FFmpeg"],
    features: [
      "PDF/image/text ingestion",
      "RAG-based content retrieval",
      "Personalized story generation",
      "Scene-by-scene narration and visuals",
      "Automated audio/visual synchronization into a finished lesson video",
    ],
    result: CONTENT_REQUIRED,
    lesson: CONTENT_REQUIRED,
    live: CONTENT_REQUIRED,
    media: CONTENT_REQUIRED,
  },
  {
    sheet: "WD-02",
    name: "Rakhi Racing",
    description:
      "A Next.js e-commerce storefront for Rakhi Racing — a brand selling die-cast motorcycles with a rakhi thread tied around the front wheel hub.",
    github: "https://github.com/pavanlanka18/rakhi-racing",
    problem: CONTENT_REQUIRED,
    solution:
      "A themed storefront handling product browsing, cart, and checkout for a niche die-cast collectible brand, with a distinct visual identity built around the rakhi motif.",
    approach:
      "App Router-based Next.js frontend that reads product data from local fixtures by default, and can switch to a real backend via NEXT_PUBLIC_API_URL without code changes.",
    architecture:
      "Next.js 14 (App Router) frontend with a src/ structure; pairs with a separate Express/MongoDB backend repo for real auth/payments.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS 3", "Framer Motion", "Express", "MongoDB"],
    features: [
      "Custom design-token palette",
      "Animated hero and mobile menu",
      "Cart drawer with CartContext",
      "useCart/useAuth hooks",
      "Mocked auth and payments with a real-backend integration path",
    ],
    result: CONTENT_REQUIRED,
    lesson: CONTENT_REQUIRED,
    live: CONTENT_REQUIRED,
    media: CONTENT_REQUIRED,
  },
  {
    sheet: "WD-03",
    name: "11 Studio",
    description:
      "A cinematic creative-agency website built for 11 Studio, a media brand offering video editing, content creation, motion graphics, and brand storytelling services.",
    github: "https://github.com/pavanlanka18/11-Studios",
    problem: CONTENT_REQUIRED,
    solution:
      "A premium, dark, cinematic web experience designed to reflect a high-end creative agency, communicate services clearly, and convert visitors into client inquiries.",
    approach:
      "Full-screen animated hero, service and portfolio showcases, tiered pricing, testimonials, blog, and a contact/inquiry section, built around a dedicated design system.",
    architecture:
      "React/Next.js frontend organized into components/, sections/, styles/, utils/; assets under public/.",
    stack: ["React / Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    features: [
      "Cinematic hero with animated headline reveal",
      "Cursor glow effect",
      "Scroll-based section reveals and grid overlays",
      "Portfolio with category filtering and hover previews",
      "Three-tier pricing, testimonials, blog, contact form",
    ],
    result: CONTENT_REQUIRED,
    lesson: CONTENT_REQUIRED,
    live: CONTENT_REQUIRED,
    media: CONTENT_REQUIRED,
  },
  {
    sheet: "WD-04",
    name: "Plant Buddy",
    description:
      "An application built around a robust image upload system — drag-and-drop or camera capture — for a plant-related use case.",
    github: "https://github.com/pavanlanka18/plant-buddy",
    problem: CONTENT_REQUIRED,
    solution: CONTENT_REQUIRED,
    approach: CONTENT_REQUIRED,
    architecture:
      "React/Vite frontend using shadcn-ui components; scaffolded and iterated on using the Lovable AI app builder, with a standard Git workflow.",
    stack: ["Vite", "TypeScript", "React", "shadcn-ui", "Tailwind CSS"],
    features: [
      "Drag-and-drop or click-to-browse upload",
      "In-browser camera capture",
      "File type/size/content validation",
      "Mobile-responsive, keyboard and screen-reader support",
      "Real-time upload feedback and error handling",
    ],
    result: CONTENT_REQUIRED,
    lesson: CONTENT_REQUIRED,
    live: CONTENT_REQUIRED,
    media: CONTENT_REQUIRED,
  },
  {
    sheet: "WD-05",
    name: "MindStream",
    description:
      "A basic Retrieval-Augmented Generation (RAG) tool that trains on a folder of PDFs and answers questions from that data using a local LLM.",
    github: "https://github.com/pavanlanka18/MindStream",
    problem: CONTENT_REQUIRED,
    solution:
      "Train a retrieval pipeline on a local folder of PDF documents, then answer natural-language questions against it using a local Ollama model, via browser or command line.",
    approach:
      "Load PDFs into a local data folder, run a training script to build the retrieval index, then query it through a browser interface or a CLI script.",
    architecture:
      "Python scripts — train_from_data.py, inBrowser.py, answer.py — running against a local Ollama instance.",
    stack: ["Python", "Ollama"],
    features: [
      "PDF-based training/indexing",
      "Browser-based document upload and Q&A",
      "CLI question-answering against trained data",
    ],
    result: CONTENT_REQUIRED,
    lesson: CONTENT_REQUIRED,
    live: CONTENT_REQUIRED,
    media: CONTENT_REQUIRED,
  },
];

/** Reflection copy for the Elevation sheet. */
export const elevation = {
  statement:
    "Here is how something gets built — from a line, to a plan, to a finished thing — and here is the person who builds it.",
  reflection: CONTENT_REQUIRED,
} as const;
