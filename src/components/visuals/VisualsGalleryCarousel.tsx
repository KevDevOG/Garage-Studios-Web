"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { VisualImage } from "@/app/actions/visuals";
import { usePrefersReducedMotion } from "@/lib/use-media-query";
import { eyebrow, titleH3, caption } from "@/components/site/styles";

interface VisualsGalleryCarouselProps {
  title: string;
  description: string;
  images: VisualImage[];
  autoScrollInterval: number;
  onImageClick: (index: number) => void;
  isLightboxOpen: boolean;
  icon: React.ReactNode;
}

export default function VisualsGalleryCarousel({
  title,
  description,
  images,
  autoScrollInterval,
  onImageClick,
  isLightboxOpen,
  icon,
}: VisualsGalleryCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  // Fotos horizontales detectadas al cargar: en la tarjeta vertical (3:4) se
  // recortan y se muestran 2–2,4 veces más anchas que la tarjeta, así que
  // necesitan una variante mayor para verse nítidas en pantallas 2x/3x.
  const [landscapeIds, setLandscapeIds] = useState<ReadonlySet<string>>(() => new Set());

  // 1. Detectar prefers-reduced-motion (suscripción externa, sin setState en efecto)
  const reducedMotion = usePrefersReducedMotion();

  // 2. Detectar visibilidad de pestaña
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // 3. Helper para hacer scroll a un índice específico
  const scrollToIndex = (index: number) => {
    const container = containerRef.current;
    if (!container || container.children.length === 0) return;

    const targetCard = container.children[index] as HTMLElement;
    if (targetCard) {
      container.scrollTo({
        left: targetCard.offsetLeft - (container.clientWidth - targetCard.clientWidth) / 2,
        behavior: "smooth",
      });
    }
  };

  // 4. Temporizador de auto-scroll
  useEffect(() => {
    if (images.length <= 1) return;
    // Detener auto-scroll si se cumple alguna condición de pausa
    if (isLightboxOpen || isHovered || isInteracting || !isPageVisible || reducedMotion) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        const nextIndex = (prev + 1) % images.length;
        scrollToIndex(nextIndex);
        return nextIndex;
      });
    }, autoScrollInterval);

    return () => clearInterval(timer);
  }, [images.length, isLightboxOpen, isHovered, isInteracting, isPageVisible, reducedMotion, autoScrollInterval]);

  // 5. Manejar clicks en botones manuales con pausa temporal inteligente (8 segundos)
  const handleManualScroll = (direction: "left" | "right") => {
    if (images.length === 0) return;

    // Activar pausa temporal de interacción
    setIsInteracting(true);
    const resumeTimeout = setTimeout(() => {
      setIsInteracting(false);
    }, 8000); // Pausar auto-scroll por 8 segundos tras interactuar manualmente

    let nextIndex = activeIndex;
    if (direction === "left") {
      nextIndex = (activeIndex - 1 + images.length) % images.length;
    } else {
      nextIndex = (activeIndex + 1) % images.length;
    }

    setActiveIndex(nextIndex);
    scrollToIndex(nextIndex);

    return () => clearTimeout(resumeTimeout);
  };

  // 6. Sincronizar el índice activo al deslizar con el dedo (móvil)
  const handleScrollListener = () => {
    const container = containerRef.current;
    if (!container || images.length === 0) return;

    const scrollLeft = container.scrollLeft;
    const firstCard = container.firstElementChild as HTMLElement;
    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 24; // gap-6 de Tailwind es 24px
    const index = Math.round(scrollLeft / (cardWidth + gap));

    if (index >= 0 && index < images.length && index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <div className="mb-20">
      {/* Cabecera de la categoría */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="max-w-xl">
          <span className={`${eyebrow} mb-2 flex items-center gap-2 text-tinta-suave`}>
            {icon} {title}
          </span>
          <h3 className={`${titleH3} text-tinta`}>{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-tinta-suave">{description}</p>
        </div>

        {/* Botones de navegación manual en desktop */}
        {images.length > 0 && (
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => handleManualScroll("left")}
              className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-tinta text-tinta transition-colors hover:bg-tinta hover:text-visuals-bg"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => handleManualScroll("right")}
              className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-tinta text-tinta transition-colors hover:bg-tinta hover:text-visuals-bg"
              aria-label="Siguiente"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {/* Contenido del Carrusel */}
      {images.length === 0 ? (
        /* Tarjeta elegante de Placeholder */
        <div className="flex min-h-[250px] w-full items-center justify-center border border-dashed border-tinta/30 p-12 text-center">
          <div className="max-w-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-[2px] border border-tinta/30 text-tinta">
              {icon}
            </div>
            <h4 className="font-display text-base leading-tight font-extrabold uppercase text-tinta">Próximamente {title.toLowerCase()}</h4>
            <p className="mt-2 text-xs leading-relaxed text-tinta-suave">
              Estamos catalogando el mejor material visual. ¡Muy pronto disponible!
            </p>
          </div>
        </div>
      ) : (
        /* Contenedor horizontal con scroll-snap y pausas por ratón */
        <div
          className="relative group/carrusel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Sombras suaves laterales en desktop */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#FAFAFA] to-transparent pointer-events-none z-10 hidden md:block"></div>
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#FAFAFA] to-transparent pointer-events-none z-10 hidden md:block"></div>

          <div
            ref={containerRef}
            onScroll={handleScrollListener}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 no-scrollbar"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {images.map((item, index) => (
              <div
                key={item.id}
                onClick={() => onImageClick(index)}
                className={`group relative aspect-[3/4] w-[260px] sm:w-[320px] shrink-0 snap-center cursor-pointer overflow-hidden border-b-[3px] bg-tinta/5 ${
                  index === activeIndex ? "border-tinta" : "border-tinta/15"
                }`}
              >
                <Image
                  src={item.url_imagen}
                  alt={item.titulo || "Imagen de Garage Visuals"}
                  fill
                  // Tarjeta de 260/320 px; si la foto es horizontal, el recorte la
                  // muestra a ~620/760 px de ancho.
                  sizes={landscapeIds.has(item.id) ? "(max-width: 640px) 620px, 760px" : "(max-width: 640px) 260px, 320px"}
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    if (img.naturalWidth > img.naturalHeight * 1.05 && !landscapeIds.has(item.id)) {
                      setLandscapeIds((prev) => new Set(prev).add(item.id));
                    }
                  }}
                  className="object-cover"
                />

                {/* Velo inferior con datos al pasar el ratón */}
                <div className="absolute inset-0 flex select-none flex-col justify-end bg-gradient-to-t from-[#050505]/90 via-[#050505]/30 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className={`${caption} mb-1.5 text-hueso/70`}>
                    {item.tipo.replace(/_/g, " ")}
                  </span>
                  {item.titulo?.trim() && (
                    <h4 className="font-display text-base leading-tight font-extrabold uppercase text-hueso sm:text-lg">
                      {item.titulo}
                    </h4>
                  )}
                  {item.descripcion?.trim() && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-hueso/80">
                      {item.descripcion}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Indicadores en forma de puntos (opcional, muy premium) */}
          {images.length > 1 && (
            <div className="mt-3 flex justify-center md:hidden">
              {/* El punto visible no cambia; el botón da una zona táctil de 24×24 px */}
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    scrollToIndex(index);
                  }}
                  className="flex h-6 min-w-6 items-center justify-center"
                  aria-label={`Ir a imagen ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                >
                  <span
                    aria-hidden="true"
                    className={`block h-1.5 transition-all duration-300 ${
                      index === activeIndex ? "w-4 bg-tinta" : "w-1.5 bg-tinta/30"
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
