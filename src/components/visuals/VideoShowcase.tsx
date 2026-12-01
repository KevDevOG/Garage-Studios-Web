"use client";

import { useState, useEffect } from "react";
import { Play, X, ExternalLink } from "lucide-react";
import { container, sectionY, eyebrow, titleH2, caption, bodyOnDark, btnPrimary, btnOutline } from "@/components/site/styles";

interface VideoItem {
  title: string;
  artist: string;
  youtubeUrl: string;
  embedUrl: string;
  thumbnail: string;
  description: string;
}

const youtubeWorks: VideoItem[] = [
  {
    title: "Patryx PMA - Par De Horas",
    artist: "Patryx PMA",
    youtubeUrl: "https://www.youtube.com/watch?v=sMbCTKG4fjU",
    embedUrl: "https://www.youtube.com/embed/sMbCTKG4fjU",
    thumbnail: "https://img.youtube.com/vi/sMbCTKG4fjU/maxresdefault.jpg",
    description: "Videoclip realizado por Garage Visuals.",
  },
  {
    title: "TAYL3R - PIM PIAO",
    artist: "TAYL3R",
    youtubeUrl: "https://www.youtube.com/watch?v=1Gx1-VzdxkU",
    embedUrl: "https://www.youtube.com/embed/1Gx1-VzdxkU",
    thumbnail: "https://img.youtube.com/vi/1Gx1-VzdxkU/maxresdefault.jpg",
    description: "Videoclip realizado por Garage Visuals.",
  },
  {
    title: "TAYL3R - NO LES SALE ASÍ",
    artist: "TAYL3R",
    youtubeUrl: "https://www.youtube.com/watch?v=DbbvHYQbl04",
    embedUrl: "https://www.youtube.com/embed/DbbvHYQbl04",
    thumbnail: "https://img.youtube.com/vi/DbbvHYQbl04/maxresdefault.jpg",
    description: "Videoclip realizado por Garage Visuals.",
  },
  {
    title: "Horas De Mentir",
    artist: "Soba",
    youtubeUrl: "https://www.youtube.com/watch?v=8t6ZW5AuEOw",
    embedUrl: "https://www.youtube.com/embed/8t6ZW5AuEOw",
    thumbnail: "https://img.youtube.com/vi/8t6ZW5AuEOw/maxresdefault.jpg",
    description: "Videoclip realizado por Garage Visuals.",
  },
  {
    title: "Tu Pelo",
    artist: "Lejii",
    youtubeUrl: "https://www.youtube.com/watch?v=3E2dxTtYHXY",
    embedUrl: "https://www.youtube.com/embed/3E2dxTtYHXY",
    thumbnail: "https://img.youtube.com/vi/3E2dxTtYHXY/maxresdefault.jpg",
    description: "Videoclip realizado por Garage Visuals.",
  },
];

export default function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [animate, setAnimate] = useState(false);

  const handleOpen = (video: VideoItem) => {
    setActiveVideo(video);
    // Retrasar ligeramente la activación de la animación para permitir la transición de entrada
    setTimeout(() => {
      setAnimate(true);
    }, 30);
  };

  const handleClose = () => {
    setAnimate(false);
    // Esperar a que termine la animación de salida (250ms) antes de desmontar
    setTimeout(() => {
      setActiveVideo(null);
    }, 250);
  };

  // Escuchar tecla Escape para cerrar el modal de forma animada
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        handleClose();
      }
    }
    if (activeVideo) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  return (
    <section id="trabajos" className={`relative w-full bg-[#050505] text-hueso ${sectionY}`}>
      <div className={container}>

        {/* Cabecera de la sección */}
        <div className="mb-12 max-w-2xl">
          <p className={`${eyebrow} text-accent`}>Últimos lanzamientos</p>
          <h2 className={`${titleH2} mt-3 text-hueso`}>Videos audiovisuales</h2>
          <p className={`${bodyOnDark} mt-5`}>
            Videoclips y piezas audiovisuales creadas para artistas y proyectos reales.
          </p>
        </div>

        {/* Grid del Portfolio */}
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {youtubeWorks.map((work, index) => (
            <div
              key={index}
              role="button"
              tabIndex={0}
              onClick={() => handleOpen(work)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpen(work);
                }
              }}
              className="group cursor-pointer"
              // Sin aria-label: el nombre accesible sale del pie visible más el
              // texto oculto «reproducir videoclip», así coincide con lo que se ve
              // (WCAG 2.5.3) aunque el pie se muestre en mayúsculas.
            >
              <div className="relative aspect-video w-full overflow-hidden border-b-[3px] border-accent bg-[#121212]">
                {/* Fallback de imagen usando img estándar (muy seguro para URLs cruzadas de YouTube) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.thumbnail}
                  // Decorativa: el título ya está en el pie de la tarjeta.
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(e) => {
                    // Fallback a hqdefault si maxresdefault no carga
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes("hqdefault.jpg")) {
                      const videoId = work.youtubeUrl.split("v=")[1]?.split("&")[0];
                      if (videoId) {
                        target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                      }
                    }
                  }}
                />

                {/* Botón central de Play */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#050505]/30">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[2px] border border-hueso bg-[#050505]/70 text-hueso transition-colors group-hover:bg-accent group-hover:border-accent group-hover:text-[#050505]">
                    <Play className="h-6 w-6 fill-current" />
                  </div>
                </div>
              </div>

              {/* Pie de miniatura */}
              <p className={`${caption} mt-3 text-hueso`}>{work.title}</p>
              <p className={`${caption} mt-1 text-hueso/60`}>
                {work.artist} / Videoclip<span className="sr-only">: reproducir videoclip</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal / Lightbox de Vídeo */}
      {activeVideo && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/95 p-4 sm:p-8 transition-opacity duration-300 ease-out ${
            animate ? "opacity-100" : "opacity-0"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={`Reproductor del videoclip ${activeVideo.title}`}
          onClick={handleClose}
        >
          {/* Contenedor del Modal */}
          <div 
            className={`relative w-full max-w-5xl lg:max-w-6xl xl:max-w-7xl transition-all duration-300 ease-out ${
              animate ? "opacity-100" : "opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabecera superior cinematográfica */}
            <div className="flex items-start justify-between gap-6 mb-4">
              <div>
                <span className={`${eyebrow} text-accent`}>
                  {activeVideo.artist} / VIDEOCLIP OFICIAL
                </span>
                <h3 className="mt-2 font-display text-xl leading-tight font-extrabold uppercase text-hueso sm:text-3xl">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                onClick={handleClose}
                className={`${btnOutline} shrink-0 gap-2 cursor-pointer select-none`}
                aria-label="Cerrar reproductor"
              >
                <span>CERRAR</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Contenedor del Iframe de YouTube */}
            <div className="relative aspect-video w-full overflow-hidden border-b-[3px] border-accent bg-black">
              <iframe
                src={`${activeVideo.embedUrl}?autoplay=1`}
                title={activeVideo.title}
                className="absolute inset-0 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>

            {/* Pie de página del modal */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="max-w-2xl text-sm leading-relaxed text-hueso/70">
                {activeVideo.description || "Videoclip oficial producido por Garage Visuals."}
              </p>
              
              <a
                href={activeVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnPrimary} gap-2`}
              >
                Ver en YouTube <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
