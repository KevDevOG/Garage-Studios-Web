import Link from "next/link";
import type { DBService } from "@/app/actions/services";
import { formatServicePrice } from "@/lib/home-catalog";
import { STUDIO_CONTACT } from "@/lib/studio-info";
import { eyebrow, titleH2 } from "@/components/site/styles";
import PriceRows, { cleanDescription, formatDuration, type PriceRow } from "@/components/site/PriceRows";

/**
 * «Hoja de sesión»: precios de la sala en papel hueso. Nombres, descripciones,
 * duraciones y precios salen de la BD; aquí solo se maqueta (filas en PriceRows,
 * compartido con /servicios).
 */
export default function SessionSheet({ rows, beatsFrom }: { rows: DBService[]; beatsFrom: string | null }) {
  let packNumber = 0;
  const priceRows: PriceRow[] = rows.map((s) => ({
    id: s.id,
    number: s.es_pack ? String(++packNumber).padStart(2, "0") : "—",
    name: s.nombre,
    description: cleanDescription(s.descripcion),
    duration: formatDuration(s.duracion_minutos),
    price: formatServicePrice(s.precio),
    reserveHref: `/reservas?servicio=${s.id}`,
  }));

  return (
    <section id="precios" aria-labelledby="precios-title" className="scroll-mt-24 bg-hueso text-tinta">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:py-24">
        <div className="lg:col-span-4">
          <p className={`${eyebrow} text-tinta-suave`}>Hoja de sesión</p>
          <h2 id="precios-title" className={`mt-3 ${titleH2}`}>
            Precios de la sala
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-tinta-suave">
            Reservas con fecha y hora en la web. Pago, señal y cancelaciones:{" "}
            <a href="#preguntas" className="font-semibold text-tinta underline underline-offset-4">
              ver preguntas
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-8">
          {rows.length === 0 ? (
            <p className="border-y border-tinta/20 py-6 text-base">
              Ahora mismo no podemos cargar los precios. Reserva en la{" "}
              <Link href="/reservas" className="font-semibold underline underline-offset-4">
                web
              </Link>{" "}
              o escríbenos al{" "}
              <a href={STUDIO_CONTACT.phoneHref} className="font-semibold underline underline-offset-4">
                {STUDIO_CONTACT.phoneDisplay}
              </a>
              .
            </p>
          ) : (
            <PriceRows rows={priceRows} caption="Precios y duración de los servicios de grabación" />
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-tinta-suave">
              {beatsFrom ? `Beats desde ${beatsFrom}, ` : ""}
              {beatsFrom ? "fotos y videoclips en Garage Visuals." : "Beats, fotos y videoclips: mira todo el catálogo."}
            </p>
            <Link
              href="/servicios"
              className="inline-flex min-h-11 items-center font-mono text-xs font-bold uppercase tracking-[0.06em] text-tinta underline underline-offset-4"
            >
              Ver todos los servicios →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
