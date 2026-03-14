'use client';

import { ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SectionControllerProps {
    children: ReactNode;
    type: 'fade' | 'slide' | 'reveal';
    startScroll?: string | number;
    endScroll?: string | number;
}

/**
 * SectionController: Un componente maestro diseñado para controlar la visibilidad 
 * y animaciones de entrada/salida de secciones rebeldes.
 */
export default function SectionController({ children, type, startScroll = "top top", endScroll = 400 }: SectionControllerProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [shouldMount, setShouldMount] = useState(true);

    // Determinar si debe usar montaje condicional
    // Solo para type="reveal" con startScroll definido explícitamente
    const useConditionalMount = type === 'reveal' && startScroll !== "top top";

    useEffect(() => {
        if (!useConditionalMount) return;

        gsap.registerPlugin(ScrollTrigger);

        // Convertir startScroll a número (ej: "345vh" -> 345)
        const startValue = typeof startScroll === 'string'
            ? parseFloat(startScroll.replace('vh', ''))
            : startScroll;

        // Montar cuando el scroll alcance el 80% del startScroll
        const mountThreshold = startValue * 0.8;

        const checkScroll = () => {
            const scrollY = window.scrollY;
            const viewportHeight = window.innerHeight;
            const scrollVh = (scrollY / viewportHeight) * 100;

            setShouldMount(scrollVh >= mountThreshold);
        };

        checkScroll();
        window.addEventListener('scroll', checkScroll);

        return () => window.removeEventListener('scroll', checkScroll);
    }, [startScroll, useConditionalMount]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            if (type === 'fade') {
                gsap.to(sectionRef.current, {
                    autoAlpha: 0,
                    pointerEvents: 'none',
                    ease: "none",
                    scrollTrigger: {
                        trigger: document.documentElement,
                        start: "top top",
                        end: endScroll.toString(),
                        scrub: true,
                    }
                });
            } else if (type === 'reveal') {
                gsap.fromTo(sectionRef.current,
                    { autoAlpha: 0 },
                    {
                        autoAlpha: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: document.documentElement,
                            start: startScroll.toString(),
                            end: endScroll.toString(),
                            scrub: true,
                        }
                    }
                );
            }
        }, sectionRef);

        // Pequeño retardo para asegurar que el DOM esté listo antes del refresh
        const timer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);

        return () => {
            ctx.revert();
            clearTimeout(timer);
        };
    }, [type, endScroll, shouldMount]);

    // Si usa montaje condicional y no debe montar, no renderizar nada
    if (useConditionalMount && !shouldMount) {
        return null;
    }

    return (
        <div
            ref={sectionRef}
            className="relative w-full"
        >
            {children}
        </div>
    );
}
