import Image from "next/image";
import Link from "next/link";
import heroPhoto from "../../../public/images/PHOTOS-GOOGLE-MAP-G-STUDIOS5.jpg";
import { STUDIO_CONTACT } from "@/lib/studio-info";

/**
 * Hero asimétrico: texto a la izquierda y foto real del estudio a sangre a la
 * derecha, sin oscurecer. La foto es el LCP: única imagen con preload.
 */
export default function HomeHero({ ctaId, hourlyPrice }: { ctaId: string; hourlyPrice: string | null }) {
  return (
    <section aria-labelledby="hero-title" className="relative border-b border-filete bg-[#050505]">
      <div className="grid lg:min-h-[640px] lg:grid-cols-12">
        {/* Texto (primero en el DOM; en móvil la foto se muestra encima) */}
        <div className="order-2 flex flex-col justify-center px-4 py-10 sm:px-6 lg:order-1 lg:col-span-5 lg:py-16 lg:pl-[max(1.5rem,calc((100vw-1320px)/2+1.5rem))] lg:pr-10">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">Sala de grabación · Since 2025</p>
          <h1 id="hero-title" className="mt-4 text-hueso">
            {/* Tope de 6,5vw: «GRABACIÓN» debe caber en la columna de 5/12 en escritorio. */}
            <span className="block font-display text-[clamp(3.25rem,6.5vw,6.75rem)] leading-[0.9] font-extrabold uppercase [overflow-wrap:anywhere] max-lg:text-[clamp(3.25rem,13vw,6rem)]">
              Estudio de grabación
            </span>{" "}
            <span className="mt-4 block text-lg font-semibold sm:text-xl lg:text-2xl">en Las Palmas de Gran Canaria</span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-hueso/90 sm:text-lg">
            Voz, mezcla y producción para urbano, trap, rap, reggaeton, bachata, salsa, drill y R&amp;B. Videoclips y fotos
            con Garage Visuals.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              id={ctaId}
              href="/reservas"
              className="inline-flex min-h-[52px] items-center justify-center rounded-[2px] bg-accent px-6 font-mono text-sm font-bold uppercase tracking-[0.04em] text-[#050505] transition-colors hover:bg-ambar-hover active:translate-y-px"
            >
              {hourlyPrice ? `Reservar sesión — desde ${hourlyPrice}/h` : "Reservar sesión"}
            </Link>
            <a
              href="#precios"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-hueso underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent"
            >
              Ver hoja de precios →
            </a>
          </div>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.06em] text-muted">
            Llama o escribe ·{" "}
            <a href={STUDIO_CONTACT.phoneHref} className="text-hueso underline underline-offset-4 hover:text-accent">
              {STUDIO_CONTACT.phoneDisplay}
            </a>{" "}
            ·{" "}
            <a
              href={STUDIO_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-hueso underline underline-offset-4 hover:text-accent"
            >
              WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </p>
        </div>

        {/* Foto */}
        <figure className="order-1 lg:order-2 lg:col-span-7 lg:flex lg:flex-col">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[600px] lg:flex-1">
            <Image
              src={heroPhoto}
              alt="Micrófono RØDE con filtro antipop en la cabina de voz de Garage Studios, bajo luz verde lima"
              fill
              preload
              placeholder="blur"
              // object-cover recorta la foto 16:9: en móvil (caja 4:3) se muestra
              // 1,33 veces más ancha que la caja y en escritorio ~75 % del viewport.
              // sizes describe ese ancho real para que el iPhone (3x) no amplíe.
              sizes="(min-width: 1024px) 75vw, 134vw"
              className="object-cover object-[70%_50%]"
            />
          </div>
          <div className="h-[3px] bg-[#a3c81a]" aria-hidden="true" />
          <figcaption className="px-4 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-muted sm:px-6">
            RØDE · filtro antipop · cabina de voz
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
