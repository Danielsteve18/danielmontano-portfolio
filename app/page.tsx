'use client';

import LaptopScroll from "./components/LaptopScroll";
import IntroSection from "./components/sections/IntroSection";
import IntroSectionMobile from "./components/sections/IntroSectionMobile";
import SectionController from "./components/SectionController";

export default function Home() {
  return (
    <div className="relative min-h-[500vh] font-sans bg-white overflow-x-hidden">

      {/* Background Animation (Laptop) */}
      <LaptopScroll />

      <main className="relative w-full">
        {/* Secciones del portafolio controladas */}
        <SectionController type="fade" endScroll="125vh">
          <IntroSection />
          <IntroSectionMobile />
        </SectionController>

        {/* Espacio para el recorrido de la animación */}
        <div className="pointer-events-none h-[500vh]" />
      </main>
    </div>
  );
}
