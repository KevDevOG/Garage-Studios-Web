// ── Selección del catálogo para la portada ──────────────────
// Los precios, nombres y duraciones salen SIEMPRE de la BD
// (getActiveServices); aquí solo se decide qué servicios aparecen y en qué
// orden. La relación es por id (UUID de la tabla `servicio`), no por nombre:
// renombrar un servicio en el panel no hace desaparecer su fila.

import type { DBService } from "@/app/actions/services";

/**
 * Ids de los servicios que se citan en la portada (proyecto Supabase
 * «garage-studios»; Producción y Preview usan la misma BD).
 *
 * La tabla `servicio` no tiene slug: si un servicio se BORRA y se vuelve a
 * crear, cambia de id y hay que actualizarlo aquí. Renombrarlo o cambiar su
 * precio o duración desde el panel no requiere tocar nada.
 */
export const HOME_SERVICE_IDS = {
  pack1: "54625c18-6fc6-4f22-81af-b76d1bd7a3d6", // 1 canción + producción
  /** PENDIENTE DE CONFIRMAR (propietario): duración en BD de 60 min. */
  pack2: "03058852-a855-4f40-9822-fb74f03bbf47", // 2 canciones + producción
  /** PENDIENTE DE CONFIRMAR (propietario): duración en BD de 120 min. */
  pack3: "7341030a-0167-4d83-a0f4-5d5e09fc06ff", // 3 canciones + producción
  hourly: "d42244d0-71cd-4886-a3fc-2ff53ed4703e", // Grabación por hora («desde X €/h»)
  extraHour: "482fbf2c-899a-44f1-954a-56f697f1548c", // Hora extra en pack canción + producción
  photos2h: "3206adfa-149c-4c0b-95ae-9d41c8d2401f", // Sesión de fotos 2 horas
  videoShoot: "703a07d1-358d-4aec-ba16-b3c2480464b0", // Grabación de videoclip
  videoEdit: "f62554f2-fab2-44cc-9eec-2d6f6b3dfbd2", // Edición de videoclip
} as const;

/** Filas de la «hoja de sesión», en el orden en que se muestran. */
export const SESSION_SHEET_IDS: readonly string[] = [
  HOME_SERVICE_IDS.pack1,
  HOME_SERVICE_IDS.pack2,
  HOME_SERVICE_IDS.pack3,
  HOME_SERVICE_IDS.hourly,
  HOME_SERVICE_IDS.extraHour,
];

/** Servicios de Garage Visuals que se citan en la portada. */
export const VISUALS_TEASER_IDS: readonly string[] = [
  HOME_SERVICE_IDS.photos2h,
  HOME_SERVICE_IDS.videoShoot,
  HOME_SERVICE_IDS.videoEdit,
];

export function findServiceById(services: DBService[], id: string): DBService | undefined {
  return services.find((s) => s.id === id);
}

/** Servicios activos con esos ids, en el orden pedido (los inactivos o borrados no salen). */
export function selectByIds(services: DBService[], ids: readonly string[]): DBService[] {
  return ids.map((id) => findServiceById(services, id)).filter((s): s is DBService => s !== undefined);
}

export function selectSessionSheet(services: DBService[]): DBService[] {
  return selectByIds(services, SESSION_SHEET_IDS);
}

export function selectVisualsTeaser(services: DBService[]): DBService[] {
  return selectByIds(services, VISUALS_TEASER_IDS);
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
