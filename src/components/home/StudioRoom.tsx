import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import roomWide from "../../../public/images/PHOTOS-GOOGLE-MAP-G-STUDIOS.jpg";
import vocalBooth from "../../../public/images/PHOTOS-GOOGLE-MAP-G-STUDIOS3.jpg";
import apolloSolo from "../../../public/images/PHOTOS-GOOGLE-MAP-G-STUDIOS4.jpg";
import flStudio from "../../../public/images/PHOTOS-GOOGLE-MAP-G-STUDIOS6.jpg";

interface RoomPhoto {
  src: StaticImageData;
  alt: string;
  caption: string;
  led: string;
}

const WIDE: RoomPhoto = {
  src: roomWide,
  alt: "Zona de descanso del estudio con sofá y paneles acústicos en la pared, bajo luz violeta",
  caption: "Zona de descanso · paneles acústicos",
  led: "#8b2bff",
};

const DETAILS: RoomPhoto[] = [
  {
    src: vocalBooth,
    alt: "Cabina de voz con filtro acústico y el cartel «Do not disturb, recording in progress»",
    caption: "Cabina de voz · filtro acústico",
    led: "#22d3ee",
  },
  {
    src: apolloSolo,
    alt: "Interfaz de audio Apollo Solo de Universal Audio iluminada en verde",
    caption: "Apollo Solo / Universal Audio",
    led: "#a3c81a",
  },
  {
    src: flStudio,
    alt: "Pantalla con FL Studio abierto junto a la interfaz Apollo Solo",
    caption: "FL Studio + Apollo Solo",
    led: "#c026d3",
  },
];

const GEAR: { title: string; items: string }[] = [
  { title: "Micrófonos", items: "2× RØDE NT2 · RØDE NT1 · shield acústico" },
  { title: "Interface", items: "Apollo Solo · Focusrite 2i2 · SPL Gold Mike 9845" },
  { title: "Monitores", items: "M-Audio BX5 · 2× AKG (auriculares) · Samsung 55″ 4K" },
  { title: "Producción", items: "Mesa Millenium · Alesis 64 (teclado) · FL Studio" },
];

function Photo({ photo, sizes, ratio }: { photo: RoomPhoto; sizes: string; ratio: string }) {
  return (
    <figure>
      <div className={`relative overflow-hidden ${ratio}`}>
        <Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes={sizes} className="object-cover" />
      </div>
      <div className="h-[3px]" style={{ backgroundColor: photo.led }} aria-hidden="true" />
      <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">{photo.caption}</figcaption>
    </figure>
  );
}

/** «El cuarto»: equipo real y fotos del estudio. Enlaza a /galeria (ruta sin cambios). */
export default function StudioRoom() {
  return (
    <section aria-labelledby="cuarto-title" className="border-b border-filete bg-[#050505]">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:py-24">
        <div className="lg:col-span-3">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">El estudio</p>
          <h2 id="cuarto-title" className="mt-3 font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] font-extrabold uppercase text-hueso">
            El cuarto
          </h2>
          <p className="mt-4 text-base leading-relaxed text-hueso/85">
            Paneles acústicos, luz de color y el equipo justo para grabar sin distracciones.
          </p>
          <Link
            href="/galeria"
            className="mt-6 inline-flex min-h-11 items-center font-mono text-xs font-bold uppercase tracking-[0.06em] text-accent underline-offset-4 hover:underline"
          >
            Ver galería completa →
          </Link>
        </div>

        <div className="lg:col-span-6">
          <Photo photo={WIDE} sizes="(min-width: 1024px) 50vw, 100vw" ratio="aspect-[16/9]" />
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {DETAILS.map((photo) => (
              // Caja 4:3 con fotos 16:9: object-cover las muestra 1,33 veces más
              // anchas que la caja; sizes lo tiene en cuenta.
              <Photo key={photo.caption} photo={photo} sizes="(min-width: 1024px) 23vw, (min-width: 640px) 44vw, 134vw" ratio="aspect-[4/3]" />
            ))}
          </div>
        </div>

        <dl className="self-start border-t border-filete lg:col-span-3">
          {GEAR.map((g) => (
            <div key={g.title} className="border-b border-filete py-4">
              <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-accent">{g.title}</dt>
              <dd className="mt-1 font-mono text-sm leading-relaxed text-hueso">{g.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
