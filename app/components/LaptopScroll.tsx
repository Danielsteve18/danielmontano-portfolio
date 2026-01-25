'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function LaptopScroll() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    useEffect(() => {
        // Registrar plugin dentro del useEffect para asegurar ejecución en cliente
        gsap.registerPlugin(ScrollTrigger);

        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context) return;

        const frameCount = 49;
        const images: HTMLImageElement[] = [];
        const sequence = { frame: 0 };

        const getFrameUrl = (index: number) => {
            const num = 49 - index;
            const fileName = num.toString().padStart(2, '0');
            return `/FondoPc/frame_${fileName}.png`;
        };

        function render() {
            if (!context || !canvas || images.length === 0) return;

            const frameIndex = Math.floor(sequence.frame);
            const img = images[frameIndex];

            if (img && img.complete) {
                context.clearRect(0, 0, canvas.width, canvas.height);

                // Configurar máxima calidad de suavizado
                context.imageSmoothingEnabled = true;
                context.imageSmoothingQuality = 'high';

                // Mantener el tamaño solicitado con el factor 0.6 (40% más pequeño)
                const baseScale = Math.min(canvas.width / (img.width * window.devicePixelRatio), canvas.height / (img.height * window.devicePixelRatio));
                const scale = baseScale * 0.6 * window.devicePixelRatio;

                const w = img.width * scale;
                const h = img.height * scale;
                const x = (canvas.width - w) / 2;
                const y = (canvas.height - h) / 2;

                context.drawImage(img, x, y, w, h);
            }
        }

        const setCanvasSize = () => {
            if (canvas) {
                // Soporte para pantallas de alta resolución (Retina/HiDPI)
                const dpr = window.devicePixelRatio || 1;
                canvas.width = window.innerWidth * dpr;
                canvas.height = window.innerHeight * dpr;

                // Mantener el tamaño visual en CSS
                canvas.style.width = `${window.innerWidth}px`;
                canvas.style.height = `${window.innerHeight}px`;

                render();
            }
        };

        // Carga de imágenes
        let loadedCount = 0;
        const preloadImages = () => {
            for (let i = 0; i < frameCount; i++) {
                const img = new Image();
                img.src = getFrameUrl(i);
                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === 1) render();
                    if (loadedCount === frameCount) {
                        setImagesLoaded(true);
                        ScrollTrigger.refresh();
                    }
                };
                img.onerror = () => {
                    console.error(`Failed to load image: ${getFrameUrl(i)}`);
                };
                images.push(img);
            }
        };

        preloadImages();
        window.addEventListener('resize', setCanvasSize);
        setCanvasSize();

        // Animación de GSAP
        const anim = gsap.to(sequence, {
            frame: frameCount - 1,
            snap: 'frame',
            ease: 'none',
            scrollTrigger: {
                trigger: document.documentElement,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1.5, // Un poco más lento para mejor sincronización
                onUpdate: () => render(),
            },
        });

        // Asegurar que ScrollTrigger reconozca la altura después de cargar
        if (imagesLoaded) {
            ScrollTrigger.refresh();
        }

        return () => {
            window.removeEventListener('resize', setCanvasSize);
            anim.kill();
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, [imagesLoaded]);

    return (
        <div
            ref={containerRef}
            className="relative w-full overflow-visible"
            style={{ height: '500vh' }}
        >
            <div
                className="fixed inset-0 w-full h-full pointer-events-none"
                style={{ zIndex: 10 }} // Por encima de capas base, bajo capas de interacción
            >
                <canvas
                    ref={canvasRef}
                    className="w-full h-full block"
                    style={{
                        filter: 'contrast(1.05) brightness(1.02)',
                        imageRendering: 'auto'
                    }}
                />
            </div>
        </div>
    );
}
