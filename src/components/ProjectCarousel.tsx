"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Arrow } from "./icons";

type Slide = { src: string; alt: string; position?: string };

const INTERVAL = 5000;

// Recuadro grande del mosaico de Proyectos: las fotos se funden una sobre otra.
// Avanza solo siempre; al usar flechas o puntos el conteo vuelve a empezar.
// Con "reducir movimiento" solo cambia con las flechas o los puntos.
export default function ProjectCarousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const n = slides.length;

  const go = useCallback((dir: 1 | -1) => setI((v) => (v + dir + n) % n), [n]);

  // Depende de `i`: cada cambio (automático o manual) reinicia la cuenta.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(t);
  }, [i, go]);

  const btn =
    "grid size-10 place-items-center rounded-full bg-white/90 text-brand-800 shadow-sm backdrop-blur transition-colors hover:bg-brand-600 hover:text-white";

  return (
    <div
      className="group absolute inset-0"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Fotos de proyectos"
    >
      {slides.map((s, k) => (
        <Image
          key={s.src}
          src={s.src}
          alt={k === i ? s.alt : ""}
          aria-hidden={k !== i}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          style={s.position ? { objectPosition: s.position } : undefined}
          className={`object-cover transition-opacity duration-1000 ease-in-out ${k === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {/* Degradado para que los controles se lean sobre cualquier foto. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-900/60 to-transparent" />

      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {slides.map((s, k) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Ver foto ${k + 1} de ${n}`}
              aria-current={k === i}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                k === i ? "w-6 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className={btn}>
            <Arrow className="size-5 rotate-180" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Foto siguiente" className={btn}>
            <Arrow className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
