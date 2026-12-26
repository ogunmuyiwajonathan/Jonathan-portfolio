import { ArrowLeft, Download, ExternalLink, Github, Smartphone, type LucideIcon } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import SplitText from '../components/react-bits/SplitText';
import { findProjectBySlug, stackTags } from '../data/projects';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function ProjectDetail() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const project = slug ? findProjectBySlug(slug) : undefined;

    usePageTitle(project ? project.title : 'Project not found');

    const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/works'));

    if (!project) {
        return (
            <div className="pt-16 mb-[60px]">
                <button
                    onClick={goBack}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 mb-10 rounded-full border border-white/15 bg-[#0B0D14]/95 backdrop-blur-xl text-sm font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.55)] hover:bg-[#0B0D14] hover:border-white/35 transition-all"
                    aria-label="Back to Works"
                >
                    <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
                    Back to Works
                </button>
                <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold text-foreground mb-4">Project not found</h1>
                <p className="text-text-dim leading-relaxed">
                    This project may have been renamed or removed. Head back to the works page to see everything.
                </p>
            </div>
        );
    }

    const tags = stackTags(project.category);
    const actions: { label: string; href: string; icon: LucideIcon; primary?: boolean }[] = [];
    if (project.type === 'desktop') {
        actions.push({ label: 'Download App', href: project.downloadUrl ?? project.link, icon: Download, primary: true });
        actions.push({ label: 'Visit Website', href: project.website ?? project.link, icon: ExternalLink });
        if (project.githubRepo) {
            actions.push({ label: 'GitHub Repo', href: project.githubRepo, icon: Github });
        }
    } else {
        const PrimaryIcon = project.type === 'app' ? Github : ExternalLink;
        actions.push({
            label: project.type === 'app' ? 'GitHub Repo' : 'View Website',
            href: project.link,
            icon: PrimaryIcon,
            primary: true,
        });
        if (project.website && project.website !== project.link) {
            actions.push({ label: 'Visit Website', href: project.website, icon: ExternalLink });
        }
        if (project.githubRepo && project.githubRepo !== project.link) {
            actions.push({ label: 'GitHub Repo', href: project.githubRepo, icon: Github });
        }
    }

    return (
        <div className="pt-16 mb-[60px]">
            <header className="mb-10 flex flex-col items-start">
                <button
                    onClick={goBack}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 mb-10 rounded-full border border-white/15 bg-[#0B0D14]/95 backdrop-blur-xl text-sm font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.55)] hover:bg-[#0B0D14] hover:border-white/35 transition-all"
                    aria-label="Back to Works"
                >
                    <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
                    Back to Works
                </button>
                <SplitText
                    text={project.title}
                    className="text-[clamp(2.2rem,5vw,4rem)] font-bold tracking-tight leading-[1.1] text-foreground"
                    delay={200}
                    animationFrom={{ opacity: 0, y: 40 }}
                    animationTo={{ opacity: 1, y: 0 }}
                    stagger={0.03}
                />
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Left column: project identity */}
                <div className="flex flex-col gap-8">
                    <div className="relative group">
                        <div className={`w-full aspect-[16/10] rounded-[32px] bg-gradient-to-br ${project.gradient} flex items-center justify-center border border-white/10 shadow-2xl overflow-hidden`}>
                            <img
                                src={project.image}
                                alt={project.title}
                                width={800}
                                height={500}
                                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                        </div>
                        <div className="absolute -bottom-6 right-0 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B0D14]/70 border border-white/15 backdrop-blur-xl text-sm font-semibold text-white shadow-lg">
                            <Smartphone size={16} style={{ color: project.accentColor }} />
                            {project.year} · {project.type === 'app' ? 'Android App' : project.type === 'desktop' ? 'Desktop App' : 'Web Project'}
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs font-medium text-white/85 uppercase tracking-[1.5px] shadow-[0_4px_16px_rgba(0,0,0,0.35)]">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.accentColor }} /> {project.category}
                        </div>
                        <h2 className="text-[1.5rem] font-bold text-white">Overview</h2>
                        <p className="text-text-dim leading-relaxed">{project.description}</p>
                    </div>

                    <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap gap-4">
                        {actions.map(({ label, href, icon: Icon, primary }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={
                                    primary
                                        ? "relative flex items-center justify-center gap-2 px-5 py-3 text-white rounded-full font-bold text-[0.9rem] transition-all hover:scale-[1.02] overflow-hidden group/btn shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30"
                                        : "relative flex items-center justify-center gap-2 px-5 py-3 border border-white/10 text-white rounded-full font-bold text-[0.9rem] transition-all hover:border-white/30 hover:scale-[1.02] cursor-pointer overflow-hidden group/btn"
                                }
                                style={primary ? { backgroundColor: project.accentColor } : undefined}
                            >
                                <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover/btn:translate-x-1">
                                    <Icon size={16} className="transition-transform duration-300 group-hover/btn:rotate-[-12deg] group-hover/btn:scale-110" />
                                    {label}
                                </span>
                                <span
                                    className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"
                                    style={{
                                        background: primary
                                            ? 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%)'
                                            : 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)',
                                    }}
                                />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Right column: details */}
                <div className="flex flex-col gap-6">
                    <div className="bg-[#111] border border-white/10 rounded-[24px] p-6 shadow-lg">
                        <h3 className="font-bold text-white mb-4 text-[1.1rem]">About this project</h3>
                        <p className="text-text-dim leading-relaxed">{project.fullDescription}</p>
                    </div>

                    <div className="bg-[#111] border border-white/10 rounded-[24px] p-6 shadow-lg">
                        <h3 className="font-bold text-white mb-4 text-[1.1rem]">Highlights</h3>
                        <ul className="space-y-3 text-text-dim leading-relaxed">
                            {project.highlights.map((h, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <span className="mt-1 shrink-0" style={{ color: project.accentColor }}>&#8226;</span>
                                    <span>{h}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-[#111] border border-white/10 rounded-[24px] p-6 shadow-lg mt-auto">
                        <h3 className="font-bold text-white mb-4 text-[1.1rem]">Stack</h3>
                        <div className="flex flex-wrap gap-2">
                            {tags.map((t) => (
                                <span key={t} className="px-3 py-1 rounded-full bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs text-white/85">{t}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
