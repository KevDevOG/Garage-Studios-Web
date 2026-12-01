import Image from "next/image";
import Link from "next/link";
import type { DBService } from "@/app/actions/services";
import { formatServicePrice } from "@/lib/home-catalog";
import concertPhoto from "../../../public/images/G VISUALS/Bambuhorizontal-0861.jpg";
import shootPhoto from "../../../public/images/G VISUALS/Copia de LANZAROTELA3RRR-2685.jpg";

/** Garage Visuals en modo claro (la submarca ya usa #FAFAFA / #111 en /visuals). */
export default function VisualsTeaser({ rows }: { rows: DBService[] }) {
  return (
    <section aria-labelledby="visuals-title" className="bg-visuals-bg text-tinta">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:py-24">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-tinta-suave">Garage Visuals</p>
          <h2 id="visuals-title" className="mt-3 font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] font-extrabold uppercase">
            Después de la toma, la imagen
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-tinta-suave">
            Videoclips en 4K, contenido para redes y sesiones de foto de artista, en la misma casa.
          </p>

          {rows.length > 0 && (
            <ul className="mt-8 border-t-2 border-tinta" aria-label="Precios de Garage Visuals">
              {rows.map((s) => (
                <li key={s.id} className="flex items-baseline justify-between gap-4 border-b border-tinta/20 py-3 font-mono text-sm">
                  <span>{s.nombre}</span>
                  <span className="font-bold whitespace-nowrap">{formatServicePrice(s.precio)}</span>
                </li>
              ))}
            </ul>
          )}

          <Link
            href="/visuals"
            className="mt-8 inline-flex min-h-12 items-center rounded-[2px] bg-tinta px-6 font-mono text-xs font-bold uppercase tracking-[0.06em] text-visuals-bg transition-colors hover:bg-[#2a2a2a]"
          >
            Ver Garage Visuals
          </Link>
        </div>

        <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:col-span-7">
          <figure>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={concertPhoto}
                alt="Concierto grabado por Garage Visuals: artista cantando ante el público"
                fill
                placeholder="blur"
                // Foto 3:2 en caja 3:4: object-cover la muestra 2 veces más ancha
                // que la caja (≈ 90vw en móvil, ≈ 50vw en escritorio). Con el
                // sizes anterior (50vw) el iPhone 3x recibía 640 px y la ampliaba.
                sizes="(min-width: 1024px) 50vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="h-[3px] bg-[#22d3ee]" aria-hidden="true" />
            <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-tinta-suave">Directo · Garage Visuals</figcaption>
          </figure>
          <figure className="mt-16 sm:mt-24">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={shootPhoto}
                alt="Rodaje nocturno de un videoclip en la calle"
                fill
                placeholder="blur"
                // Foto 16:9 en caja 3:4: se muestra 2,37 veces más ancha que la caja.
                sizes="(min-width: 1024px) 62vw, 106vw"
                className="object-cover"
              />
            </div>
            <div className="h-[3px] bg-[#a3c81a]" aria-hidden="true" />
            <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-tinta-suave">Rodaje de videoclip · noche</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
