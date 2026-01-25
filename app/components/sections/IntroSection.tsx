'use client';

import { useEffect, useRef } from "react";
import Image from "next/image";
import Header from "../Header";

export default function IntroSection() {
    return (
        <section
            className="fixed inset-0 p-12 flex pointer-events-auto items-center justify-between overflow-hidden"
        >
            <Header />

            {/* Lado Gris (Izquierdo) - EN FRENTE (z-20) */}
            <div className="relative h-full flex items-center z-20" style={{ width: '42%' }}>
                <div
                    className="w-full h-full bg-[#ebebeb] shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[3rem] border border-white flex flex-col justify-center"
                    style={{ transform: 'skewX(-8deg)' }}
                >
                    <div className="w-full max-w-sm mx-auto px-10" style={{ transform: 'skewX(8deg)' }}>
                        <div className="mb-6 flex items-center gap-3">
                            <span className="text-4xl animate-bounce drop-shadow-sm">👋</span>
                            <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full font-black text-lg rotate-[-3deg] shadow-lg">Hola!</span>
                        </div>

                        <h1 className="text-4xl lg:text-5xl font-black mb-6 leading-tight text-zinc-900 tracking-tighter">
                            Tecnólogo en <br />
                            <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">Desarrollo de Software</span>
                        </h1>

                        <p className="text-lg text-zinc-600 leading-relaxed mb-8 font-semibold">
                            Especialista en aplicaciones, automatización e Inteligencia Artificial.
                        </p>

                        <div className="flex flex-wrap gap-2 mb-10">
                            {['ChatGPT', 'Copilot', 'Cursor', 'Claude'].map((ia) => (
                                <span key={ia} className="px-4 py-2 bg-white text-zinc-900 rounded-xl text-xs font-black border border-zinc-200 shadow-sm">
                                    {ia}
                                </span>
                            ))}
                        </div>

                        <div className="relative p-5 bg-white/40 backdrop-blur-md border border-white rounded-3xl shadow-sm">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-600 rounded-l-3xl"></div>
                            <p className="text-zinc-600 italic text-sm leading-relaxed pl-3 font-semibold">
                                "Soluciones técnicas precisas y de alto impacto."
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-grow pointer-events-none" />

            {/* Lado Negro (Derecho) - DETRÁS (z-0) */}
            <div className="relative h-full flex items-center z-0" style={{ width: '42%' }}>
                <div
                    className="w-full h-full bg-zinc-950 shadow-[0_20px_60px_rgba(0,0,0,0.4)] rounded-[3rem] border border-white/5 flex flex-col justify-center translate-x-4"
                    style={{ transform: 'skewX(-8deg)' }}
                >
                    {/* Contenido (Anti-skew) */}
                    <div className="w-full max-w-sm mx-auto px-12 flex flex-col items-center text-center" style={{ transform: 'skewX(8deg)' }}>
                        <div className="mb-8 relative group">
                            <div className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full group-hover:bg-blue-600/40 transition-all duration-1000" />
                            <div className="relative p-1 bg-gradient-to-br from-blue-500/30 to-white/5 rounded-full">
                                <Image
                                    src="/Daniel.png"
                                    alt="Daniel"
                                    width={140}
                                    height={140}
                                    style={{ height: 'auto', width: 'auto' }}
                                    priority
                                    className="rounded-full relative z-10 border-2 border-white/10 object-cover backdrop-blur-xl brightness-110"
                                />
                            </div>
                        </div>

                        <div className="space-y-6 w-full overflow-y-auto max-h-[48vh] py-2 no-scrollbar px-2">
                            <div className="space-y-3">
                                <p className="text-zinc-500 uppercase text-[9px] font-black tracking-[0.3em] opacity-80">Stack</p>
                                <div className="flex justify-center gap-4 p-4 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-md">
                                    <img src="https://skillicons.dev/icons?i=js,react,nextjs,nodejs,html,css" className="h-7 hover:scale-110 transition-transform filter drop-shadow-lg" alt="Stack" />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <p className="text-zinc-500 uppercase text-[9px] font-black tracking-[0.3em] opacity-80">Tools</p>
                                <div className="flex justify-center gap-4 p-4 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-md">
                                    <img src="https://skillicons.dev/icons?i=mysql,mongodb,git,github,docker,vscode" className="h-7 hover:scale-110 transition-transform filter drop-shadow-lg" alt="Tools" />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <p className="text-zinc-500 uppercase text-[9px] font-black tracking-[0.3em] opacity-80">AI Expertise</p>
                                <div className="flex flex-wrap justify-center gap-3">
                                    <img src="https://img.shields.io/badge/Gemini-8E75FF?style=for-the-badge&logo=googlegemini&logoColor=white" className="h-5 rounded shadow-lg border border-white/10" alt="Gemini" />
                                    <img src="https://img.shields.io/badge/Copilot-23292f?style=for-the-badge&logo=githubcopilot&logoColor=white" className="h-5 rounded shadow-lg border border-white/10" alt="Copilot" />
                                    <img src="https://img.shields.io/badge/Claude-d97a5c?style=for-the-badge&logo=anthropic&logoColor=white" className="h-5 rounded shadow-lg border border-white/10" alt="Claude" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
