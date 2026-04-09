'use client';

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function JsHistorySection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=1500", // Pinned duration
                    scrub: 1,
                    pin: true,
                }
            });

            // Set initial state
            gsap.set(".js-hero-icon", { y: "-50vh", scale: 2, x: "50vw", xPercent: -50, rotation: -180, opacity: 0 });
            gsap.set(".js-summary-box", { x: "20vw", opacity: 0 });

            // 1. El icono baja "revelándose"
            tl.to(".js-hero-icon", 
                { y: "15vh", scale: 1, x: "10vw", xPercent: 0, rotation: 0, opacity: 1, duration: 1.5, ease: "power3.out" }
            );

            // 2. El cuadro de resumen entra por la derecha abajo
            tl.to(".js-summary-box",
                { x: 0, opacity: 1, duration: 1.5, ease: "power2.out" },
                "-=1" // Solapa con la animación anterior
            );
            
            // 3. Pequeño lapso visual donde todo se mantiene fijo en pantalla
            tl.to({}, { duration: 1.5 });

            // 4. Desmontaje caótico para dar paso a la siguiente sección
            const chaosLabel = "chaos-start";
            tl.add(chaosLabel);
            
            tl.to(".js-hero-icon", { 
                y: "-50vh", x: "-20vw", rotation: -45, opacity: 0, scale: 0.5, duration: 1, ease: "power2.in" 
            }, chaosLabel);
            
            tl.to(".js-summary-box", { 
                y: "50vh", x: "20vw", rotation: 10, opacity: 0, scale: 0.8, duration: 1, ease: "power2.in" 
            }, chaosLabel);

            tl.to(containerRef.current, { opacity: 0, duration: 0.5 }, chaosLabel + "+=0.5");

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full h-screen p-12 overflow-hidden pointer-events-none z-10">
            {/* JS Icon decorativo de fondo */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(247,223,30,0.05),transparent_50%)] pointer-events-none" />

            {/* JS Icon Principal */}
            <div className="js-hero-icon absolute top-0 left-0 w-28 h-28 bg-[#f7df1e] rounded-[2rem] border-4 border-white flex items-center justify-center shadow-[0_20px_40px_rgba(247,223,30,0.3)] z-20">
                <img src="https://skillicons.dev/icons?i=js" alt="JavaScript" className="w-16 h-16 drop-shadow-md" />
            </div>

            {/* Content Box */}
            <div className="js-summary-box absolute bottom-20 right-16 w-[45vw] max-w-xl bg-zinc-950/90 text-zinc-100 p-10 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.1)] border border-white/10 backdrop-blur-2xl">
                <div className="absolute top-0 right-10 w-32 h-32 bg-[#f7df1e]/20 blur-[50px] rounded-full pointer-events-none" />
                
                <span className="text-[#f7df1e] font-black text-[10px] uppercase tracking-[0.4em] mb-4 block relative z-10">
                    El Lenguaje de la Web
                </span>
                
                <h3 className="text-4xl font-black mb-6 tracking-tighter relative z-10">
                    JavaScript
                </h3>
                
                <p className="text-sm text-zinc-400 font-bold leading-relaxed mb-8 relative z-10">
                    Creado en 1995 por Brendan Eich en apenas 10 días, JavaScript nació para dar simple interactividad a las páginas web. Hoy en día, es el motor universal que impulsa internet, habiendo evolucionado desde pequeños scripts hasta potentes servidores, complejas aplicaciones móviles y sistemas complejos de Inteligencia Artificial.
                </p>
                
                <div className="flex gap-2.5 relative z-10">
                    <span className="bg-white/5 border border-white/10 shadow-inner px-4 py-1.5 rounded-xl text-[10px] font-black tracking-wider text-zinc-300 uppercase">Frontend</span>
                    <span className="bg-white/5 border border-white/10 shadow-inner px-4 py-1.5 rounded-xl text-[10px] font-black tracking-wider text-zinc-300 uppercase">Backend</span>
                    <span className="bg-[#f7df1e]/10 border border-[#f7df1e]/20 text-[#f7df1e] px-4 py-1.5 rounded-xl text-[10px] font-black tracking-wider uppercase">Fullstack AI</span>
                </div>
            </div>
        </section>
    );
}
