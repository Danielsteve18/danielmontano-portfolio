'use client';

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STACK = [
    { id: "js", name: "JavaScript", level: 60, color: "#f7df1e", logo: "js" },
    { id: "react", name: "React", level: 70, color: "#61dafb", logo: "react" },
    { id: "nextjs", name: "Next.js", level: 40, color: "#000000", logo: "nextjs" },
    { id: "nodejs", name: "Node.js", level: 45, color: "#339933", logo: "nodejs" },
    { id: "html", name: "HTML5", level: 90, color: "#e34f26", logo: "html" },
    { id: "css", name: "CSS3", level: 60, color: "#1572b6", logo: "css" }
];

const TOOLS = [
    { id: "mysql", name: "MySQL", level: 40, color: "#4479a1", logo: "mysql" },
    { id: "mongodb", name: "MongoDB", level: 50, color: "#47a248", logo: "mongodb" },
    { id: "git", name: "Git", level: 85, color: "#f05032", logo: "git" },
    { id: "github", name: "GitHub", level: 90, color: "#181717", logo: "github" },
    { id: "docker", name: "Docker", level: 60, color: "#2496ed", logo: "docker" },
    { id: "vscode", name: "VS Code", level: 87, color: "#007acc", logo: "vscode" }
];

const ALL_SKILLS = [...STACK, ...TOOLS];

const AI_LIST = [
    { name: "Gemini", color: "8E75FF", logo: "googlegemini" },
    { name: "Claude", color: "d97a5c", logo: "anthropic" },
    { name: "ChatGPT", color: "10a37f", logo: "openai" }
];

export default function StackSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const leftIconsRef = useRef<(HTMLDivElement | null)[]>([]);
    const rightBarsRef = useRef<(HTMLDivElement | null)[]>([]);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const [linePaths, setLinePaths] = useState<string[]>([]);

    useEffect(() => {
        const handleResize = () => {
            if (typeof window !== 'undefined') {
                setDimensions({ width: window.innerWidth, height: window.innerHeight });
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=2500", // Dura 2500px de scroll anclado
                    scrub: 1,
                    pin: true,
                }
            });

            // Init state
            gsap.set(".skill-bar-row, .skill-line", { opacity: 0 });
            gsap.set(".skill-line", { strokeDashoffset: 1200 });

            // 1. Icon Emergence & Card Reveal
            tl.fromTo(".tech-icon-container",
                { x: "30vw", y: "40vh", opacity: 0, scale: 0 },
                { x: 0, y: 0, opacity: 1, scale: 1, stagger: { amount: 0.8, from: "start" }, ease: "power3.out", duration: 2 }
            );

            tl.fromTo(".focus-card",
                { opacity: 0, x: 50 },
                { opacity: 1, x: 0, duration: 1.5, ease: "power2.out" },
                "-=1.5"
            );

            // 2. Sequential Stages (Groups of 3)
            const stageIndices = [0, 6, 3, 9];
            stageIndices.forEach((startIndex, stageIdx) => {
                const label = `stage-${stageIdx}`;
                const currentIndices = [startIndex, startIndex + 1, startIndex + 2];
                const selectors = currentIndices.map(idx => ({
                    line: `.line-idx-${idx}`,
                    bar: `.bar-idx-${idx}`
                }));

                tl.add(label);
                selectors.forEach((sel, i) => {
                    tl.to(sel.line, { opacity: 1, duration: 0.1 }, label);
                    tl.to(sel.line, { strokeDashoffset: 0, duration: 0.8, ease: "power1.inOut" }, label + (i * 0.1));
                    tl.to(sel.bar, { opacity: 1, x: 0, duration: 0.5 }, label + (i * 0.15));
                });

                tl.to({}, { duration: 0.8 });

                if (stageIdx < 3) {
                    selectors.forEach(sel => {
                        tl.to(sel.line, { strokeDashoffset: 1200, opacity: 0, duration: 0.4 });
                        tl.to(sel.bar, { opacity: 0, x: -30, duration: 0.4 }, "<");
                    });
                }
            });

            // 3. CHAOTIC DISASSEMBLY (Desmonte)
            const chaosLabel = "chaos-start";
            tl.add(chaosLabel, "+=0.5");

            tl.to(".tech-icon-container, .column-label", {
                x: () => (Math.random() - 0.5) * 1500,
                y: () => (Math.random() - 0.5) * 1500,
                rotation: () => (Math.random() - 0.5) * 1000,
                scale: 0,
                opacity: 0,
                duration: 2,
                stagger: { amount: 0.5, from: "random" },
                ease: "power2.in"
            }, chaosLabel);

            tl.to(".focus-card", {
                x: 1000,
                y: -500,
                rotation: 45,
                opacity: 0,
                duration: 1.5,
                ease: "back.in(1.7)"
            }, chaosLabel);

            tl.to(".skill-line", {
                strokeDashoffset: 1200,
                opacity: 0,
                duration: 1,
                ease: "power4.in"
            }, chaosLabel);

            tl.to(".fixed-title-container", {
                scale: 2,
                opacity: 0,
                duration: 1.5,
                ease: "power2.in"
            }, chaosLabel);

        }, containerRef);

        return () => ctx.revert();
    }, [dimensions]);

    useEffect(() => {
        const updatePaths = () => {
            if (!containerRef.current || dimensions.width === 0) return;
            const containerRect = containerRef.current.getBoundingClientRect();

            const newPaths = ALL_SKILLS.map((skill, i) => {
                const iconEl = leftIconsRef.current[i];
                const barEl = rightBarsRef.current[i];
                if (!iconEl || !barEl) return "";

                const originalTransform = iconEl.style.transform;
                iconEl.style.transform = 'none';
                const iconRect = iconEl.getBoundingClientRect();
                iconEl.style.transform = originalTransform;

                const barRect = barEl.getBoundingClientRect();

                const startX = iconRect.left - containerRect.left + (iconRect.width / 2);
                const startY = iconRect.top - containerRect.top + (iconRect.height / 2);
                const endX = barRect.left - containerRect.left;
                const endY = barRect.top - containerRect.top + (barRect.height / 2);

                const midX = dimensions.width * 0.45;
                return `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
            });
            setLinePaths(newPaths);
        };
        const timer = setTimeout(updatePaths, 300);
        return () => clearTimeout(timer);
    }, [dimensions, ALL_SKILLS.length]);

    return (
        <section ref={containerRef} className="relative w-full h-screen p-12 flex flex-col items-center overflow-hidden pointer-events-none bg-white">
            {/* SVG Layer */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-30">
                {ALL_SKILLS.map((skill, i) => (
                    <path
                        key={`line-${skill.id}`}
                        className={`skill-line line-idx-${i}`}
                        d={linePaths[i] || ""}
                        fill="none"
                        stroke={skill.color}
                        strokeWidth="2"
                        strokeDasharray="1200"
                        strokeDashoffset="1200"
                        strokeLinecap="round"
                    />
                ))}
            </svg>

            {/* Title Container */}
            <div className="fixed-title-container absolute top-[38%] w-full text-center z-50">
                <h2 className="text-5xl font-black text-zinc-900 tracking-tighter">
                    Stack & <span className="text-blue-600">Expertise</span>
                </h2>
                <p className="text-zinc-500 font-bold mt-2">Tecnologias y heramientas.</p>
            </div>

            <div className="w-full h-full flex items-start justify-between px-12 relative z-10 pt-2">
                {/* Left Side: 4 Columns */}
                <div className="relative h-full flex items-start mt-2" style={{ width: '40%' }}>
                    <div className="w-full flex gap-4 pl-10">
                        {[
                            STACK.slice(0, 3), TOOLS.slice(0, 3),
                            STACK.slice(3, 6), TOOLS.slice(3, 6)
                        ].map((col, colIdx) => (
                            <div key={`col-${colIdx}`} className="flex flex-col gap-4" style={{ marginTop: `${colIdx * 4}rem` }}>
                                <p className="column-label text-[9px] font-black uppercase tracking-widest text-zinc-400 mb-1 text-center">
                                    {colIdx % 2 === 0 ? 'Stack' : 'Tools'}
                                </p>
                                {col.map((item) => {
                                    const globalIdx = ALL_SKILLS.findIndex(s => s.id === item.id);
                                    return (
                                        <div key={item.id} ref={el => { leftIconsRef.current[globalIdx] = el }} className="tech-icon-container w-12 h-12 bg-white rounded-xl border border-zinc-200 flex items-center justify-center p-2.5 shadow-sm z-30">
                                            <img src={`https://skillicons.dev/icons?i=${item.logo}`} alt={item.name} className="w-full h-full object-contain" />
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex-grow" />

                {/* Right Side: Card */}
                <div className="relative h-full flex items-center justify-end" style={{ width: '42%' }}>
                    <div className="focus-card w-full max-w-sm bg-white/20 backdrop-blur-[40px] rounded-[2.5rem] border border-white/80 shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_4px_10px_rgba(0,0,0,0.05),0_30px_70px_-10px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.5),inset_0_0_20px_rgba(255,255,255,0.3)] p-8 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                        <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-white/60 to-transparent" />
                        <div className="absolute top-0 left-1/4 w-1/2 h-px bg-white/40 blur-sm" />
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 blur-[60px] rounded-full -translate-y-12 translate-x-12" />

                        <p className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-6 relative z-10">Expertise Focus</p>
                        <h3 className="text-2xl font-black text-zinc-900 mb-8 leading-tight tracking-tight relative z-10">
                            Automatización <br /> <span className="text-blue-600/60 font-black">Impulsada por IA</span>
                        </h3>

                        <div className="relative min-h-[220px] z-10">
                            {ALL_SKILLS.map((skill, i) => (
                                <div key={skill.id} ref={el => { rightBarsRef.current[i] = el }} className={`skill-bar-row bar-idx-${i} absolute w-full top-0 opacity-0 pointer-events-none`} style={{ transform: `translateY(${(i % 3) * 80}px)` }}>
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-[10px] font-black text-zinc-700 uppercase tracking-wider">{skill.name}</span>
                                        <span className="text-[10px] font-black text-blue-600">{skill.level}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-black/5 rounded-full overflow-hidden border border-white/40 shadow-inner">
                                        <div className="h-full rounded-full shadow-[0_0_15px_rgba(37,99,235,0.2)]" style={{ width: `${skill.level}%`, backgroundColor: skill.color }} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-center gap-2 border-t border-black/5 pt-6 mt-8 relative z-10">
                            <img src="https://img.shields.io/badge/Gemini-8E75FF?style=for-the-badge&logo=googlegemini&logoColor=white" className="h-5 rounded shadow-sm border border-white/20" alt="Gemini" />
                            <img src="https://img.shields.io/badge/Claude-d97a5c?style=for-the-badge&logo=anthropic&logoColor=white" className="h-5 rounded shadow-sm border border-white/20" alt="Claude" />
                            <img src="https://img.shields.io/badge/ChatGPT-10a37f?style=for-the-badge&logo=openai&logoColor=white" className="h-5 rounded shadow-sm border border-white/20" alt="ChatGPT" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
