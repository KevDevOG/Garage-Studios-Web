import Image from "next/image";
import { caption } from "@/components/site/styles";

interface GalleryCardProps {
  item: {
    id: string;
    titulo: string;
    descripcion?: string | null;
    url_imagen: string;
  };
  /** Carga la imagen con preload (solo la primera, visible sin scroll). */
  preload?: boolean;
}

// Caja 3:2 en retícula de 1 / 2 / 3 columnas dentro de 1320 px. Los originales
// son 3:2 o 16:9: con object-cover una 16:9 se ve 1,19 veces más ancha que la
// caja, así que sizes = ancho de caja × 1,19.
const SIZES = "(min-width: 1024px) 34vw, (min-width: 640px) 54vw, 110vw";

export default function GalleryCard({ item, preload = false }: GalleryCardProps) {
  return (
    <figure>
      <div className="relative aspect-[3/2] overflow-hidden bg-card-bg">
        <Image
          src={item.url_imagen}
          alt={item.titulo || "Garage Studios"}
          fill
          sizes={SIZES}
          preload={preload}
          className="object-cover"
        />
      </div>
      <div className="h-[3px] bg-accent" aria-hidden="true" />
      <figcaption className="mt-2">
        <p className={`${caption} text-hueso`}>{item.titulo}</p>
        {item.descripcion && <p className="mt-1 text-sm leading-relaxed text-muted">{item.descripcion}</p>}
      </figcaption>
    </figure>
  );
}
