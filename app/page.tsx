'use client';

import LaptopScroll from "./components/LaptopScroll";
import IntroSection from "./components/sections/IntroSection";
import IntroSectionMobile from "./components/sections/IntroSectionMobile";
import SectionController from "./components/SectionController";
import StackSection from "./components/sections/StackSection";
import TechRainSection from "./components/sections/TechRainSection";

export default function Home() {
  return (
    <div className="relative min-h-screen font-sans bg-white overflow-x-hidden">

      {/* Background Animation (Laptop) */}
      <LaptopScroll />

      <main className="relative w-full">
        {/* Secciones del portafolio, ahora fluyen naturalmente con GSAP Pinning */}
        
        {/* Intro Section - Mantiene el fade global */}
        <SectionController type="fade" endScroll="100vh">
          <IntroSection />
          <IntroSectionMobile />
        </SectionController>

        {/* Stack Section */}
        <StackSection />

        {/* Espacio para permitir que la laptop se abra y respire la transición */}
        <div className="h-[150vh] pointer-events-none" />

        {/* Tech Rain Section */}
        <TechRainSection />
      </main>
    </div>
  );
}
