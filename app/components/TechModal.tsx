'use client';

import { useEffect } from 'react';

interface TechModalProps {
    isOpen: boolean;
    onClose: () => void;
    tech: {
        name: string;
        logo: string;
        color: string;
        level?: number;
        description?: string;
    } | null;
}

export default function TechModal({ isOpen, onClose, tech }: TechModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen || !tech) return null;

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 animate-fadeIn"
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Modal */}
            <div
                className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-scaleIn"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Icon */}
                <div
                    className="w-24 h-24 mx-auto mb-6 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: tech.color + '20' }}
                >
                    <img
                        src={tech.logo.startsWith('http') ? tech.logo : `https://skillicons.dev/icons?i=${tech.logo}`}
                        alt={tech.name}
                        className="w-16 h-16 object-contain"
                    />
                </div>

                {/* Title */}
                <h3 className="text-3xl font-black text-center mb-2 text-zinc-900">
                    {tech.name}
                </h3>

                {/* Level */}
                {tech.level && (
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-bold text-zinc-600">Nivel de experiencia</span>
                            <span className="text-sm font-black" style={{ color: tech.color }}>
                                {tech.level}%
                            </span>
                        </div>
                        <div className="h-3 w-full bg-zinc-100 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full transition-all duration-1000 ease-out"
                                style={{
                                    width: `${tech.level}%`,
                                    backgroundColor: tech.color
                                }}
                            />
                        </div>
                    </div>
                )}

                {/* Description */}
                <p className="text-zinc-600 text-center leading-relaxed">
                    {tech.description || 'Información detallada próximamente...'}
                </p>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-zinc-100">
                    <button
                        onClick={onClose}
                        className="w-full py-3 px-6 rounded-xl font-bold text-white transition-all hover:scale-105"
                        style={{ backgroundColor: tech.color }}
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}
