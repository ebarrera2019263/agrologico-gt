"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { products } from "@/lib/content";
import { Arrow } from "./icons";

export default function ProductRail() {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.clientWidth + 20), behavior: reduce ? "auto" : "smooth" });
  };

  const control =
    "grid size-12 place-items-center rounded-full border border-brand-700/20 bg-white text-brand-800 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <ul
        ref={rail}
        onScroll={update}
        aria-label="Líneas de producto"
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pt-2 pb-10 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {products.map((p) => (
          <li key={p.img} className="shrink-0 snap-start">
            <a
              href="#contacto"
              className="group relative flex h-[420px] w-[264px] flex-col overflow-hidden rounded-[2.5rem] bg-white shadow-[0_20px_40px_-24px_rgba(0,53,43,0.35)] transition-[translate,box-shadow] duration-300 ease-out-quart hover:-translate-y-1 hover:shadow-[0_28px_50px_-24px_rgba(0,53,43,0.45)]"
            >
              <div className="px-7 pt-8">
                <h3 className="text-xl leading-snug font-medium text-brand-900">
                  {p.title[0]}
                  <br />
                  {/* Si el título tiene una sola línea, se reserva la segunda para alinear el texto con las demás tarjetas. */}
                  {p.title[1] || "\u00a0"}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-900/75">{p.desc}</p>
              </div>
              <div className="relative mt-auto h-[190px]">
                <div className="absolute -inset-x-10 top-8 bottom-0 rounded-t-[50%] bg-brand-100/70" />
                {p.img2 && "pair" in p ? (
                  // Dos bombas (JPG con fondo blanco): la segunda detrás y más arriba, sin tapar la flecha.
                  // Cada imagen hace su propio escalado al pasar el cursor para que mix-blend-multiply siga funcionando.
                  <>
                    <div className="absolute bottom-[62px] left-[104px] aspect-[1027/565] w-[136px]">
                      <Image src={p.img2} alt="" fill sizes="136px" className="object-contain mix-blend-multiply transition-transform duration-500 ease-out-quart group-hover:scale-105" />
                    </div>
                    <div className="absolute bottom-[14px] left-[16px] aspect-[555/359] w-[140px]">
                      <Image src={p.img} alt="" fill sizes="140px" className="object-contain mix-blend-multiply transition-transform duration-500 ease-out-quart group-hover:scale-105" />
                    </div>
                  </>
                ) : p.img2 ? (
                  // Dos rollos (PNG con fondo transparente): el segundo detrás y un poco más alto,
                  // ambos a la misma escala y sin tapar el botón de la flecha.
                  <div className="absolute inset-0 transition-transform duration-500 ease-out-quart group-hover:scale-105">
                    <div className="absolute bottom-[30px] left-[94px] aspect-[626/497] w-[108px]">
                      <Image src={p.img2} alt="" fill sizes="108px" className="object-contain drop-shadow-[0_6px_8px_rgba(0,53,43,0.18)]" />
                    </div>
                    <div className="absolute bottom-[16px] left-[24px] aspect-[800/648] w-[120px]">
                      <Image src={p.img} alt="" fill sizes="120px" className="object-contain" />
                    </div>
                  </div>
                ) : (
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    sizes="264px"
                    className={`object-contain ${p.imgClass ?? "p-6"} mix-blend-multiply transition-transform duration-500 ease-out-quart group-hover:scale-105`}
                  />
                )}
              </div>
              <span className="absolute right-5 bottom-5 grid size-10 place-items-center rounded-full bg-white text-brand-600 shadow-sm transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <Arrow className="size-5" />
                <span className="sr-only">Cotizar</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="hidden gap-3 md:flex">
        <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Productos anteriores" className={control}>
          <Arrow className="size-5 rotate-180" />
        </button>
        <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Más productos" className={control}>
          <Arrow className="size-5" />
        </button>
      </div>
    </div>
  );
}
