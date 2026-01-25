'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function LaptopScroll() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context) return;

        // Configuration
        const frameCount = 58;
        const images: HTMLImageElement[] = [];
        const sequence = { frame: 0 };

        const getFrameUrl = (index: number) => {
            // Inversión: Empezar en 59 (cerrado) y bajar hasta 02 (abierto)
            const num = 59 - index;
            const fileName = num.toString().padStart(2, '0');
            return `/fondopc/${fileName}.png`;
        };

        // Preload all images and render
        let loadedCount = 0;
        const preloadImages = () => {
            for (let i = 0; i < frameCount; i++) {
                const img = new Image();
                img.src = getFrameUrl(i);
                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === 1 || i === 0) {
                        render();
                    }
                };
                img.onerror = () => {
                    console.error(`Error loading image: ${img.src}`);
                };
                images.push(img);
            }
        };

        function render() {
            if (!context || !canvas || images.length === 0) return;

            const frame = Math.floor(sequence.frame);
            const img = images[frame];

            if (!img || !img.complete) return;

            context.clearRect(0, 0, canvas.width, canvas.height);

            // Aumentar el tamaño un 160% total (factor 2.6) sobre el ajuste "contain"
            const scale = Math.min(canvas.width / img.width, canvas.height / img.height) * 2.6;
            const w = img.width * scale;
            const h = img.height * scale;
            const x = (canvas.width - w) / 2;
            const y = (canvas.height - h) / 2;

            context.drawImage(img, x, y, w, h);
        }

        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            render();
        };

        preloadImages();
        window.addEventListener('resize', setCanvasSize);
        setCanvasSize();

        // GSAP ScrollTrigger Sequence
        const anim = gsap.to(sequence, {
            frame: frameCount - 1,
            snap: 'frame',
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.5,
            },
            onUpdate: render,
        });

        return () => {
            window.removeEventListener('resize', setCanvasSize);
            anim.kill();
            if (ScrollTrigger.getById('laptop-trigger')) {
                ScrollTrigger.getById('laptop-trigger')?.kill();
            }
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="relative w-full"
            style={{ height: '400vh' }}
        >
            <div className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                <canvas
                    ref={canvasRef}
                    className="w-full h-full block"
                />
            </div>
        </div>
    );
}
