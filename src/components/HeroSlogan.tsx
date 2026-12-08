"use client";

import { useEffect, useState } from "react";

// Eslóganes que se alternan en el titular del hero. Cada uno se parte en líneas.
const slogans = [
  ["Soluciones", "y tecnología", "al alcance de todos."],
  ["Por un mejor", "planeta Tierra."],
];

const INTERVAL = 5000;

// Todos los eslóganes ocupan la misma celda de la cuadrícula, así el alto del
// titular es el del más largo y los botones de abajo no saltan al cambiar.
// Con "reducir movimiento" activado se queda en el primero.
export default function HeroSlogan() {
  const [i, setI] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setI((v) => (v + 1) % slogans.length);
      setCycle((c) => c + 1);
    }, INTERVAL);
    return () => clearInterval(t);
  }, []);

  return (
    <h1 className="grid text-5xl font-semibold leading-[1] tracking-tight text-balance text-white sm:text-6xl lg:text-7xl">
      {/* Nombre para buscadores y lectores de pantalla; visualmente el titular es solo el eslogan. */}
      <span className="sr-only">Agrologico Guatemala: </span>
      {slogans.map((lines, s) => {
        const active = s === i;
        return (
          <span
            key={s}
            aria-hidden={!active}
            className={`[grid-area:1/1] transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}
          >
            {lines.map((w, k) => (
              <span key={w} className="block">
                {/* La key cambia en cada vuelta para que la animación de entrada se repita. */}
                <span
                  key={active ? `${w}-${cycle}` : w}
                  className={active ? "hero-word" : "inline-block"}
                  style={{ "--i": k } as React.CSSProperties}
                >
                  {w}
                </span>
              </span>
            ))}
          </span>
        );
      })}
    </h1>
  );
}
