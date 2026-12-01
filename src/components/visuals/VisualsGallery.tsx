"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Camera, ChevronLeft, ChevronRight, X, Film, Library } from "lucide-react";
import { VisualImage } from "@/app/actions/visuals";
import VisualsGalleryCarousel from "./VisualsGalleryCarousel";
import { container, eyebrow, titleH2, caption } from "@/components/site/styles";

interface VisualsGalleryProps {
  imagenes: VisualImage[];
}

export default function VisualsGallery({ imagenes }: VisualsGalleryProps) {
  // 1. Agrupar imágenes en base al tipo de visuals_imagen
  // - Sesiones de fotos: tipo = 'fotos'
  // - Sesiones de grabación: tipo = 'grabaciones'
  // - Rodajes: tipo = 'rodajes'
  const fotos = imagenes.filter(img => img.tipo === "fotos");
  const grabaciones = imagenes.filter(img => img.tipo === "grabaciones");
  const rodajes = imagenes.filter(img => img.tipo === "rodajes");

  // Estados para Lightbox
  const [activeCategory, setActiveCategory] = useState<"fotos" | "grabaciones" | "rodajes" | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  // Funciones de navegación del Lightbox
  const getActiveList = () => {
    if (activeCategory === "fotos") return fotos;
    if (activeCategory === "grabaciones") return grabaciones;
    if (activeCategory === "rodajes") return rodajes;
    return [];
  };

  const openLightbox = (category: "fotos" | "grabaciones" | "rodajes", index: number) => {
    setActiveCategory(category);
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveCategory(null);
    setActiveImageIndex(null);
  };

  const handleNext = () => {
    const list = getActiveList();
    if (list.length === 0 || activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex + 1) % list.length);
  };

  const handlePrev = () => {
    const list = getActiveList();
    if (list.length === 0 || activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex - 1 + list.length) % list.length);
  };

  // Escuchar eventos de teclado (Escape, Flechas) mientras el lightbox está abierto
  const lightboxOpen = activeImageIndex !== null;
  const activeListLength =
    activeCategory === "fotos" ? fotos.length
    : activeCategory === "grabaciones" ? grabaciones.length
    : activeCategory === "rodajes" ? rodajes.length
    : 0;

  useEffect(() => {
    if (!lightboxOpen || activeListLength === 0) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCategory(null);
        setActiveImageIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveImageIndex((i) => (i === null ? i : (i + 1) % activeListLength));
      } else if (e.key === "ArrowLeft") {
        setActiveImageIndex((i) => (i === null ? i : (i - 1 + activeListLength) % activeListLength));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, activeListLength]);

  const activeList = getActiveList();
  const activeImage = activeImageIndex !== null ? activeList[activeImageIndex] : null;

  return (
    <>
      {/* 1. Categorías del Portfolio Visual */}
      <section className={container}>
        <div className="mb-14 max-w-2xl">
          <p className={`${eyebrow} text-tinta-suave`}>Portafolio de trabajos</p>
          <h2 className={`${titleH2} mt-3 text-tinta`}>Galería visual</h2>
          <p className="mt-5 text-base leading-relaxed text-tinta-suave">
            Sesiones, grabaciones y rodajes creados para artistas, marcas y proyectos.
          </p>
        </div>

        {/* Renderizado de Categorías mediante Carrusel */}
        <VisualsGalleryCarousel
          title="Sesiones de fotos"
          description="Retratos, books y contenido visual editorial para artistas y marcas."
          images={fotos}
          autoScrollInterval={2500}
          onImageClick={(index) => openLightbox("fotos", index)}
          isLightboxOpen={activeCategory !== null}
          icon={<Camera className="h-4 w-4" />}
        />

        <VisualsGalleryCarousel
          title="Sesiones de grabación"
          description="Momentos reales dentro del estudio, procesos creativos y el detrás de cámaras más exclusivo."
          images={grabaciones}
          autoScrollInterval={3000}
          onImageClick={(index) => openLightbox("grabaciones", index)}
          isLightboxOpen={activeCategory !== null}
          icon={<Library className="h-4 w-4" />}
        />

        <VisualsGalleryCarousel
          title="Rodajes"
          description="Videoclips musicales, piezas promocionales y producciones de video cinematográficas."
          images={rodajes}
          autoScrollInterval={3500}
          onImageClick={(index) => openLightbox("rodajes", index)}
          isLightboxOpen={activeCategory !== null}
          icon={<Film className="h-4 w-4" />}
        />
      </section>

      {/* 2. Lightbox / Modal de Imagen Ampliada */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/95 p-4 sm:p-8 select-none"
          onClick={closeLightbox}
        >
          {/* Botón de cerrar */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 flex h-12 w-12 items-center justify-center rounded-[2px] border border-hueso text-hueso transition-colors hover:bg-hueso hover:text-[#050505]"
            aria-label="Cerrar galería"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Navegación anterior (oculto si solo hay 1 imagen) */}
          {activeList.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-40 flex h-12 w-12 items-center justify-center rounded-[2px] border border-hueso bg-[#050505]/70 text-hueso transition-colors hover:bg-hueso hover:text-[#050505]"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Navegación siguiente (oculto si solo hay 1 imagen) */}
          {activeList.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-40 flex h-12 w-12 items-center justify-center rounded-[2px] border border-hueso bg-[#050505]/70 text-hueso transition-colors hover:bg-hueso hover:text-[#050505]"
              aria-label="Imagen siguiente"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}

          {/* Contenedor central de la imagen con la descripción */}
          <div
            className="relative flex flex-col items-center justify-center max-w-5xl w-full h-full max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Imagen ampliada */}
            <div className="relative flex h-[70vh] w-full flex-1 items-center justify-center overflow-hidden sm:h-[75vh]">
              <Image
                key={activeImage.id}
                src={activeImage.url_imagen}
                alt={activeImage.titulo || "Imagen de Garage Visuals"}
                fill
                sizes="100vw"
                priority
                className="object-contain"
              />
            </div>

            {/* Ficha editorial / Datos de la imagen al pie */}
            <div className="w-full text-center mt-6 px-4 max-w-3xl">
              <span className={`${eyebrow} text-accent`}>
                {activeImage.tipo.replace(/_/g, " ")}
              </span>
              {activeImage.titulo?.trim() && (
                <h3 className="mt-3 font-display text-xl leading-tight font-extrabold uppercase text-hueso sm:text-2xl">
                  {activeImage.titulo}
                </h3>
              )}
              {activeImage.descripcion?.trim() && (
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-hueso/80">
                  {activeImage.descripcion}
                </p>
              )}
              {activeList.length > 1 && (
                <p className={`${caption} mt-4 text-hueso/60`}>
                  Imagen {(activeImageIndex ?? 0) + 1} de {activeList.length}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
