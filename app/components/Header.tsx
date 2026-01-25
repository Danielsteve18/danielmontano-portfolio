'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-[100] px-12 py-6 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto">
                <Image
                    src="/Daniel.png"
                    alt="Daniel Logo"
                    width={40}
                    height={40}
                    className="rounded-full shadow-lg"
                />
            </div>

            <div className="flex items-center gap-12 ml-auto pointer-events-auto">
                <nav className="flex items-center gap-12">
                    <Link href="#about" className="text-sm font-bold uppercase tracking-widest text-blue-600 hover:opacity-70 transition-opacity">
                        About me
                    </Link>
                    <Link href="#skills" className="text-sm font-bold uppercase tracking-widest text-white hover:opacity-70 transition-opacity ml-4 mix-blend-difference">
                        Skills
                    </Link>
                    <Link href="#portfolio" className="text-sm font-bold uppercase tracking-widest text-white hover:opacity-70 transition-opacity mix-blend-difference">
                        Portfolio
                    </Link>
                </nav>

                <Link
                    href="#contact"
                    className="px-8 py-3 bg-white text-black rounded-full font-bold text-sm uppercase tracking-widest hover:bg-zinc-200 transition-colors shadow-lg"
                >
                    Contact me
                </Link>
            </div>
        </header>
    );
}
