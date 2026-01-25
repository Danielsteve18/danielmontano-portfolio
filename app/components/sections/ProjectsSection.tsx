'use client';

export default function ProjectsSection() {
    return (
        <section id="portfolio" className="relative z-30 min-h-screen bg-white flex flex-col items-center justify-center px-8 border-t border-zinc-100">
            <div className="max-w-6xl w-full py-24">
                <h2 className="text-7xl font-black mb-4 tracking-tighter text-black">MIS PROYECTOS</h2>
                <p className="text-zinc-500 max-w-xl text-lg mb-12">
                    Explora mi trabajo detallado. He construido aplicaciones escalables, automatizaciones inteligentes y experiencias visuales únicas.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="group aspect-video bg-zinc-50 rounded-3xl p-8 border border-zinc-100 hover:border-blue-200 transition-all hover:shadow-2xl hover:shadow-blue-500/10 cursor-pointer overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="bg-blue-600 text-white p-2 rounded-full text-xs font-bold">Ver más</span>
                            </div>
                            <div className="h-full flex flex-col justify-end">
                                <p className="text-blue-600 text-sm font-bold mb-2 uppercase tracking-widest">Case Study 0{i}</p>
                                <h3 className="text-2xl font-black text-black">Nombre del Proyecto</h3>
                                <p className="text-zinc-500 mt-2 line-clamp-2 italic">Breve descripción del impacto y tecnologías de este desarrollo.</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
