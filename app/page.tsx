'use client';

import LaptopScroll from "./components/LaptopScroll";
import IntroSection from "./components/sections/IntroSection";
import IntroSectionMobile from "./components/sections/IntroSectionMobile";
import SectionController from "./components/SectionController";
import StackSection from "./components/sections/StackSection";
import TechRainSection from "./components/sections/TechRainSection";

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

        {/* Stack Section - Aparece con efecto 'reveal' después de la primera */}
        <SectionController type="reveal" startScroll="125vh" endScroll="145vh">
          <StackSection />
        </SectionController>

        {/* Tech Rain Section - Lluvia de tecnologías interactiva */}
        {/* Debe iniciar después de StackSection (que va hasta ~345vh internamente) */}
        <SectionController type="reveal" startScroll="345vh" endScroll="500vh">
          <TechRainSection />
        </SectionController>

        {/* Espacio para el recorrido de la animación */}
        <div className="pointer-events-none h-[500vh]" />
      </main>
    </div>
  );
}
