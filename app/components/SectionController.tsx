'use client';

import { ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SectionControllerProps {
    children: ReactNode;
    type: 'fade' | 'slide' | 'reveal';
    endScroll?: string | number;
}

/**
 * SectionController: Un componente maestro diseñado para controlar la visibilidad 
 * y animaciones de entrada/salida de secciones rebeldes.
 */
export default function SectionController({ children, type, endScroll = 400 }: SectionControllerProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            if (type === 'fade') {
                gsap.to(sectionRef.current, {
                    opacity: 0,
                    pointerEvents: 'none',
                    ease: "none",
                    scrollTrigger: {
                        trigger: document.body,
                        start: "top top",
                        end: endScroll.toString(),
                        scrub: true,
                        onUpdate: (self) => {
                            // Si el progreso supera el 99%, forzamos el desmontaje visual
                            if (self.progress > 0.99 && isVisible) {
                                setIsVisible(false);
                            } else if (self.progress <= 0.99 && !isVisible) {
                                setIsVisible(true);
                            }
                        }
                    }
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, [type, endScroll, isVisible]);

    return (
        <div
            ref={sectionRef}
            className="relative w-full"
            style={{
                display: isVisible ? 'block' : 'none',
                transition: 'opacity 0.3s ease'
            }}
        >
            {children}
        </div>
    );
}
