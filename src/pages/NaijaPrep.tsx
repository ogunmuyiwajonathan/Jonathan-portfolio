import { ArrowLeft, Download, Github, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SplitText from '../components/react-bits/SplitText';

export default function NaijaPrep() {
    const navigate = useNavigate();

    return (
        <div className="pt-10 mb-[60px]">
            <header className="mb-10">
                <button
                    onClick={() => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/works'))}
                    className="group inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-white/15 bg-[#0B0D14]/85 backdrop-blur-xl text-sm font-semibold text-white shadow-[0_4px_16px_rgba(0,0,0,0.45)] hover:bg-[#0B0D14] hover:border-white/35 transition-all"
                    aria-label="Back to Works"
                >
                    <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
                    Back to Works
                </button>
                <SplitText
                    text="NaijaPrep — Offline JAMB UTME Prep"
                    className="text-[clamp(2.2rem,5vw,4rem)] font-bold tracking-tight leading-[1.1] text-foreground"
                    delay={200}
                    animationFrom={{ opacity: 0, y: 40 }}
                    animationTo={{ opacity: 1, y: 0 }}
                    stagger={0.03}
                />
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Left column: app identity */}
                <div className="flex flex-col gap-8">
                    <div className="relative group">
                        <div className="w-48 h-48 rounded-[32px] bg-gradient-to-br from-[#0a2e1a] to-[#123f24] flex items-center justify-center border border-white/10 shadow-2xl overflow-hidden">
                            <img
                                src="/images/naijaprep-icon.png"
                                alt="NaijaPrep icon"
                                width={512}
                                height={512}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 right-0 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B0D14]/70 border border-white/15 backdrop-blur-xl text-sm font-semibold text-accent-blue shadow-lg">
                            <Smartphone size={16} /> Native Android
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs font-medium text-white/85 uppercase tracking-[1.5px] shadow-[0_4px_16px_rgba(0,0,0,0.35)]">
                            <span className="w-2 h-2 rounded-full bg-[#16a34a]" /> 2026 · JAMB UTME Prep
                        </div>
                        <h2 className="text-[1.5rem] font-bold text-white mb-2">Offline-first exam prep</h2>
                        <p className="text-text-dim leading-relaxed">
                            NaijaPrep helps Nigerian students prepare for the JAMB UTME exam without needing internet access or an account. It bundles thousands of real past questions covering Use of English plus three electives, with timed CBT exam mode, topic study guides, a mistake bank, flashcards, streaks, and a 16-week study plan. An AI tutor explains answers using your own API keys, kept privately on your device.
                        </p>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-4">
                        <a
                            href="https://github.com/ogunmuyiwajonathan/jamb-utme-prep-offline"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative flex items-center justify-center gap-2 px-5 py-3 text-white rounded-full font-bold text-[0.9rem] transition-all hover:scale-[1.02] overflow-hidden group/btn shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30"
                            style={{ backgroundColor: '#16a34a' }}
                        >
                            <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover/btn:translate-x-1">
                                <Github size={16} className="transition-transform duration-300 group-hover/btn:rotate-[-12deg] group-hover/btn:scale-110" />
                                GitHub Repo
                            </span>
                            <span
                                className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"
                                style={{
                                    background:
                                        'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%)',
                                }}
                            />
                        </a>
                        <a
                            href="https://github.com/ogunmuyiwajonathan/jamb-utme-prep-offline/releases"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative flex items-center justify-center gap-2 px-5 py-3 border border-white/10 text-white rounded-full font-bold text-[0.9rem] transition-all hover:border-white/30 hover:scale-[1.02] cursor-pointer overflow-hidden group/btn"
                        >
                            <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover/btn:translate-x-1">
                                <Download size={16} className="transition-transform duration-300 group-hover/btn:rotate-[-12deg] group-hover/btn:scale-110" />
                                Releases & APK
                            </span>
                            <span
                                className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"
                                style={{
                                    background:
                                        'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)',
                                }}
                            />
                        </a>
                    </div>
                </div>

                {/* Right column: details */}
                <div className="flex flex-col gap-6">
                    <div className="bg-[#111] border border-white/10 rounded-[24px] p-6 shadow-lg">
                        <h3 className="font-bold text-white mb-4 text-[1.1rem]">What it does</h3>
                        <p className="text-text-dim leading-relaxed mb-4">
                            NaijaPrep is an offline-first native Android app built with Kotlin and Jetpack Compose. Students practise real JAMB past questions in timed CBT mode — 60 English plus 40 per elective over 120 minutes — with per-subject breakdowns and admission cut-off readiness.
                        </p>
                        <p className="text-text-dim leading-relaxed">
                            Everything personal stays on the device in Room and DataStore. No login, no analytics, no ads, and no network needed after install.
                        </p>
                    </div>

                    <div className="bg-[#111] border border-white/10 rounded-[24px] p-6 shadow-lg">
                        <h3 className="font-bold text-white mb-4 text-[1.1rem]">Study tools</h3>
                        <ul className="space-y-3 text-text-dim leading-relaxed">
                            <li className="flex items-start gap-3">
                                <span className="text-accent-blue mt-1 shrink-0">&#8226;</span>
                                <span>Topic study guides, mistake bank, flashcards, streaks, and a 16-week plan</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-blue mt-1 shrink-0">&#8226;</span>
                                <span>AI tutor that explains answers using your own API keys</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-blue mt-1 shrink-0">&#8226;</span>
                                <span>Silent update check via GitHub Releases with automatic APK installer handoff</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-blue mt-1 shrink-0">&#8226;</span>
                                <span>Thousands of real ALOC past questions bundled offline</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-[#111] border border-white/10 rounded-[24px] p-6 shadow-lg mt-auto">
                        <h3 className="font-bold text-white mb-4 text-[1.1rem]">Stack</h3>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 rounded-full bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs text-white/85">Kotlin</span>
                            <span className="px-3 py-1 rounded-full bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs text-white/85">Jetpack Compose</span>
                            <span className="px-3 py-1 rounded-full bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs text-white/85">Room · DataStore</span>
                            <span className="px-3 py-1 rounded-full bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs text-white/85">Retrofit · WorkManager</span>
                            <span className="px-3 py-1 rounded-full bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs text-white/85">Gemini / OpenRouter</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

