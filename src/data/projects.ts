export interface Project {
    title: string;
    category: string;
    description: string;
    fullDescription: string;
    highlights: string[];
    image: string;
    link: string;
    gradient: string;
    accentColor: string;
    year: string;
    type: "web" | "desktop" | "mobile" | "app";
    hidden?: boolean;
    githubRepo?: string;
    website?: string;
    downloadUrl?: string;
}

// The seven legacy cards ship three widths each (-300w / -600w / -full). A project
// with a single WebP has no -full. in its path, and String.replace would no-op and
// emit three descriptors for one file, so those cards get no srcSet at all.
export function cardSrcSet(image: string): string | undefined {
    if (!image.includes('-full.')) return undefined;
    return `${image.replace('-full.', '-300w.')} 300w, ${image.replace('-full.', '-600w.')} 600w, ${image} 1024w`;
}

// URL slug for a project's detail page, e.g. "Dr. Olatoye" -> "dr-olatoye".
export function projectSlug(title: string): string {
    return title
        .toLowerCase()
        .replace(/\(demo\)/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// Stack pills for the detail page, derived from the category line
// (e.g. "React / Express / MongoDB" -> ["React", "Express", "MongoDB"]).
export function stackTags(category: string): string[] {
    return category
        .split(/[/·|]/)
        .map((t) => t.trim())
        .filter(Boolean);
}

// Placeholder entry for a mobile project — NOT rendered on the live
// site (hidden: true). Fill in the real details and delete the hidden flag to
// enable it; it will then appear under its filter tab.
const mobilePlaceholders: Project[] = [
    {
        title: "Mobile Project Placeholder",
        category: "Flutter / Mobile App",
        description: "TODO: one-line description of the mobile application.",
        fullDescription: "TODO: full description — what the app does, why it was built, the stack (Flutter or React Native), and your role.",
        highlights: [
            "TODO: key feature 1",
            "TODO: key feature 2",
            "TODO: key feature 3"
        ],
        image: "/images/TODO-mobile-screenshot.webp",
        link: "TODO: Play Store / App Store / demo link",
        gradient: "from-[#312e81] to-[#1e1b4b]",
        accentColor: "#818cf8",
        year: "TODO",
        type: "mobile",
        hidden: true
    }
];

export const projects: Project[] = [
    {
        title: "YomuVerse",
        category: "Electron / Desktop App · Windows",
        description: "A downloadable Windows desktop manga reader — library, discover, updates, offline downloads, and a focused reader. Local-first, no account needed.",
        fullDescription: "YomuVerse is a downloadable desktop manga reader for Windows 10 and 11, built with Electron, React, TypeScript, and SQLite over a local engine. Readers organize their library with categories and continue-reading, discover titles from community extension sources, follow new chapters in Updates, and download chapters to read fully offline — downloaded titles keep their details, covers, and reading progress with no network and no account. The reader supports vertical and paged modes, auto-scroll, and per-title settings, all stored locally on the user's own computer.",
        highlights: [
            "Downloadable Windows desktop app — Electron, React, TypeScript, and SQLite",
            "Library, Discover, Updates, Recent, Downloads, and Statistics in one workspace",
            "Download chapters for offline reading; progress and covers stay on the device",
            "Install more manga sources from community extension repositories",
            "Reader with vertical/paged modes, auto-scroll, and per-title settings"
        ],
        image: "/images/yomuverse.webp",
        link: "https://yomuverse.vercel.app",
        website: "https://yomuverse.vercel.app",
        downloadUrl: "https://yomuverse.vercel.app/#download",
        githubRepo: "https://github.com/ogunmuyiwajonathan/YomuVerse",
        gradient: "from-[#070b26] to-[#1c2658]",
        accentColor: "#6d7dff",
        year: "2026",
        type: "desktop"
    },
    {
        title: "YomuVerse Website",
        category: "React / Vite / Tailwind CSS",
        description: "The product website where you can preview the YomuVerse app and download it for Windows — interactive tour, real screenshots and video, and setup guides.",
        fullDescription: "YomuVerse Website is the live product site for the downloadable YomuVerse manga reader app. It presents the desktop app with an interactive tour of eleven real screens, live in-app video clips, and step-by-step setup and source guides that mirror the app's first-run flow. Visitors can see exactly what the Windows app does — library, discovery, offline downloads, and the reader — then download the installer straight from the site. The build is performance-tuned: below-fold sections load lazily, images ship in responsive tiers, and the initial bundle gzip fell from about 46kB to 27kB.",
        highlights: [
            "Live website for the downloadable YomuVerse Windows app",
            "Interactive tour of the app's real screens, plus in-app video clips",
            "Setup walkthrough and source guides matching the app's first-run flow",
            "Lazy-loaded sections cut initial JS gzip from ~46kB to ~27kB"
        ],
        image: "/images/yomuverse-site.webp",
        link: "https://yomuverse.vercel.app",
        gradient: "from-[#0a1130] to-[#33408c]",
        accentColor: "#5568e8",
        year: "2026",
        type: "web"
    },
    {
        title: "NaijaPrep",
        category: "Native Android · JAMB UTME Prep",
        description: "Offline-first Android app for Nigerian JAMB UTME candidates — all 8 subjects, 11,450+ real past questions from 2001–2025, a full 180-question CBT mock scored /400, and an AI Study Coach that runs on the student's own API keys.",
        fullDescription: "NaijaPrep is an offline-first native Android app for the JAMB UTME. It bundles 11,450+ real past questions from 2001–2025 across all eight subjects — Use of English plus any three of Mathematics, Physics, Chemistry, Biology, Christian Religious Knowledge, Government and Literature in English. Students sit a full 180-question, 120-minute CBT mock scored out of 400, build their own timed practice, drill topics with exam-year badges, and keep momentum with a Daily 10-question JAMB Sprint and streak. Past-question search, a mistake bank, bookmarks, flashcards, topic study guides and a 16-week study plan keep revision organised, while an AI Study Coach answers questions using the student's own API keys, stored on the device. No login, no ads and no backend; v1.2.0 makes full-exam submission near-instant, sends real question diagrams to vision AI, renders proper math symbols in AI answers and speeds up page switching, after v1.1.3 added faster flashcards, offline-first explanations and a photo-aware AI Study Coach and v1.1.2 cleaned up the question bank by retiring outdated pre-2025 novel questions and hiding incomplete ones.",
        highlights: [
            "Offline-first native Android app (Kotlin, Jetpack Compose, Room) — no login, no ads, no backend",
            "All 8 UTME subjects with 11,450+ real past questions from 2001–2025",
            "Full CBT mock: 180 questions in 120 minutes, scored /400, plus timed practice and topic drills",
            "Daily 10-question JAMB Sprint, mistake bank, flashcards, past-question search and a 16-week plan",
            "AI Study Coach using the student's own API keys, now photo-aware and diagram-aware; v1.2.0 APK ships on GitHub Releases"
        ],
        image: "/images/naijaprep-icon.png",
        link: "https://github.com/ogunmuyiwajonathan/jamb-utme-prep-offline",
        githubRepo: "https://github.com/ogunmuyiwajonathan/jamb-utme-prep-offline",
        gradient: "from-[#0a2e1a] to-[#123f24]",
        accentColor: "#16a34a",
        year: "2026",
        type: "app",
        hidden: false
    },
    {
        title: "Stalworld Media",
        category: "Next.js 16 / React 19 / Tailwind CSS v4",
        description: "A marketing site for a Lagos design, printing and branding studio, with a print catalogue and WhatsApp-first enquiries.",
        fullDescription: "Stalworld Media is a marketing website for a Lagos-based creative studio specializing in design, printing, branding, and web solutions. Built to turn visitors into leads, the site features a streamlined inquiry system that generates pre-filled WhatsApp messages and emails for instant client communication. It includes an interactive portfolio showcase, heavy image optimization for ultra-fast loading on mobile devices, and a responsive, app-style bottom navigation bar for effortless browsing on phones.",
        highlights: [
            "Next.js 16 App Router, React 19 and Tailwind CSS v4 with strict TypeScript",
            "Five routes plus a /portfolio → /works redirect",
            "Contact form builds a prefilled WhatsApp message or email — no backend and no environment variables",
            "One data file drives the home carousel and the work page catalogue",
            "All content images converted to WebP with lazy loading (~90% smaller)"
        ],
        image: "/images/stalworld-full.webp",
        link: "https://stalworld.vercel.app/",
        gradient: "from-[#071732] to-[#0A1E3D]",
        accentColor: "#F5A623",
        year: "2026",
        type: "web"
    },
    {
        title: "CampusCoin",
        category: "React / Express / MongoDB",
        description: "A full-stack student budget tracker with an AI assistant, built as a TechWiz 7 competition entry.",
        fullDescription: "CampusCoin is a budgeting app built for students who want to see where their money goes without linking a bank account. It turns manual income and expense logs into clear category budgets, plain-language spending insights, and exportable reports. An in-app assistant answers questions about a student's own figures, and CSV import with batch undo makes bulk entry quick and safe. Account access is protected with secure sessions and hashed passwords.",
        highlights: [
            "Full-stack React 19 + Express 5 + MongoDB with HTTP-only cookie sessions",
            "Rix, an AI assistant that reads the student's own budgets and transactions server-side",
            "CSV import with per-row validation, an accepted/rejected report and whole-batch undo",
            "Four-tier AI categorisation, budget alerts and PDF report export",
            "Built as a TechWiz 7 competition entry"
        ],
        image: "/images/campuscoin.webp",
        link: "https://campus-coin-nine.vercel.app/",
        gradient: "from-[#e0fcee] to-[#f8fafc]",
        accentColor: "#047857",
        year: "2026",
        type: "web"
    },
    {
        title: "Dr. Olatoye",
        category: "React / Tailwind CSS",
        description: "A professional landing page for a Nigerian educational consultant serving schools across Nigeria and Ghana.",
        fullDescription: "Dr. Olatoye is a professional website for an educational consultant with over 30 years of experience helping private schools across Nigeria and Ghana. It presents the consultant's services, school growth programmes, teacher training, and a catalogue of more than 40 authored books in one clear, trustworthy place. Visitors can order materials and start a conversation directly over WhatsApp, while live counters and client testimonials build confidence. The layout is designed for smartphones first, where most of the audience browses.",
        highlights: [
            "Animated hero with rotating taglines and live statistics counter",
            "WhatsApp integration for instant client communication and ordering",
            "Educational materials catalog showcasing 40+ authored books",
            "Fully responsive mobile-first design optimized for African markets"
        ],
        image: "/images/drolatoye-full.webp",
        link: "https://dr-olatoye.vercel.app/",
        gradient: "from-[#052653] to-[#2E7D32]",
        accentColor: "#2E7D32",
        year: "2026",
        type: "web"
    },
    {
        title: "Solibu Stories",
        category: "React / Three.js / Convex",
        description: "A digital story-reading platform for discovering, browsing, and reading books.",
        fullDescription: "Solibu Stories is a digital reading platform where readers can discover, browse, and enjoy a curated library of books. It offers a searchable catalogue, an in-browser reading experience with smooth page navigation, and comfortable dark and sepia themes for long sessions. Book pages come to life with animated 3D covers, turning a simple reading session into something memorable. An admin area keeps the library organized, while favourites and reviews help readers find their next book.",
        highlights: [
            "3D book animations with Three.js and React Three Fiber",
            "Full-stack architecture with Convex backend and Clerk auth",
            "Dark and sepia reading themes for comfortable browsing",
            "Admin panel, favorites, and reviews system"
        ],
        image: "/images/solibu-full.webp",
        link: "https://solibu-stories.vercel.app/",
        gradient: "from-[#0d0d10] to-[#b1862f]",
        accentColor: "#b1862f",
        year: "2026",
        type: "web"
    },
    {
        title: "LifeOS",
        category: "React / Productivity App",
        description: "A comprehensive AI-powered life operating system and productivity dashboard.",
        fullDescription: "LifeOS is a personal productivity dashboard that brings habit tracking, task management, journaling, and daily planning into one calm workspace. An AI decision engine helps users cut through indecision and focus on what matters today. Customizable widgets let each person shape the dashboard around their own routine. The interface is fast, clean, and built to make everyday planning feel effortless.",
        highlights: ["AI-powered Decision Engine integration", "Advanced habit and task tracking system", "Beautifully designed responsive dashboard", "Supabase authentication and data syncing"],
        image: "/images/lifeos-full.webp",
        link: "https://life-o-system.vercel.app/",
        gradient: "from-[#081a14] to-[#081a14]",
        accentColor: "#10b981",
        year: "2026",
        type: "web"
    },
    {
        title: "Belleville Dental Care (DEMO)",
        category: "React / TypeScript",
        description: "A modern platform for a dental clinic featuring appointment scheduling and patient resources.",
        fullDescription: "Belleville Dental Care is a personal frontend demo of a dental practice website, built to show how a clinic can attract and reassure patients online. It lets visitors book appointments, browse treatment descriptions, and find patient resources in a calm, professional setting. Every screen is responsive and easy to navigate on a phone, so patients can get the information they need in seconds. It is a demonstration project, not a commissioned clinic website.",
        highlights: ["Built with React and TypeScript for type-safe development", "Appointment scheduling and service description pages", "Patient resources and information hub", "Clean healthcare-grade UI design"],
        image: "/images/belleville-full.webp",
        link: "https://project-belleville-dental.vercel.app/",
        gradient: "from-[#2b5876] to-[#4e4376]",
        accentColor: "#4e4376",
        year: "2026",
        type: "web"
    },
    {
        title: "Tasty Crust (DEMO)",
        category: "Tailwind CSS / UI / UX",
        description: "An appetizing and responsive restaurant web application with fluid visual styling.",
        fullDescription: "Tasty Crust is a demonstration restaurant and bakery website designed to make menus, bookings, and ordering feel effortless. It presents dishes and booking options in an appetizing, image-led layout that works just as well on a phone as on a desktop. A simple cart experience lets visitors collect choices before they order. The focus throughout is on speed, clarity, and a look that makes the food the star.",
        highlights: ["Styled with Tailwind CSS for rapid, clean design", "Dedicated menu, booking & cart sections", "Strong UX focus with accessible color contrast", "Mobile-first, fully responsive layout"],
        image: "/images/crust-full.webp",
        link: "https://tasty-crust.vercel.app/",
        gradient: "from-[#f12711] to-[#f5af19]",
        accentColor: "#f12711",
        year: "2025",
        type: "web"
    },
    {
        title: "Stalworld Tech (DEMO)",
        category: "React.js",
        description: "A professional landing page and marketing site designed for Stalworld Tech.",
        fullDescription: "Stalworld Tech is a concept marketing site for a technology company, built to show how a clear brand story can turn visitors into enquiries. It explains the company's services, highlights its credibility, and guides readers toward getting in touch. Smooth transitions and a responsive layout keep the experience polished on every screen. It is a personal demonstration project, not a commissioned client site.",
        highlights: ["Built with React.js for a dynamic experience", "Custom responsive UI with smooth transitions", "Optimized for conversions and visual branding", "Deployed live on Vercel"],
        image: "/images/graphic-full.webp",
        link: "https://stalworldtech.vercel.app/",
        gradient: "from-[#07424e] to-[#05706d]",
        accentColor: "#05706d",
        year: "2025",
        type: "web"
    },
    {
        title: "Portfolio Website",
        category: "HTML / CSS / JS",
        description: "My very first website a personal portfolio built to kickstart my journey as a developer.",
        fullDescription: "This was my very first website, built to introduce myself when I was starting out as a developer. It is a simple, fast personal portfolio that presents who I am and what I do without relying on any framework. Building it from scratch taught me the fundamentals of web structure, responsive design, and user experience. It remains the foundation that every later project has built on.",
        highlights: ["First-ever website built from scratch", "Pure HTML, CSS & JavaScript, no frameworks", "Responsive layout for all screen sizes", "Deployed and live on Vercel"],
        image: "/images/port-full.webp",
        link: "https://port-murex-tau.vercel.app/",
        gradient: "from-[#1e1e1e] to-[#333333]",
        accentColor: "#6b7280",
        year: "2025",
        type: "web"
    },
    ...mobilePlaceholders
];

// Find a visible project by its URL slug.
export function findProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => !p.hidden && projectSlug(p.title) === slug);
}
