import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getActiveServices } from "@/app/actions/services";
import { getVisualsImages } from "@/app/actions/visuals";
import VisualsGallery from "@/components/visuals/VisualsGallery";
import VideoShowcase from "@/components/visuals/VideoShowcase";
import PriceRows, { cleanDescription, type PriceRow } from "@/components/site/PriceRows";
import MobileBookingBar from "@/components/site/MobileBookingBar";
import { serviceDurationLabel } from "@/lib/service-catalog";
import { btnInk, btnOutline, btnPrimary, btnPrimaryLg, caption, eyebrow, titleH2, titleSection } from "@/components/site/styles";
import heroPhoto from "../../../public/images/G VISUALS/Copia de ELAMERICANO4KT-TUCANDELA-1664.jpg";

export const metadata: Metadata = {
  title: "Garage Visuals: Fotografía y Videoclips en Las Palmas",
  description: "Contenido visual para artistas, marcas y creadores en Las Palmas de Gran Canaria. Fotografía, videoclips y piezas audiovisuales con estética cuidada.",
  alternates: { canonical: "/visuals" },
  openGraph: {
    title: "Garage Visuals: Fotografía y Videoclips en Las Palmas",
    description: "Contenido visual para artistas, marcas y creadores. Fotografía, videoclips y piezas audiovisuales.",
    url: "https://garagestudios.es/visuals",
    siteName: "Garage Studios",
    locale: "es_ES",
    type: "website",
    images: [{ url: "/og-garage-studios.png", width: 1200, height: 630, alt: "Garage Visuals" }],
  },
};

// Estática con revalidación horaria; las acciones de /admin/visuals y
// /admin/servicios invalidan esta ruta con revalidatePath("/visuals").
export const revalidate = 3600;

// Mapeo dinámico y robusto para asignar los GIFs locales animados
function getVisualServiceIcon(name: string): string {
  const n = name.toLowerCase();
  
  // 1. Edición de fotografía
  if ((n.includes("edición") || n.includes("edicion")) && (n.includes("foto") || n.includes("fotografía") || n.includes("fotografia"))) {
    return "/icons/services/edicion-de-fotografias.gif";
  }
  
  // 2. Pack grabación + edición de videoclip
  if (n.includes("pack") && n.includes("videoclip")) {
    return "/icons/services/edicion-de-video.gif";
  }
  
  // 3. Grabación de videoclip
  if (n.includes("videoclip") && (n.includes("grabación") || n.includes("grabacion") || n.includes("rodaje") || n.includes("grabacion de"))) {
    return "/icons/services/frente-de-camara.gif";
  }
  
  // 4. Sesión de fotos
  if (n.includes("foto") || n.includes("fotografía") || n.includes("fotografia")) {
    return "/icons/services/frente-de-camara.gif";
  }
  
  // Fallback si no coincide
  return "/icons/services/mas.gif";
}

export default async function VisualsPage() {
  const [dbServices, imagenes] = await Promise.all([getActiveServices(), getVisualsImages()]);

  // Mapear servicios de base de datos
  const mappedServices = dbServices.map(s => ({
    id: s.id,
    name: s.nombre,
    description: s.descripcion,
    price: s.precio + " €",
    duration: s.duracion_minutos ? s.duracion_minutos + " min" : undefined,
    icon: s.icono,
    category: s.categoria,
    subcategory: s.subcategoria,
    orden: s.orden,
    gifUrl: getVisualServiceIcon(s.nombre),
  }));

  // Filtros de coincidencia robustos
  const isPhotos1h = (name: string) => {
    const n = name.toLowerCase();
    return (n.includes("sesión de fotos") || n.includes("sesion de fotos") || n.includes("sesion fotos") || n.includes("sesión fotos")) && 
           (n.includes("1 hora") || n.includes("1h") || (!n.includes("2 hora") && !n.includes("2h") && !n.includes("3 hora") && !n.includes("3h")));
  };

  const isGrabacionVideoclip = (name: string) => {
    const n = name.toLowerCase();
    return n.includes("videoclip") && 
           (n.includes("grabación") || n.includes("grabacion") || n.includes("rodaje") || n.includes("grabacion de")) && 
           !n.includes("pack") && 
           !n.includes("edición") && 
           !n.includes("edicion");
  };

  const isPackVideoclip = (name: string) => {
    const n = name.toLowerCase();
    return n.includes("pack") && n.includes("videoclip");
  };

  const isEdicionFoto = (name: string) => {
    const n = name.toLowerCase();
    return (n.includes("edición") || n.includes("edicion")) && 
           (n.includes("foto") || n.includes("fotografía") || n.includes("fotografia"));
  };

  // 1. Filtrar los 3 servicios principales en el orden exacto solicitado
  const mainVisualServices: typeof mappedServices = [];

  const photosService = mappedServices.find(s => isPhotos1h(s.name));
  if (photosService) mainVisualServices.push(photosService);

  const grabacionService = mappedServices.find(s => isGrabacionVideoclip(s.name));
  if (grabacionService) mainVisualServices.push(grabacionService);

  const packService = mappedServices.find(s => isPackVideoclip(s.name));
  if (packService) mainVisualServices.push(packService);

  // 2. Filtrar extra informativo de edición de fotografía
  const extraVisualService = mappedServices.find(s => isEdicionFoto(s.name));

  // Filas de la hoja de precios: los 3 principales y, si existe, la edición de
  // fotografía como cuarta fila (PriceRows las numera 01–04).
  // Duración con el criterio único del catálogo («—» si no es por tiempo).
  const durationOf = (id: string) => {
    const s = dbServices.find((d) => d.id === id);
    return s ? serviceDurationLabel(s) : null;
  };
  const priceRows: PriceRow[] = mainVisualServices.map((s) => ({
    id: s.id,
    name: s.name,
    description: cleanDescription(s.description),
    duration: durationOf(s.id),
    price: s.price,
    reserveHref: `/reservas?servicio=${s.id}`,
  }));
  if (extraVisualService) {
    priceRows.push({
      id: extraVisualService.id,
      name: extraVisualService.name,
      description: cleanDescription(
        `Extra disponible. ${
          extraVisualService.description || "Añade edición y procesado digital profesional a tus tomas fotográficas."
        }`,
      ),
      duration: durationOf(extraVisualService.id),
      price: extraVisualService.price,
      // Sin botón de reserva: el extra es informativo, como antes (se añade a una sesión).
      reserveHref: null,
    });
  }

  return (
    <div className="min-h-screen bg-visuals-bg text-tinta">
      {/* ── 1. HERO VISUALS ─────────────────────────────────────────── */}
      <section aria-labelledby="visuals-hero-title" className="relative border-b border-filete bg-[#050505]">
        <div className="grid lg:min-h-[640px] lg:grid-cols-12">
          {/* Texto (primero en el DOM; en móvil la foto se muestra encima) */}
          <div className="order-2 flex flex-col justify-center px-4 py-10 sm:px-6 lg:order-1 lg:col-span-5 lg:py-16 lg:pl-[max(1.5rem,calc((100vw-1320px)/2+1.5rem))] lg:pr-10">
            <Image
              src="/images/visuals_logo.png"
              alt="Garage Visuals"
              // Medidas reales del PNG: reservan el alto correcto y evitan el salto
              // de maquetación al cargar (con 1000×400 se reservaba la mitad).
              width={900}
              height={681}
              // Ancho real mostrado: 280 px en móvil y 360 px desde 640 px.
              sizes="(min-width: 640px) 360px, 280px"
              className="h-auto w-full max-w-[280px] object-contain object-left sm:max-w-[360px]"
            />
            <p className={`mt-6 ${eyebrow} text-accent`}>Audiovisual Division</p>
            <h1
              id="visuals-hero-title"
              className={`mt-4 text-[clamp(2.5rem,4.6vw,4.5rem)] leading-[0.92] font-display font-extrabold uppercase text-hueso [overflow-wrap:anywhere] max-lg:text-[clamp(2.5rem,11vw,4.5rem)]`}
            >
              Contenido visual para artistas, marcas y creadores.
            </h1>
            <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-hueso/90 sm:text-lg">
              Fotografía, videoclips y piezas audiovisuales con una estética cuidada para destacar tu proyecto.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link id="visuals-cta" href="/reservas?categoria=visuals" className={btnPrimaryLg}>
                Reservar proyecto
              </Link>
              <a href="#trabajos" className={btnOutline}>
                Ver trabajos
              </a>
            </div>
          </div>

          {/* Foto */}
          <figure className="order-1 lg:order-2 lg:col-span-7 lg:flex lg:flex-col">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[600px] lg:flex-1">
              <Image
                src={heroPhoto}
                alt="Artista cantando en directo con el micrófono en la mano, rodeado de público con las linternas de los móviles encendidas"
                fill
                preload
                placeholder="blur"
                // Foto 16:9 con object-cover: en móvil (caja 4:3) se muestra 1,33
                // veces más ancha que la caja; en escritorio la caja es alta (la fija
                // la columna de texto) y la foto se ve ~1,4 veces el ancho del
                // viewport (medido a 1024–1920 px), así que se pide el máximo.
                sizes="(min-width: 1024px) 100vw, 134vw"
                className="object-cover object-[40%_50%]"
              />
            </div>
            <div className="h-[3px] bg-[#8B2BFF]" aria-hidden="true" />
            <figcaption className={`px-4 py-2 ${caption} text-muted sm:px-6`}>
              Directo · Garage Visuals
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 2. VIDEOCLIPS / TRABAJOS YOUTUBE (PORTFOLIO INTERACTIVO) ── */}
      <VideoShowcase />

      {/* ── 3. GALERÍA VISUAL ───────────────────────────────────────── */}
      <section className="bg-visuals-bg py-16 border-y border-tinta/15">
        <VisualsGallery imagenes={imagenes} />
      </section>

      {/* ── 4. SERVICIOS VISUALES ───────────────────────────────────── */}
      <section aria-labelledby="visuals-servicios-title" className="border-b border-tinta/15 bg-visuals-bg text-tinta">
        {/* Misma rejilla que la hoja de precios de la portada y /servicios
            (titular en 4/12, tabla en 8/12): las columnas quedan alineadas. */}
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:py-24">
          <div className="@container lg:col-span-4">
            <p className={`${eyebrow} text-tinta-suave`}>Nuestros servicios</p>
            <h2 id="visuals-servicios-title" className={`mt-3 ${titleSection}`}>
              Servicios visuales
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-tinta-suave">
              Una cuidada selección de nuestros servicios principales.
            </p>
          </div>

          <div className="lg:col-span-8">
            {mainVisualServices.length === 0 ? (
              <p className="border-y-2 border-tinta py-8 text-base text-tinta-suave">Catálogo visual en preparación.</p>
            ) : (
              <>
                <PriceRows
                  rows={priceRows}
                  caption="Precios de Garage Visuals"
                  nameHeader="Servicio"
                  descriptionHeader="Incluye"
                />

                <Link href="/servicios" className={`mt-8 ${btnInk}`}>
                  Ver más servicios
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── 5. CTA FINAL ────────────────────────────────────────────── */}
      <section className="bg-[#050505] text-hueso">
        <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:py-24">
          <h2 className={`max-w-3xl ${titleH2}`}>Lleva tu imagen al siguiente nivel.</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-hueso/85 sm:text-lg">
            Cuéntanos qué necesitas y preparamos una propuesta visual adaptada a tu proyecto.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/reservas" className={btnPrimary}>
              Reservar proyecto
            </Link>
            <Link href="/contacto" className={btnOutline}>
              Contactar
            </Link>
          </div>
        </div>
      </section>

      <MobileBookingBar heroCtaId="visuals-cta" label="Reservar proyecto" href="/reservas?categoria=visuals" />
    </div>
  );
}
