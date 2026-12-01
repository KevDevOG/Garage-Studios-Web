import Link from "next/link";
import type { DBService } from "@/app/actions/services";
import { formatServicePrice } from "@/lib/home-catalog";
import { STUDIO_CONTACT } from "@/lib/studio-info";

function clean(text: string | null | undefined): string {
  return (text ?? "").trim().replace(/\.$/, "");
}

function duration(minutes: number | null | undefined): string | null {
  return minutes && minutes > 0 ? `${minutes} min` : null;
}

/**
 * «Hoja de sesión»: precios de la sala en papel hueso. Nombres, descripciones,
 * duraciones y precios salen de la BD; aquí solo se maqueta.
 * En escritorio es una tabla real; en móvil, una lista apilada (la tabla
 * queda oculta con display:none, así que no se duplica para lectores).
 */
export default function SessionSheet({ rows, beatsFrom }: { rows: DBService[]; beatsFrom: string | null }) {
  let packNumber = 0;
  const numbered = rows.map((s) => ({ s, number: s.es_pack ? String(++packNumber).padStart(2, "0") : "—" }));

  return (
    <section id="precios" aria-labelledby="precios-title" className="scroll-mt-24 bg-hueso text-tinta">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:py-24">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-tinta-suave">Hoja de sesión</p>
          <h2 id="precios-title" className="mt-3 font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] font-extrabold uppercase">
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
            <>
              {/* Escritorio: tabla */}
              <table className="hidden w-full border-collapse text-left md:table">
                <caption className="sr-only">Precios y duración de los servicios de grabación</caption>
                <thead>
                  <tr className="border-b-2 border-tinta font-mono text-[11px] uppercase tracking-[0.08em] text-tinta-suave">
                    <th scope="col" className="py-3 pr-3 font-medium">N.º</th>
                    <th scope="col" className="py-3 pr-3 font-medium">Pack</th>
                    <th scope="col" className="py-3 pr-3 font-medium">Incluye</th>
                    <th scope="col" className="py-3 pr-3 font-medium">Duración</th>
                    <th scope="col" className="py-3 pr-3 text-right font-medium">Precio</th>
                    <th scope="col" className="py-3 font-medium"><span className="sr-only">Reserva</span></th>
                  </tr>
                </thead>
                <tbody>
                  {numbered.map(({ s, number }) => (
                    <tr key={s.id} className="border-b border-tinta/20 transition-colors duration-100 hover:bg-[#e2dac7]">
                      <td className="py-4 pr-3 font-mono text-sm text-tinta-suave">{number}</td>
                      <th scope="row" className="py-4 pr-3 text-base font-semibold">{s.nombre}</th>
                      <td className="py-4 pr-3 text-sm text-tinta-suave">{clean(s.descripcion)}</td>
                      <td className="py-4 pr-3 font-mono text-sm whitespace-nowrap">{duration(s.duracion_minutos) ?? "—"}</td>
                      <td className="py-4 pr-3 text-right font-mono text-xl font-bold whitespace-nowrap">{formatServicePrice(s.precio)}</td>
                      <td className="py-4 text-right">
                        <Link
                          href={`/reservas?servicio=${s.id}`}
                          aria-label={`Reservar ${s.nombre}`}
                          className="inline-flex min-h-11 items-center rounded-[2px] bg-tinta px-4 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-hueso transition-colors hover:bg-[#2a2a2a]"
                        >
                          Reservar
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Móvil: lista apilada */}
              <ul className="border-t-2 border-tinta md:hidden" aria-label="Precios y duración de los servicios de grabación">
                {numbered.map(({ s, number }) => (
                  <li key={s.id} className="border-b border-tinta/20 py-4">
                    <p className="flex gap-3">
                      <span className="font-mono text-sm text-tinta-suave">{number}</span>
                      <span className="text-base font-semibold">{s.nombre}</span>
                    </p>
                    <p className="mt-1 pl-9 text-sm text-tinta-suave">
                      {clean(s.descripcion)}
                      {duration(s.duracion_minutos) ? ` · ${duration(s.duracion_minutos)}` : ""}
                    </p>
                    <div className="mt-3 flex items-center justify-between pl-9">
                      <span className="font-mono text-xl font-bold">{formatServicePrice(s.precio)}</span>
                      <Link
                        href={`/reservas?servicio=${s.id}`}
                        aria-label={`Reservar ${s.nombre}`}
                        className="inline-flex min-h-11 items-center rounded-[2px] bg-tinta px-4 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-hueso"
                      >
                        Reservar
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </>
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
