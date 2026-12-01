// ── Catálogo público de servicios: reglas de presentación ───────────────────
// Un solo sitio para decidir, a partir de los datos de la tabla `servicio`:
//  · en qué sección de /servicios aparece cada servicio y en qué orden;
//  · si un servicio se cobra por tiempo (y por tanto si se muestra su duración);
//  · si es un «extra» informativo, que se añade a otra sesión y no se reserva solo.
// Solo lee los datos: no cambia la BD, las reservas ni el formulario.

import type { DBService } from "@/app/actions/services";

type CatalogService = Pick<DBService, "nombre" | "categoria">;

export interface ServiceSection {
  id: string;
  label: string;
  /** Valores de `servicio.categoria` que caen en esta sección. */
  categories: readonly string[];
}

/**
 * Secciones de /servicios, en orden. Una categoría que no aparece aquí no se
 * pierde: va a «Otros servicios» (OTHER_SECTION), que se pinta igual.
 * «Sonido» es la categoría por defecto de la BD para los servicios de audio.
 */
export const SERVICE_SECTIONS: readonly ServiceSection[] = [
  { id: "grabacion", label: "Grabación y producción", categories: ["Grabación", "Sonido", "Packs Sonido"] },
  { id: "beats", label: "Beats / Instrumentales", categories: ["Beats"] },
  { id: "fotografia", label: "Fotografía", categories: ["Fotografía"] },
  { id: "videoclips", label: "Videoclips", categories: ["Videoclips"] },
];

export const OTHER_SECTION: ServiceSection = { id: "otros", label: "Otros servicios", categories: [] };

const norm = (text: string | null | undefined) =>
  (text ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export function sectionFor(service: Pick<DBService, "categoria">): ServiceSection {
  const cat = norm(service.categoria);
  return SERVICE_SECTIONS.find((s) => s.categories.some((c) => norm(c) === cat)) ?? OTHER_SECTION;
}

/**
 * Todos los servicios recibidos, agrupados por sección y en el orden de
 * SERVICE_SECTIONS + «Otros». Dentro de cada sección, los packs primero y
 * después el resto; en ambos casos por el campo `orden` del panel (y por
 * nombre si empatan). Las secciones vacías no se devuelven.
 */
export function groupServicesBySection<T extends DBService>(services: readonly T[]): { section: ServiceSection; services: T[] }[] {
  const order = [...SERVICE_SECTIONS, OTHER_SECTION];
  return order
    .map((section) => ({
      section,
      services: services
        .filter((s) => sectionFor(s).id === section.id)
        .sort(
          (a, b) =>
            Number(b.es_pack) - Number(a.es_pack) ||
            (a.orden ?? 0) - (b.orden ?? 0) ||
            a.nombre.localeCompare(b.nombre, "es"),
        ),
    }))
    .filter((g) => g.services.length > 0);
}

/**
 * ¿Se cobra por tiempo? Criterio único para mostrar u ocultar la duración:
 *  · NO, los beats y licencias (categoría «Beats», o «beat» / «licencia» en el nombre);
 *  · NO, la edición sin sesión («edición» en el nombre sin «grabación» ni «sesión»):
 *    p. ej. «Edición de fotografía» o «Edición de videoclip»;
 *  · SÍ, todo lo demás (sesiones, horas de grabación, packs con grabación…).
 * Mira el nombre y la categoría porque la tabla no tiene un campo para esto.
 */
export function isTimeBased(service: CatalogService): boolean {
  const name = norm(service.nombre);
  if (norm(service.categoria) === "beats") return false;
  if (/\b(beat|beats|licencia)\b/.test(name)) return false;
  if (/\bedicion\b/.test(name) && !/\b(grabacion|sesion)\b/.test(name)) return false;
  return true;
}

/** «60 min», o null si el servicio no es por tiempo o no tiene duración (se muestra «—»). */
export function serviceDurationLabel(service: CatalogService & Pick<DBService, "duracion_minutos">): string | null {
  const minutes = service.duracion_minutos;
  return isTimeBased(service) && minutes && minutes > 0 ? `${minutes} min` : null;
}

/**
 * «Extra» informativo: se añade a otra sesión y no tiene botón de reserva
 * propio (criterio de la revisión de agency-quality). Hoy: la edición de
 * fotografía. La tabla `servicio` no tiene un campo «reservable por sí solo».
 */
export function isInformativeExtra(service: Pick<DBService, "nombre">): boolean {
  const name = norm(service.nombre);
  return /\bedicion\b/.test(name) && /\bfoto/.test(name);
}

/** Descripción de un extra informativo, igual en /servicios y en /visuals. */
export function extraDescription(service: Pick<DBService, "descripcion">): string {
  return `Extra disponible. ${service.descripcion || "Añade edición y procesado digital profesional a tus tomas fotográficas."}`;
}
