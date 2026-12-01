import Link from "next/link";
import { btnInkSm } from "./styles";

/** Fila de la «hoja de sesión»: textos ya formateados para mostrar. */
export interface PriceRow {
  id: string;
  name: string;
  description: string;
  /** «60 min» o null si el servicio no tiene duración. */
  duration: string | null;
  /** «58 €». */
  price: string;
  /** Normalmente /reservas?servicio=<id>. null = fila informativa, sin botón. */
  reserveHref: string | null;
}

/** N.º de fila dentro de su sección: «01», «02»… */
const rowNumber = (index: number) => String(index + 1).padStart(2, "0");

/**
 * Filas de precios sobre papel hueso (dentro de una sección `bg-hueso text-tinta`).
 * En escritorio es una tabla real; en móvil, una lista apilada: la tabla queda
 * oculta con display:none, así que los lectores de pantalla no la oyen dos veces.
 * La usan la portada (SessionSheet), /servicios y /visuals.
 *
 * Rejilla común (table-fixed): las columnas tienen el mismo ancho en todas las
 * tablas del sitio, así quedan alineadas entre secciones y páginas. Los anchos
 * salen de la tabla de la portada: N.º 2,25rem · Duración 4,5rem · Precio
 * 4,5rem · Reserva 5,75rem; el resto, a partes iguales entre nombre y
 * descripción. Las filas se numeran por sección (01, 02…).
 */
export default function PriceRows({
  rows,
  caption,
  nameHeader = "Pack",
  descriptionHeader = "Incluye",
}: {
  rows: PriceRow[];
  caption: string;
  nameHeader?: string;
  descriptionHeader?: string;
}) {
  return (
    <>
      {/* Escritorio: tabla */}
      <table className="hidden w-full table-fixed border-collapse text-left md:table">
        <caption className="sr-only">{caption}</caption>
        <colgroup>
          <col className="w-9" />
          <col />
          <col />
          <col className="w-18" />
          <col className="w-18" />
          <col className="w-23" />
        </colgroup>
        <thead>
          <tr className="border-b-2 border-tinta font-mono text-[11px] uppercase tracking-[0.08em] text-tinta-suave">
            <th scope="col" className="py-3 pr-3 font-medium">N.º</th>
            <th scope="col" className="py-3 pr-3 font-medium">{nameHeader}</th>
            <th scope="col" className="py-3 pr-3 font-medium">{descriptionHeader}</th>
            <th scope="col" className="py-3 pr-3 font-medium">Duración</th>
            <th scope="col" className="py-3 pr-3 text-right font-medium">Precio</th>
            <th scope="col" className="py-3 font-medium"><span className="sr-only">Reserva</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id} className="border-b border-tinta/20 transition-colors duration-100 hover:bg-[#e2dac7]">
              <td className="py-4 pr-3 font-mono text-sm text-tinta-suave">{rowNumber(i)}</td>
              <th scope="row" className="py-4 pr-3 text-base font-semibold">{r.name}</th>
              <td className="py-4 pr-3 text-sm text-tinta-suave">{r.description}</td>
              <td className="py-4 pr-3 font-mono text-sm whitespace-nowrap">{r.duration ?? "—"}</td>
              <td className="py-4 pr-3 text-right font-mono text-xl font-bold whitespace-nowrap">{r.price}</td>
              <td className="py-4 text-right">
                {r.reserveHref && (
                  <Link href={r.reserveHref} aria-label={`Reservar ${r.name}`} className={btnInkSm}>
                    Reservar
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Móvil: lista apilada */}
      <ul className="border-t-2 border-tinta md:hidden" aria-label={caption}>
        {rows.map((r, i) => (
          <li key={r.id} className="border-b border-tinta/20 py-4">
            <p className="flex gap-3">
              <span className="font-mono text-sm text-tinta-suave">{rowNumber(i)}</span>
              <span className="text-base font-semibold">{r.name}</span>
            </p>
            <p className="mt-1 pl-9 text-sm text-tinta-suave">
              {r.description}
              {r.duration ? ` · ${r.duration}` : ""}
            </p>
            <div className="mt-3 flex items-center justify-between pl-9">
              <span className="font-mono text-xl font-bold">{r.price}</span>
              {r.reserveHref && (
                <Link href={r.reserveHref} aria-label={`Reservar ${r.name}`} className={btnInkSm}>
                  Reservar
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Quita el punto final de una descripción de la BD. */
export function cleanDescription(text: string | null | undefined): string {
  return (text ?? "").trim().replace(/\.$/, "");
}

/** «60 min» o null. */
export function formatDuration(minutes: number | null | undefined): string | null {
  return minutes && minutes > 0 ? `${minutes} min` : null;
}
