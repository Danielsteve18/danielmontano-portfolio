'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TechModal from '../TechModal';

interface TechItem {
    id: string;
    name: string;
    logo: string;
    color: string;
    level: number;
    description?: string;
}

interface Particle {
    id: number;
    tech: TechItem;
    x: number;
    y: number;
    speed: number;
    size: number;
    rotation: number;
}

const TECHNOLOGIES: TechItem[] = [
    { id: 'js', name: 'JavaScript', logo: 'js', color: '#f7df1e', level: 60 },
    { id: 'react', name: 'React', logo: 'react', color: '#61dafb', level: 70 },
    { id: 'nextjs', name: 'Next.js', logo: 'nextjs', color: '#000000', level: 40 },
    { id: 'nodejs', name: 'Node.js', logo: 'nodejs', color: '#339933', level: 45 },
    { id: 'html', name: 'HTML5', logo: 'html', color: '#e34f26', level: 90 },
    { id: 'css', name: 'CSS3', logo: 'css', color: '#1572b6', level: 60 },
    { id: 'mysql', name: 'MySQL', logo: 'mysql', color: '#4479a1', level: 40 },
    { id: 'mongodb', name: 'MongoDB', logo: 'mongodb', color: '#47a248', level: 50 },
    { id: 'git', name: 'Git', logo: 'git', color: '#f05032', level: 85 },
    { id: 'github', name: 'GitHub', logo: 'github', color: '#181717', level: 90 },
    { id: 'docker', name: 'Docker', logo: 'docker', color: '#2496ed', level: 60 },
    { id: 'vscode', name: 'VS Code', logo: 'vscode', color: '#007acc', level: 87 },
];

export default function TechRainSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const particlesContainerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);
    const [particles, setParticles] = useState<Particle[]>([]);
    const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [floatingParticles, setFloatingParticles] = useState<Array<{ left: string, top: string, delay: string, duration: string }>>([]);
    const particleIdCounter = useRef(0);
    const animationFrameRef = useRef<number | undefined>(undefined);

    // Initialize particles
    useEffect(() => {
        const initialParticles: Particle[] = [];
        for (let i = 0; i < 20; i++) {
            const tech = TECHNOLOGIES[Math.floor(Math.random() * TECHNOLOGIES.length)];
            initialParticles.push({
                id: particleIdCounter.current++,
                tech,
                x: Math.random() * 100,
                y: Math.random() * -150 - 10,
                speed: 0.3 + Math.random() * 1.2,
                size: 60 + Math.random() * 50,
                rotation: Math.random() * 360,
            });
        }
        setParticles(initialParticles);

        // Generate floating particles on client side only
        const floaters = Array.from({ length: 30 }, () => ({
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            delay: `${Math.random() * 5}s`,
            duration: `${3 + Math.random() * 4}s`
        }));
        setFloatingParticles(floaters);
    }, []);

    // GSAP Dismount Animation
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=2000",
                    scrub: 1,
                    pin: true,
                }
            });

            // Esperar a que la laptop se estabilice abierta
            tl.to({}, { duration: 1.0 });

            // Entrada suave
            tl.to(containerRef.current,
                { opacity: 1, pointerEvents: "auto", duration: 0.5 }
            );

            // Mantener visible durante la mayor parte del scroll
            tl.to({}, { duration: 2.5 });

            // DESMONTE CAÓTICO - último 20% del scroll
            const chaosLabel = "chaos-start";
            tl.add(chaosLabel);

            // Explotar partículas en todas direcciones
            const particles = gsap.utils.toArray('.tech-particle');
            if (particles.length > 0) {
                tl.to(".tech-particle", {
                    x: () => (Math.random() - 0.5) * 2000,
                    y: () => (Math.random() - 0.5) * 2000,
                    rotation: () => (Math.random() - 0.5) * 1440,
                    scale: () => Math.random() * 3,
                    opacity: 0,
                    duration: 1.5,
                    stagger: { amount: 0.3, from: "random" },
                    ease: "power2.in"
                }, chaosLabel);
            }

            // Título explota
            tl.to(titleRef.current, {
                scale: 3,
                rotation: 45,
                opacity: 0,
                duration: 1.2,
                ease: "back.in(2)"
            }, chaosLabel);

            // Background desaparece
            tl.to(".bg-decoration", {
                scale: 0,
                opacity: 0,
                duration: 1,
                ease: "power2.in"
            }, chaosLabel);

            // Fade out final del contenedor
            tl.to(containerRef.current, {
                opacity: 0,
                duration: 0.5
            }, chaosLabel + "+=0.8");

        }, containerRef);

        return () => ctx.revert();
    }, []);

    // Animation loop for falling particles
    useEffect(() => {
        const animate = () => {
            setParticles((prevParticles) => {
                return prevParticles.map((particle) => {
                    let newY = particle.y + particle.speed;
                    let newRotation = particle.rotation + 1;

                    // Reset particle when it goes off screen
                    if (newY > 110) {
                        const tech = TECHNOLOGIES[Math.floor(Math.random() * TECHNOLOGIES.length)];
                        return {
                            ...particle,
                            tech,
                            x: Math.random() * 100,
                            y: -10,
                            speed: 0.3 + Math.random() * 1.2,
                            size: 60 + Math.random() * 50,
                            rotation: Math.random() * 360,
                        };
                    }

                    return { ...particle, y: newY, rotation: newRotation };
                });
            });

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animationFrameRef.current = requestAnimationFrame(animate);

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, []);

    const handleParticleClick = (tech: TechItem) => {
        setSelectedTech(tech);
        setIsModalOpen(true);
    };

    return (
        <>
            <section
                ref={containerRef}
                className="relative w-full h-screen opacity-0 pointer-events-none bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden flex items-center justify-center"
            >
                {/* Title */}
                <div ref={titleRef} className="relative z-10 text-center px-8 pointer-events-none">
                    <h2 className="text-8xl font-black mb-4 tracking-tighter bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        TECH RAIN
                    </h2>
                    <p className="text-zinc-600 text-xl font-bold animate-pulse">
                        🎯 ¡Atrapa una tecnología!
                    </p>
                </div>

                {/* Falling particles (A TRAVÉS DE TODA LA PANTALLA) */}
                <div ref={particlesContainerRef} className="absolute inset-0 pointer-events-none">
                    {particles.map((particle) => (
                        <div
                            key={particle.id}
                            className="tech-particle absolute pointer-events-auto cursor-pointer hover:scale-125 active:scale-90"
                            style={{
                                left: `${particle.x}%`,
                                top: `${particle.y}%`,
                                width: `${particle.size}px`,
                                height: `${particle.size}px`,
                                transform: `rotate(${particle.rotation}deg)`,
                            }}
                            onClick={() => handleParticleClick(particle.tech)}
                        >
                            <div
                                className="w-full h-full rounded-full flex items-center justify-center shadow-2xl border-4 border-white backdrop-blur-sm hover:shadow-[0_0_30px_rgba(0,0,0,0.3)] transition-shadow duration-300"
                                style={{
                                    backgroundColor: particle.tech.color + '30',
                                    borderColor: particle.tech.color + '60',
                                    boxShadow: `0 0 20px ${particle.tech.color}40, 0 10px 30px rgba(0,0,0,0.2)`
                                }}
                            >
                                <img
                                    src={particle.tech.logo.startsWith('/') ? particle.tech.logo : `https://skillicons.dev/icons?i=${particle.tech.logo}`}
                                    alt={particle.tech.name}
                                    className="w-3/5 h-3/5 object-contain drop-shadow-lg"
                                    draggable={false}
                                    style={{ transform: `rotate(-${particle.rotation}deg)` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Background decoration */}
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className="bg-decoration absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" />
                    <div className="bg-decoration absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                    <div className="bg-decoration absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
                </div>

                {/* Floating particles effect */}
                <div className="absolute inset-0 pointer-events-none">
                    {floatingParticles.map((particle, i) => (
                        <div
                            key={`float-${i}`}
                            className="absolute w-2 h-2 bg-white rounded-full opacity-40 animate-bounce"
                            style={{
                                left: particle.left,
                                top: particle.top,
                                animationDelay: particle.delay,
                                animationDuration: particle.duration
                            }}
                        />
                    ))}
                </div>
            </section>

            {/* Modal */}
            <TechModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                tech={selectedTech}
            />
        </>
    );
}
