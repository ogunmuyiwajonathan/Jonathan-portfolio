import { ArrowLeft, Download, Github, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SplitText from '../components/react-bits/SplitText';

export default function NaijaPrep() {
    const navigate = useNavigate();

    return (
        <div className="pt-16 mb-[60px]">
            <header className="mb-10 flex flex-col items-start">
                <button
                    onClick={() => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/works'))}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 mb-10 rounded-full border border-white/15 bg-[#0B0D14]/95 backdrop-blur-xl text-sm font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.55)] hover:bg-[#0B0D14] hover:border-white/35 transition-all"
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
                            <span className="w-2 h-2 rounded-full bg-[#16a34a]" /> 2026 · v1.2.0 · JAMB UTME Prep
                        </div>
                        <h2 className="text-[1.5rem] font-bold text-white mb-2">Offline-first JAMB UTME prep</h2>
                        <p className="text-text-dim leading-relaxed">
                            NaijaPrep helps Nigerian students prepare for the JAMB UTME without needing internet access or an account. It bundles 11,450+ real past questions from 2001–2025 across all eight subjects — Use of English plus any three of Mathematics, Physics, Chemistry, Biology, Christian Religious Knowledge, Government and Literature in English — with a full CBT mock scored /400, a Daily 10-question JAMB Sprint, topic drills, past-question search, a mistake bank, flashcards, topic guides and a 16-week study plan. An AI Study Coach explains answers using your own API keys, kept privately on your device.
                        </p>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-4">
                        <a
                            href="https://github.com/ogunmuyiwajonathan/jamb-utme-prep-offline/releases/latest/download/NaijaPrep-v1.2.0.apk"
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            className="relative flex items-center justify-center gap-2 px-5 py-3 text-white rounded-full font-bold text-[0.9rem] transition-all hover:scale-[1.02] overflow-hidden group/btn shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30"
                            style={{ backgroundColor: '#16a34a' }}
                        >
                            <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover/btn:translate-x-1">
                                <Download size={16} className="transition-transform duration-300 group-hover/btn:rotate-[-12deg] group-hover/btn:scale-110" />
                                Download APK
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
                            href="https://github.com/ogunmuyiwajonathan/jamb-utme-prep-offline"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative flex items-center justify-center gap-2 px-5 py-3 border border-white/10 text-white rounded-full font-bold text-[0.9rem] transition-all hover:border-white/30 hover:scale-[1.02] cursor-pointer overflow-hidden group/btn"
                        >
                            <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover/btn:translate-x-1">
                                <Github size={16} className="transition-transform duration-300 group-hover/btn:rotate-[-12deg] group-hover/btn:scale-110" />
                                GitHub Repo
                            </span>
                            <span
                                className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"
                                style={{
                                    background:
                                        'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)',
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
                            NaijaPrep is an offline-first native Android app built with Kotlin and Jetpack Compose for Android 7.0 and newer. It bundles all eight UTME subjects — Use of English plus any three of Mathematics, Physics, Chemistry, Biology, Christian Religious Knowledge, Government and Literature in English — with 11,450+ real past questions from 2001 to 2025. Students sit a full CBT mock (60 English plus 40 per elective, 180 questions in 120 minutes, scored /400), build custom exams, practise by topic with exam-year badges and check admission cut-off readiness.
                        </p>
                        <p className="text-text-dim leading-relaxed">
                            The question bank and study tools stay on the device in Room and DataStore, with no login, no account, no ads and no backend. The optional AI Study Coach uses the student's own API keys, stored locally on the phone. v1.2.0 makes full-exam submission near-instant by grading and saving mistakes in a single database write, sends real question diagrams to vision AI (with an honest text-only fallback), renders proper math symbols in AI answers and speeds up page switching; v1.1.3 added faster flashcards, offline-first explanations and a photo-aware AI Study Coach, and the earlier v1.1.2 clean-up retired outdated pre-2025 novel questions and hid incomplete ones, so students only see clean questions.
                        </p>
                    </div>

                    <div className="bg-[#111] border border-white/10 rounded-[24px] p-6 shadow-lg">
                        <h3 className="font-bold text-white mb-4 text-[1.1rem]">Study tools</h3>
                        <ul className="space-y-3 text-text-dim leading-relaxed">
                            <li className="flex items-start gap-3">
                                <span className="text-accent-blue mt-1 shrink-0">&#8226;</span>
                                <span>Full CBT mock — 180 questions in 120 minutes, scored /400 — plus timed practice and custom exams</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-blue mt-1 shrink-0">&#8226;</span>
                                <span>Daily 10-question JAMB Sprint with a streak, topic drills with exam-year badges, and past-question search</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-blue mt-1 shrink-0">&#8226;</span>
                                <span>Mistake bank, bookmarks, flashcards, topic study guides and a 16-week study plan with milestones</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-blue mt-1 shrink-0">&#8226;</span>
                                <span>AI Study Coach that explains answers using your own API keys — now with photo input for questions and diagrams, plus a Quiz me mode, local chat history and cached explanations</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-blue mt-1 shrink-0">&#8226;</span>
                                <span>v1.2.0 polish: near-instant exam submit, diagram-aware AI explanations, real math symbols in AI answers and snappier page switching</span>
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
                            <span className="px-3 py-1 rounded-full bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs text-white/85">Gemini / OpenRouter (BYOK)</span>
                            <span className="px-3 py-1 rounded-full bg-[#0B0D14]/45 backdrop-blur-xl border border-white/15 text-xs text-white/85">Android 7.0+ (minSdk 24)</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

