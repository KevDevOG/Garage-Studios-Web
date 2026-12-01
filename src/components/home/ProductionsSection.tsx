import Image from "next/image";
import artistsPhoto from "../../../public/images/G VISUALS/Copia de TAYLER-ROB-7142.jpg";
import ProductionsPlayer from "./ProductionsPlayer";

/** «Lo que ha salido de la sala»: foto de artistas, lista y un solo reproductor. */
export default function ProductionsSection() {
  return (
    <section aria-labelledby="producciones-title" className="relative overflow-hidden border-b border-filete bg-[#050505]">
      {/* Rayos ligeros solo con CSS (sustituyen al vídeo rayos.webm) */}
      <div className="gs-rays" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">Producciones</p>
        <h2
          id="producciones-title"
          className="mt-3 font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] font-extrabold uppercase text-hueso"
        >
          Lo que ha salido de la sala
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-hueso/85">
          Producciones, artistas y proyectos que han pasado por Garage Studios.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <figure className="lg:col-span-3">
            <div className="relative aspect-[16/9] overflow-hidden lg:aspect-[3/4]">
              <Image
                src={artistsPhoto}
                alt="Dos artistas posando en una sesión en Garage Studios, con luz violeta"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
            <div className="h-[3px] bg-[#c026d3]" aria-hidden="true" />
            <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
              Artistas de la casa · sesión en sala
            </figcaption>
          </figure>

          <div className="lg:col-span-9">
            <ProductionsPlayer />
          </div>
        </div>
      </div>
    </section>
  );
}
