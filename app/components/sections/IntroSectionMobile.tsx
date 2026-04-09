'use client';

import Image from "next/image";

export default function IntroSectionMobile() {
    return (
        <section className="relative w-full min-h-screen flex flex-col p-4 z-20 pointer-events-auto md:hidden overflow-y-auto pt-20 pb-8 no-scrollbar">
            {/* Tarjeta Superior (Gris) - Refinada */}
            <div className="w-full min-h-[38vh] bg-[#ebebeb] rounded-[2rem] shadow-xl border border-white p-6 flex flex-col justify-center relative z-20">
                <div className="mb-4 flex items-center gap-2">
                    <span className="text-2xl animate-bounce">👋</span>
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full font-black text-[10px] uppercase tracking-tighter rotate-[-2deg] shadow-lg">
                        Hola!
                    </span>
                </div>

                <h1 className="text-2xl font-black mb-3 leading-[1.1] text-zinc-900 tracking-tighter">
                    Tecnólogo en <br />
                    <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent text-3xl">Software</span>
                </h1>

                <p className="text-xs text-zinc-600 font-bold mb-5 leading-relaxed max-w-[240px]">
                    Especialista en aplicaciones modernas e Inteligencia Artificial aplicada.
                </p>

                <div className="flex flex-wrap gap-1.5">
                    {['ChatGPT', 'Claude', 'Copilot'].map((ia) => (
                        <span key={ia} className="px-2.5 py-1 bg-white text-zinc-900 rounded-lg text-[9px] font-black border border-zinc-200 shadow-sm uppercase tracking-wider">
                            {ia}
                        </span>
                    ))}
                </div>
            </div>

            {/* Gap para la Laptop */}
            <div className="h-[20vh] w-full pointer-events-none shrink-0" />

            {/* Tarjeta Inferior (Negra) - Refinada */}
            <div className="w-full min-h-[42vh] bg-zinc-950 rounded-[2rem] shadow-2xl border border-white/10 p-6 flex flex-col items-center text-center relative z-0 mt-[-2rem]">
                <div className="mb-6 relative">
                    <div className="absolute inset-0 bg-blue-500/10 blur-[30px] rounded-full" />
                    <Image
                        src="/Daniel.png"
                        alt="Daniel"
                        width={90}
                        height={90}
                        style={{ height: 'auto', width: 'auto' }}
                        className="rounded-full relative z-10 border-2 border-white/5 object-cover brightness-110 shadow-2xl"
                        priority
                    />
                </div>

                <div className="space-y-6 w-full">
                    <div>
                        <p className="text-zinc-500 uppercase text-[8px] font-black tracking-[0.4em] mb-4 opacity-70">Tech Core</p>
                        <div className="flex justify-center flex-wrap gap-2.5 p-3.5 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-md">
                            <img src="https://skillicons.dev/icons?i=js,react,nextjs,nodejs,html,css" className="h-6 filter drop-shadow-md grayscale hover:grayscale-0 transition-all" alt="Stack" />
                        </div>
                    </div>

                    <div>
                        <p className="text-zinc-500 uppercase text-[8px] font-black tracking-[0.4em] mb-3 opacity-70">AI Integration</p>
                        <div className="flex justify-center gap-2">
                            <img src="https://img.shields.io/badge/Gemini-8E75FF?style=for-the-badge&logo=googlegemini&logoColor=white" className="h-3.5 rounded" alt="Gemini" />
                            <img src="https://img.shields.io/badge/Claude-F5F5F0?style=for-the-badge&logo=anthropic&logoColor=black" className="h-3.5 rounded" alt="Claude" />
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex gap-4 text-[7px] text-zinc-600 font-black tracking-[0.5em] uppercase">
                    <span>Portfolio</span>
                    <span className="text-blue-500">2025</span>
                </div>
            </div>
        </section>
    );
}
