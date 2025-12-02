
import React, { useState, useEffect } from 'react';

interface PresentationModeProps {
    isOpen: boolean;
    onClose: () => void;
    onTabChange: (tab: string) => void;
    onThemeToggle: () => void;
}

interface Slide {
    id: number;
    title: string;
    content: React.ReactNode;
    targetTab?: string;
    highlightSelector?: string; // CSS selector to optionally highlight
}

export const PresentationMode: React.FC<PresentationModeProps> = ({ 
    isOpen, 
    onClose, 
    onTabChange,
    onThemeToggle
}) => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    const slides: Slide[] = [
        {
            id: 0,
            title: "S.P.A.R.K – Overview",
            content: (
                <div className="space-y-4">
                    <p className="text-lg">Welcome to the <strong>Smart Personal AI Resume Kit</strong>.</p>
                    <p>A next-generation career tool designed to solve the "Blank Page Problem" for job seekers.</p>
                    <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300">
                        <li><strong>Problem:</strong> Resumes are hard to write, harder to format, and often fail ATS checks.</li>
                        <li><strong>Solution:</strong> An AI-powered, privacy-first React application.</li>
                    </ul>
                </div>
            ),
            targetTab: 'Content'
        },
        {
            id: 1,
            title: "AI-Powered Content Generation",
            content: (
                <div className="space-y-4">
                    <p>The core of S.P.A.R.K is intelligent writing assistance.</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                            <strong className="block mb-1 text-sky-600">Smart Suggestions</strong>
                            Auto-generates professional summaries and experience points based on a target role.
                        </div>
                        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                            <strong className="block mb-1 text-sky-600">Adaptive Learning</strong>
                            The app "learns" user preferences (e.g., "use metrics", "be concise") from edits in real-time.
                        </div>
                    </div>
                </div>
            ),
            targetTab: 'Content'
        },
        {
            id: 2,
            title: "Tailored Cover Letters",
            content: (
                <div className="space-y-4">
                    <p>Writing cover letters is tedious. S.P.A.R.K automates it.</p>
                    <p>By combining the user's resume data with the specific <strong>Job Description</strong>, we generate a highly personalized, compelling letter in seconds.</p>
                    <p className="text-sm italic text-slate-500">Supports PDF export for immediate application.</p>
                </div>
            ),
            targetTab: 'Cover Letter'
        },
        {
            id: 3,
            title: "Interview Preparation",
            content: (
                <div className="space-y-4">
                    <p>Getting the interview is only half the battle.</p>
                    <p>S.P.A.R.K generates a custom <strong>Interview Prep Kit</strong> containing:</p>
                    <ul className="list-disc list-inside text-sm space-y-1">
                        <li>Behavioral questions with STAR-method answers based on <em>actual</em> resume experience.</li>
                        <li>Technical questions relevant to the specific job description.</li>
                        <li>Strategic questions to ask the interviewer.</li>
                    </ul>
                </div>
            ),
            targetTab: 'Interview Prep'
        },
        {
            id: 4,
            title: "Design & Customization",
            content: (
                <div className="space-y-4">
                    <p>Aesthetics matter. Users can instantly visualize their data in different formats.</p>
                    <div className="flex gap-2 flex-wrap">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-bold">Classic</span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-bold">Modern</span>
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-bold">Professional</span>
                        <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs font-bold">Creative</span>
                    </div>
                    <p className="text-sm">Full control over typography, spacing, and accent colors with live preview.</p>
                </div>
            ),
            targetTab: 'Design'
        },
        {
            id: 5,
            title: "Analysis & Optimization",
            content: (
                <div className="space-y-4">
                    <p>We don't just guess; we analyze.</p>
                    <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span><strong>ATS Check:</strong> Simulates parsing algorithms to ensure readability.</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            <span><strong>Job Match:</strong> Scores the resume against the specific JD keywords.</span>
                        </li>
                    </ul>
                </div>
            ),
            targetTab: 'Analyze & Export'
        },
        {
            id: 6,
            title: "Technical Architecture",
            content: (
                <div className="space-y-4">
                    <p>Built for performance and privacy.</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <strong>Frontend</strong>
                            <ul className="list-disc list-inside text-slate-500 dark:text-slate-400">
                                <li>React 19</li>
                                <li>TypeScript</li>
                                <li>Tailwind CSS</li>
                            </ul>
                        </div>
                        <div>
                            <strong>AI & Data</strong>
                            <ul className="list-disc list-inside text-slate-500 dark:text-slate-400">
                                <li>Google Gemini API</li>
                                <li>Local Storage (Privacy)</li>
                                <li>Client-side PDF Gen</li>
                            </ul>
                        </div>
                    </div>
                </div>
            ),
            targetTab: 'Content'
        }
    ];

    // Keyboard navigation
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === 'Space') {
                if (currentSlideIndex < slides.length - 1) setCurrentSlideIndex(curr => curr + 1);
            } else if (e.key === 'ArrowLeft') {
                if (currentSlideIndex > 0) setCurrentSlideIndex(curr => curr - 1);
            } else if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, currentSlideIndex, slides.length, onClose]);

    // Effect to trigger tab changes
    useEffect(() => {
        if (isOpen && slides[currentSlideIndex].targetTab) {
            onTabChange(slides[currentSlideIndex].targetTab!);
        }
    }, [currentSlideIndex, isOpen, onTabChange]);

    if (!isOpen) return null;

    const currentSlide = slides[currentSlideIndex];

    return (
        <div className="fixed inset-0 z-[100] pointer-events-none flex items-end justify-center sm:pb-8 pb-0">
            {/* Backdrop to dim the app slightly but keep it visible */}
            <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[1px] pointer-events-auto" onClick={onClose} />

            {/* Slide Controller */}
            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-2xl sm:rounded-2xl w-full max-w-3xl p-6 sm:p-8 relative pointer-events-auto transform transition-all duration-300 ease-out animate-slide-up">
                
                {/* Header */}
                <div className="flex justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                            Presentation Mode • Slide {currentSlideIndex + 1}/{slides.length}
                        </span>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">
                            {currentSlide.title}
                        </h2>
                    </div>
                    <button 
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
                        title="Exit Presentation (Esc)"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="mb-8 text-slate-700 dark:text-slate-300">
                    {currentSlide.content}
                </div>

                {/* Controls */}
                <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setCurrentSlideIndex(Math.max(0, currentSlideIndex - 1))}
                            disabled={currentSlideIndex === 0}
                            className="flex items-center px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            Prev
                        </button>
                        <button 
                            onClick={() => setCurrentSlideIndex(Math.min(slides.length - 1, currentSlideIndex + 1))}
                            disabled={currentSlideIndex === slides.length - 1}
                            className="flex items-center px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white disabled:opacity-50 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:text-slate-500 transition-colors font-medium shadow-md shadow-sky-500/20"
                        >
                            Next
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* Progress Indicators */}
                        <div className="flex gap-1.5">
                            {slides.map((slide, idx) => (
                                <div 
                                    key={slide.id}
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        idx === currentSlideIndex 
                                            ? 'w-6 bg-sky-500' 
                                            : 'w-2 bg-slate-300 dark:bg-slate-700'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

            </div>
            <style>{`
                @keyframes slide-up {
                    from { transform: translateY(100%); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .animate-slide-up {
                    animation: slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                }
            `}</style>
        </div>
    );
};
