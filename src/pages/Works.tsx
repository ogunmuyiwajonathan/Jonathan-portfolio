import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ArrowRight, ExternalLink } from 'lucide-react';
import SpotlightCard from '../components/react-bits/SpotlightCard';
import SplitText from '../components/react-bits/SplitText';
import Skeleton from '../components/Skeleton';
import ScrollReveal from '@/components/ScrollReveal';
import { cardSrcSet, projects, projectSlug } from '@/data/projects';

export default function Works() {
    const navigate = useNavigate();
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

    return (
        <div className="pt-10 mb-[60px]">
            <header className="mb-10">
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
                                        href={project.type === "desktop" ? (project.downloadUrl ?? project.link) : project.link}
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
                                        onClick={() => navigate(`/works/${projectSlug(project.title)}`)}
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
        </div>
    );
}
