import Image from "next/image";
import LaptopScroll from "./components/LaptopScroll";

export default function Home() {
  return (
    <div className="relative min-h-[500vh] font-sans overflow-x-hidden">
      {/* Background Animation - z-index 0 */}
      <LaptopScroll />

      {/* Hero Content - z-index 10 para estar al frente */}
      <main className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-16 text-center">
        <div className="flex flex-col items-center gap-6">
          <Image
            className="dark:invert mb-8"
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
          />
          <h1 className="text-5xl font-bold tracking-tight text-black dark:text-white sm:text-7xl">
            Daniel Steve
          </h1>
          <p className="max-w-2xl text-xl leading-8 text-zinc-600 dark:text-zinc-400">
            Desarrollador Full Stack & Diseñador UI/UX. Desliza para ver la magia.
          </p>
        </div>
      </main>

      {/* Additional Sections to demonstrate scroll */}
      <section className="relative z-10 min-h-screen flex items-center justify-center p-20 bg-white/10 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-4xl w-full">
          <h2 className="text-4xl font-bold mb-10 dark:text-white">Mis Proyectos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-video bg-zinc-200 dark:bg-zinc-800 rounded-2xl p-8 hover:scale-[1.02] transition-transform cursor-pointer border border-black/5 dark:border-white/5">
                <div className="h-full flex flex-col justify-end">
                  <h3 className="text-2xl font-semibold dark:text-white">Proyecto {i}</h3>
                  <p className="text-zinc-500">Descripción breve del proyecto realizado.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 min-h-screen flex items-center justify-center p-20 bg-black text-white">
        <div className="text-center">
          <h2 className="text-6xl font-black mb-8">¿Hablamos?</h2>
          <p className="text-xl text-zinc-400 mb-12">Estoy disponible para nuevos proyectos y colaboraciones.</p>
          <a href="mailto:contact@example.com" className="px-12 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-zinc-200 transition-colors">
            Contactar
          </a>
        </div>
      </section>
    </div>
  );
}
