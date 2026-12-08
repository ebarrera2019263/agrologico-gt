"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/img/photos/hero-goteo.jpg", alt: "Siembra de banano con mangueras de riego por goteo" },
  { src: "/img/photos/hero-surcos.jpg", alt: "Vista aérea de un tractor trazando surcos en un campo recién preparado" },
  { src: "/img/photos/hero-proyecto.jpg", alt: "Vista aérea de un proyecto agroindustrial con naves e invernaderos" },
  { src: "/img/photos/hero-flota.jpg", alt: "Flota de camionetas Agrologico frente a las bodegas" },
  { src: "/img/photos/hero-banano.jpg", alt: "Plantación de banano con riego por microaspersión" },
  { src: "/img/photos/hero-tratamiento.jpg", alt: "Equipo de desinfección UV VitaLite para agua de riego" },
];

const INTERVAL = 6000;

// Fondo del hero: las fotos se van fundiendo una sobre otra.
// Con "reducir movimiento" activado se queda en la primera foto.
export default function HeroCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {slides.map((s, k) => (
        <Image
          key={s.src}
          src={s.src}
          alt={k === i ? s.alt : ""}
          aria-hidden={k !== i}
          fill
          preload={k === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${k === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </>
  );
}
