import type { StaticImageData } from "next/image";
import edutale from "@/assets/projects/edutale.webp";
import mindstream from "@/assets/projects/mindstream.webp";
import plantBuddy from "@/assets/projects/plant-buddy.webp";
import rakhiRacing from "@/assets/projects/rakhi-racing.webp";
import studio11 from "@/assets/projects/11-studio.webp";

/**
 * All site content lives here, separate from presentation.
 *
 * Project facts are checked against each repository. Never add an
 * achievement, metric or link that cannot be verified — leave it out instead.
 */

export const identity = {
  name: "Pavan Lanka",
  role: "Full-Stack Developer & Creative Technologist",
  intro:
    "I design interactive websites, build backend systems and experiment with AI-powered applications.",
  tagline: "Every idea starts as a line on paper.",
} as const;

/** Search and social metadata, kept separate so hero copy can change without touching SEO. */
export const seo = {
  role: "Web Developer",
  description: "Web Developer crafting immersive digital experiences.",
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
  { no: "03", id: "work", name: "Working Drawings", label: "Selected Work" },
  { no: "04", id: "experience", name: "Specifications", label: "Experience" },
  { no: "05", id: "skills", name: "Structural Frame", label: "Skills" },
  { no: "06", id: "foundations", name: "Foundations", label: "Education" },
  { no: "07", id: "contact", name: "Sign-off", label: "Contact" },
] as const;

export type SheetId = (typeof sheets)[number]["id"];

export const sheetCount = String(sheets.length).padStart(2, "0");

export function sheet(id: SheetId) {
  const s = sheets.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown sheet: ${id}`);
  return s;
}

/** Primary navigation. */
export const primaryNav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const about = {
  statement:
    "I like owning the whole drawing: the screen people touch, the backend behind it, and the motion that connects the two.",
  story: [
    "My training is in Computer Science and Engineering. Since 2025 I've been freelancing as a UI/UX designer and web developer, so the person sketching the screen is also the person who has to make it work.",
    "Lately the most interesting problems have been AI ones. In EduTale, OCR, retrieval, a story model and video generation all have to agree before a student sees a single scene. Getting parts like that to fit together is the work I enjoy most.",
  ],
  plots: [
    { code: "A", title: "Development", note: "Interfaces, APIs and the parts between" },
    { code: "B", title: "Design", note: "UI/UX, layout and motion" },
    { code: "C", title: "Problem-solving", note: "Take it apart, then draw it again" },
    { code: "D", title: "AI", note: "Retrieval, OCR and computer vision" },
    { code: "E", title: "Freelance practice", note: "UI/UX design and web development, since 2025" },
  ],
} as const;

export const education = {
  degree: "B.Tech",
  discipline: "Computer Science and Engineering",
  institution: "Raghu Engineering College",
  university: "JNTU-GV",
} as const;

export const experience = [
  {
    role: "Freelance UI/UX Designer & Web Developer",
    period: "2025 — Present",
    type: "Freelance",
    responsibilities: [
      "UI/UX design: page structure, layout and interaction",
      "Web development: responsive front ends, from first component to deployment",
    ],
    deliverables: [
      {
        name: "11 Studio Media website",
        note: "Agency site with services, work, pricing and a WhatsApp enquiry form. Live.",
        href: "https://11-studios.vercel.app",
      },
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite"],
  },
] as const;

export const skills = [
  { code: "C-01", group: "Interface", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { code: "C-02", group: "Motion & 3D", items: ["GSAP", "Lenis", "Three.js", "React Three Fiber", "Blender"] },
  {
    code: "C-03",
    group: "Backend & data",
    items: ["Python", "FastAPI", "Flask", "Node.js", "Express.js", "WebSockets", "SQLAlchemy", "MySQL", "SQLite"],
  },
  { code: "C-04", group: "Computer vision", items: ["OpenCV", "MediaPipe"] },
  { code: "C-05", group: "Infrastructure", items: ["Git", "GitHub", "Docker", "Docker Compose"] },
] as const;

export type Project = {
  sheet: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  github: string;
  live?: string;
  /** Only state what the repository history supports. */
  contribution?: string;
  /** A real screen of the project, captured at 1440 × 900. */
  image: StaticImageData;
  imageAlt: string;
  source: string;
};

export type FeaturedProject = Project & {
  contribution: string;
  notes: { approach: string; features: string[] };
  /** Simplified wireframe of the screenshot: [x, y, width, height] on a 160 × 100 field. */
  wire: [number, number, number, number][];
};

export const featured: FeaturedProject[] = [
  {
    sheet: "WD-01",
    name: "EduTale",
    category: "AI learning app — prototype",
    description:
      "Turns a PDF chapter, a photo or pasted notes into a personalized video story lesson, shaped by the student's age, grade and interests.",
    stack: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "SQLAlchemy", "EasyOCR", "Qwen2.5", "LTX-Video", "FFmpeg"],
    contribution:
      "Sole committer: the React front end, the FastAPI backend and the pipeline from text extraction to assembled video.",
    github: "https://github.com/pavanlanka18/EduTale",
    image: edutale,
    imageAlt:
      "EduTale landing page: the headline “Your lessons. Your interests. Your story.” above a preview that turns a PDF chapter into a visual lesson",
    source: "Front end running locally",
    notes: {
      approach:
        "Source material is extracted, split into chunks and retrieved by similarity. A story model writes scenes from the retrieved text, each scene gets a visual, and FFmpeg assembles the finished lesson.",
      features: [
        "PDF, image and plain-text input",
        "Student profiles for age, grade and interests",
        "Story model on a fine-tuned Qwen2.5-3B adapter",
        "Scene video from LTX-Video, with a local fallback; narration audio is still a placeholder",
      ],
    },
    wire: [
      [6, 2, 11, 5], [29, 2, 27, 5], [68, 2.5, 6, 4], [46, 22, 68, 14], [54, 39, 52, 5],
      [54, 48, 25, 6], [81, 48, 24, 6], [23, 65, 114, 31], [27, 69, 33, 23], [81, 69, 52, 23],
    ],
  },
  {
    sheet: "WD-02",
    name: "Rakhi Racing",
    category: "E-commerce storefront",
    description:
      "A storefront for die-cast cars finished with a rakhi thread, made for siblings who would rather unwrap a race car on Raksha Bandhan.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "Zod"],
    contribution:
      "Lead committer: the storefront pages, cart state, product catalogue and typed API layer.",
    github: "https://github.com/pavanlanka18/rakhi-racing",
    live: "https://rakhi-wheels.vercel.app",
    image: rakhiRacing,
    imageAlt:
      "Rakhi Racing home page: the headline “Racing gifts for Raksha Bandhan” beside a die-cast Formula 1 car with a rakhi tied to it",
    source: "rakhi-wheels.vercel.app",
    notes: {
      approach:
        "The storefront reads products from local data by default and can switch to a real backend through one environment variable, without changes to the pages.",
      features: [
        "Catalogue with search, sorting and category filters",
        "Cart drawer backed by shared cart state",
        "Colour tokens built around racing green and mauli gold",
        "Checkout is mocked; payment calls are typed and ready to connect",
      ],
    },
    wire: [
      [6, 1.5, 12, 5], [33, 2, 34, 4], [71, 2, 5, 4], [6, 10, 34, 4], [6, 25, 50, 42],
      [6, 70, 62, 9], [6, 82, 19, 9], [27, 82, 19, 9], [48, 82, 19, 9], [82, 26, 66, 53], [82, 79, 66, 17],
    ],
  },
  {
    sheet: "WD-03",
    name: "11 Studio",
    category: "Agency website — client work",
    description:
      "The public site for 11 Studio Media, a digital marketing and creative agency in Visakhapatnam. Services, work, pricing and enquiries on one page.",
    stack: ["React 19", "Vite", "JavaScript", "CSS"],
    contribution:
      "Sole committer: page sections, styling, the content model and the enquiry form.",
    github: "https://github.com/pavanlanka18/11-Studios",
    live: "https://11-studios.vercel.app",
    image: studio11,
    imageAlt:
      "11 Studio Media home page: the headline “Grow Your Business. Elevate Your Brand. Drive Digital Growth.” beside the studio's metal 11 emblem",
    source: "11-studios.vercel.app",
    notes: {
      approach:
        "Every word sits in one content file with a status. Copy the owner has not approved stays out of the production build, and empty sections remove themselves from the page and the navigation.",
      features: [
        "Enquiry form with validation that opens WhatsApp with the message written",
        "Real client reels in the work section",
        "Plain CSS, with no runtime dependencies beyond React and fonts",
        "Tests for form validation",
      ],
    },
    wire: [
      [5, 2, 13, 5], [27, 2, 45, 5], [127, 2, 23, 5], [10, 14, 34, 3], [10, 20, 80, 31],
      [10, 55, 65, 11], [10, 68, 27, 7], [38, 68, 25, 7], [101, 17, 49, 57], [10, 84, 140, 4],
    ],
  },
];

export const archive: Project[] = [
  {
    sheet: "WD-04",
    name: "Plant Buddy",
    category: "Plant-health concept",
    description:
      "Upload or photograph a leaf and step through a diagnosis flow in eight languages. The results shown are sample data, not a trained model.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn-ui"],
    contribution: "Scaffolded with the Lovable app builder, then iterated in the repository.",
    github: "https://github.com/pavanlanka18/plant-buddy",
    image: plantBuddy,
    imageAlt: "Plant Buddy home page with a leaf emblem and three feature tiles",
    source: "Running locally",
  },
  {
    sheet: "WD-05",
    name: "MindStream",
    category: "Local RAG tool",
    description:
      "Ask questions of your own PDFs. A local language model answers from the retrieved passages, as text, audio or a simple video.",
    stack: ["Python", "FastAPI", "LangChain", "FAISS", "Ollama"],
    github: "https://github.com/pavanlanka18/MindStream",
    image: mindstream,
    imageAlt: "MindStream interface: a file sidebar and a single question field on a dark screen",
    source: "Interface running locally",
  },
];
