// ── Selección del catálogo para la portada ──────────────────
// Los precios y las duraciones salen SIEMPRE de la BD (getActiveServices);
// aquí solo se decide qué servicios aparecen y en qué orden.

import type { DBService } from "@/app/actions/services";

/**
 * Filas de la "hoja de sesión", en el orden en que se muestran.
 *
 * PENDIENTE DE CONFIRMAR (propietario): la duración en BD de
 * "2 canciones + producción" (60 min) frente a "3 canciones + producción"
 * (120 min). Se muestran tal cual están en la BD; no se corrigen aquí.
 */
export const SESSION_SHEET_NAMES = [
  "1 canción + producción",
  "2 canciones + producción",
  "3 canciones + producción",
  "Grabación por hora",
  "Hora extra en pack canción + producción",
] as const;

/** Servicio de referencia para el "desde X €/h" del hero y la barra móvil. */
export const HOURLY_SERVICE_NAME = "Grabación por hora";

/** Servicios de Garage Visuals que se citan en la portada. */
export const VISUALS_TEASER_NAMES = [
  "Sesión de fotos 2 horas",
  "Grabación de videoclip",
  "Edición de videoclip",
] as const;

export function findServiceByName(services: DBService[], name: string): DBService | undefined {
  return services.find((s) => s.nombre === name);
}

/** Servicios de la hoja de sesión presentes en la BD, en el orden de la hoja. */
export function selectSessionSheet(services: DBService[]): DBService[] {
  return SESSION_SHEET_NAMES.map((name) => findServiceByName(services, name)).filter(
    (s): s is DBService => s !== undefined,
  );
}

export function selectByNames(services: DBService[], names: readonly string[]): DBService[] {
  return names.map((name) => findServiceByName(services, name)).filter((s): s is DBService => s !== undefined);
}

function toNumber(value: number | string): number | null {
  const n = typeof value === "number" ? value : Number(String(value).replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

/** Precio más bajo de una categoría ("Beats desde 30 €"), o null si no hay. */
export function minPriceInCategory(services: DBService[], categoria: string): number | null {
  const prices = services
    .filter((s) => s.categoria === categoria)
    .map((s) => toNumber(s.precio))
    .filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}

const EUR_INT = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const EUR_DEC = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });

/** "58 €"; con céntimos solo si los hay ("12,50 €"); "—" si no es un número. */
export function formatServicePrice(value: number | string): string {
  const n = toNumber(value);
  if (n === null) return "—";
  return Number.isInteger(n) ? EUR_INT.format(n) : EUR_DEC.format(n);
}
