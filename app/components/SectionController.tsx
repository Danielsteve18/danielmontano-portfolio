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
    }, [type, endScroll]);

    return (
        <div
            ref={sectionRef}
            className="relative w-full"
        >
            {children}
        </div>
    );
}
