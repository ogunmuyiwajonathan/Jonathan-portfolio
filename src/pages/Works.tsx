import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useScrollLock } from '@/hooks/useScrollLock';
import { ArrowRight, ExternalLink, X, Calendar, Tag } from 'lucide-react';
import SpotlightCard from '../components/react-bits/SpotlightCard';
import SplitText from '../components/react-bits/SplitText';
import Skeleton from '../components/Skeleton';
import ScrollReveal from '@/components/ScrollReveal';

interface Project {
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
}

// The seven legacy cards ship three widths each (-300w / -600w / -full). A project
// with a single WebP has no -full. in its path, and String.replace would no-op and
// emit three descriptors for one file, so those cards get no srcSet at all.
function cardSrcSet(image: string): string | undefined {
    if (!image.includes('-full.')) return undefined;
    return `${image.replace('-full.', '-300w.')} 300w, ${image.replace('-full.', '-600w.')} 600w, ${image} 1024w`;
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

const projects: Project[] = [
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
        description: "Offline-first exam prep app for Nigerian JAMB UTME candidates, with real past questions, topic study guides, mistake tracking, and an AI tutor — no login, no ads, and no data needed after install.",
        fullDescription: "NaijaPrep is an offline exam prep app for Nigerian students taking the JAMB UTME. It bundles thousands of real past questions and timed practice exams that reproduce the real test, so students can study anywhere without internet access or an account. Topic guides, mistake tracking, flashcards, and a 16-week plan keep preparation organized. An AI tutor explains answers using a student's own API keys, which stay private on the device.",
        highlights: [
            "Offline-first native Android app — no login, no ads, no backend",
            "Thousands of real past questions with timed CBT exam mode",
            "Topic study guides, mistake bank, flashcards, streaks, and a 16-week plan",
            "AI tutor with user-provided API keys, stored locally on device",
            "Silent update check via GitHub Releases with automatic APK installer handoff"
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
        category: "React.js ",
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

export default function Works() {
    const navigate = useNavigate();
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState<"all" | "web" | "app" | "desktop">("all");

    usePageTitle('Works');
    useEffect(() => {
        // Simulate loading delay
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    // Filtered list: placeholders (hidden: true) never render on the live site.
    const visibleProjects = projects.filter(
        (p) => !p.hidden && (filter === "all" || p.type === filter)
    );

    // A tab only shows for a type that has at least one visible project.
    const typesPresent = [...new Set(projects.filter((p) => !p.hidden).map((p) => p.type))];

    // If the active filter has no visible projects (e.g. placeholders got hidden again), fall back to All.
    useEffect(() => {
        if (filter !== "all" && visibleProjects.length === 0) {
            setFilter("all");
        }
    }, [filter, visibleProjects.length]);

    // Lock page scroll while the details overlay is open
    useScrollLock(!!selectedProject);

    return (
        <div className="pt-10 mb-[60px]">
            <header className="mb-10">
                {/* <BlurText
                    text="Portfolio"
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className="text-accent-blue font-semibold text-[0.8rem] uppercase tracking-[2px] mb-2"
                /> */}
                <SplitText
                    text="Check out my featured projects."
                    className="text-[clamp(2.2rem,5vw,4rem)] font-bold tracking-tight leading-[1.1] text-foreground"
                    delay={200}
                    animationFrom={{ opacity: 0, y: 40 }}
                    animationTo={{ opacity: 1, y: 0 }}
                    stagger={0.03}
                />
            </header>

            {/* Project type filter — segmented tabs, only shown for types with visible projects */}
            <div className="flex flex-wrap items-center gap-2 mb-8" role="tablist" aria-label="Filter projects by type">
                {(["all", "web", "app", "desktop"] as const).map((t) => (
                    (t === "all" || typesPresent.includes(t)) && (
                        <button
                            key={t}
                            role="tab"
                            aria-selected={filter === t}
                            onClick={() => setFilter(t)}
                            className={`px-5 py-2 rounded-full text-[0.8rem] font-semibold capitalize transition-all duration-300 ${
                                filter === t
                                    ? "bg-white text-black shadow-lg"
                                    : "bg-white/5 text-foreground/70 border border-white/10 hover:bg-white/10 hover:text-foreground"
                            }`}
                        >
                            {t}
                        </button>
                    )
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {isLoading ? (
                    // Skeleton Grid
                    Array.from({ length: 4 }).map((_, i) => (
                        <div key={`skeleton-${i}`} className="p-6 flex flex-col h-[500px] border border-white/5 rounded-[30px] bg-white/5">
                            <Skeleton className="w-full h-[260px] rounded-[20px] mb-6" />
                            <Skeleton className="w-1/4 h-3 mb-4 rounded-full" />
                            <Skeleton className="w-3/4 h-8 mb-4 rounded-lg" />
                            <Skeleton className="w-full h-20 mb-6 rounded-lg" />
                            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                                <Skeleton className="w-full sm:w-32 h-11 rounded-full" />
                                <Skeleton className="w-full sm:w-32 h-11 rounded-full" />
                            </div>
                        </div>
                    ))
                ) : visibleProjects.length === 0 ? (
                    <p className="text-foreground/60 col-span-full py-10 text-center">
                        No projects in this category yet.
                    </p>
                ) : (
                    <>
                        {visibleProjects.map((project, i) => (
                        <ScrollReveal key={i} direction="up" delay={i * 0.05} className="group flex flex-col h-full">
                            <SpotlightCard className="p-6 flex flex-col h-full transition-all duration-500 group-hover:-translate-y-2 group-hover:bg-[#1f1f1f]/80 sm:p-8">
                                {/* Image */}
                                <div className={`w-full h-[220px] sm:h-[260px] rounded-[20px] overflow-hidden mb-6 flex items-center justify-center bg-gradient-to-tr ${project.gradient}`}>
                                    <img
                                        src={project.image}
                                        srcSet={cardSrcSet(project.image)}
                                        sizes="(max-width: 768px) calc(100vw - 48px), calc((1140px - 48px) / 2)"
                                        alt={project.title}
                                        width={400}
                                        height={260}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>

                                {/* Category & Title */}
                                <span className="text-[0.7rem] text-text-dim uppercase tracking-[1px] font-bold mb-1">
                                    {project.category}
                                </span>
                                <h3 className="text-[1.4rem] font-bold text-foreground mb-3">
                                    {project.title}
                                </h3>

                                {/* Description */}
                                <p className="text-text-dim text-[0.9rem] leading-relaxed mb-6">
                                    {project.description}
                                </p>

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-auto">
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="relative flex items-center justify-center sm:justify-start gap-2 px-5 min-h-[44px] py-2.5 text-white rounded-full text-[0.85rem] sm:text-[0.8rem] font-bold transition-all duration-300 hover:scale-105 overflow-hidden group/btn shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30" style={{ backgroundColor: project.accentColor }}
                                    >
                                        <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover/btn:translate-x-1">
                                            <ExternalLink size={14} className="transition-transform duration-300 group-hover/btn:rotate-[-12deg] group-hover/btn:scale-110" />
                                            {project.type === "app" ? "GitHub Repo" : project.type === "desktop" ? "Download App" : "View Website"}
                                        </span>
                                        <span
                                            className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"
                                            style={{
                                                background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%)"
                                            }}
                                        />
                                    </a>
                                    <button
                                        onClick={() => { if (project.type === "app") { navigate("/works/naijaprep"); } else { setSelectedProject(project); } }}
                                        className="relative flex items-center justify-center sm:justify-start gap-2 px-5 min-h-[44px] py-2.5 border border-white/10 text-text-dim rounded-full text-[0.85rem] sm:text-[0.8rem] font-bold transition-all duration-300 hover:border-white/30 hover:text-foreground hover:scale-105 cursor-pointer overflow-hidden group/btn"
                                    >
                                        <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover/btn:translate-x-1">
                                            Read More
                                            <ArrowRight size={14} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                                        </span>
                                        <span
                                            className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"
                                            style={{
                                                background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)"
                                            }}
                                        />
                                    </button>
                                </div>
                            </SpotlightCard>
                        </ScrollReveal>
                        ))}
                        
                        {/* Coming Soon Card */}
                        <ScrollReveal direction="up" delay={0.3} className="group flex flex-col h-full">
                            <SpotlightCard className="p-6 flex flex-col h-full transition-all duration-500 sm:p-8 items-center justify-center min-h-[350px] border-dashed border-2 border-white/10 bg-transparent opacity-60 hover:opacity-100 hover:border-white/30">
                                <div className="text-center space-y-4">
                                    <div className="text-5xl mb-4">??</div>
                                    <h3 className="text-[1.4rem] font-bold text-foreground">More Projects Coming Soon</h3>
                                    <p className="text-text-dim text-[0.9rem] max-w-[250px] mx-auto">
                                        I'm constantly working on new ideas and experiments. Check back later!
                                    </p>
                                </div>
                            </SpotlightCard>
                        </ScrollReveal>
                    </>
                )}
            </div>

            {/* Modal */}
            {selectedProject && (
                <div
                    className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/70 backdrop-blur-md animate-in fade-in duration-300"
                    onClick={() => setSelectedProject(null)}
                >
                    <div
                        className="relative w-full max-w-lg bg-[#111] border-t md:border border-white/10 rounded-t-[32px] md:rounded-[28px] overflow-y-auto shadow-2xl h-[85vh] md:h-auto md:max-h-[85vh] animate-in slide-in-from-bottom-8 md:slide-in-from-bottom-0 md:zoom-in-95 duration-300"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Modal Image - compact strip */}
                        <div className={`sticky top-0 z-20 w-full h-[100px] bg-gradient-to-tr ${selectedProject.gradient} flex items-center justify-center overflow-hidden rounded-t-[32px] md:rounded-t-none`}>
                            <img
                                src={selectedProject.image}
                                alt={selectedProject.title}
                                width={400}
                                height={100}
                                loading="lazy"
                                decoding="async"
                                className="h-full object-contain"
                            />

                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/10"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="p-5">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-[0.7rem] text-accent-blue font-bold tracking-[2px] uppercase">
                                    {selectedProject.category}
                                </span>
                                <span className="w-1 h-1 bg-text-dim rounded-full" />
                                <span className="text-[0.7rem] text-text-dim flex items-center gap-1">
                                    <Calendar size={11} /> {selectedProject.year}
                                </span>
                            </div>

                            <h2 className="text-[1.4rem] font-bold text-white mb-3">
                                {selectedProject.title}
                            </h2>

                            <p className="text-text-dim leading-relaxed mb-4 text-[0.85rem]">
                                {selectedProject.fullDescription}
                            </p>

                            {/* Highlights */}
                            <div className="mb-4">
                                <p className="text-[0.7rem] text-text-dim font-bold uppercase tracking-[2px] mb-3 flex items-center gap-2">
                                    <Tag size={11} /> Project Highlights
                                </p>
                                <ul className="space-y-2">
                                    {selectedProject.highlights.map((h, i) => (
                                        <li key={i} className="flex items-start gap-2 text-[0.9rem] text-white/80">
                                            <span className="text-accent-blue mt-1.5 shrink-0">?</span>
                                            {h}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <a
                                href={selectedProject.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative flex items-center justify-center gap-2 w-full py-3 text-white rounded-full font-bold text-[0.9rem] transition-all hover:scale-[1.02] overflow-hidden group/btn shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30" style={{ backgroundColor: selectedProject.accentColor }}
                            >
                                <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover/btn:translate-x-1">
                                    <ExternalLink size={16} className="transition-transform duration-300 group-hover/btn:rotate-[-12deg] group-hover/btn:scale-110" />
                                    Visit {selectedProject.title}
                                </span>
                                <span
                                    className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"
                                    style={{
                                        background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)"
                                    }}
                                />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}















