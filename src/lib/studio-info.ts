// ── Datos públicos del estudio ──────────────────────────────
// Una sola fuente para la portada, el pie y el JSON-LD. El horario NO se
// duplica: se deriva de STUDIO_HOURS, la misma tabla que usa el motor de
// reservas (generateTimeSlots).

import { STUDIO_HOURS, formatTime, type DaySchedule } from "@/lib/schedule";

const PHONE_E164 = "+34661652638";

export const STUDIO_CONTACT = {
  phoneDisplay: "661 652 638",
  phoneHref: `tel:${PHONE_E164}`,
  /** WhatsApp del estudio: mismo número que el teléfono publicado. */
  whatsappHref: `https://wa.me/${PHONE_E164.replace(/\D/g, "")}`,
  email: "garagestudioslp@gmail.com",
  street: "C. Drago, 35010",
  city: "Las Palmas de Gran Canaria, Las Palmas",
  mapsUrl: "https://maps.app.goo.gl/heSYXrycMkAFsBoCA",
  /** Derivadas de las coordenadas del JSON-LD (28.1097266, −15.4543178). */
  coordinates: "28°06′N · 15°27′O",
  instagram: { handle: "@gstudios_lp", url: "https://www.instagram.com/gstudios_lp/" },
  tiktok: { handle: "@garage_studios", url: "https://www.tiktok.com/@garage_studios" },
} as const;

// Lunes primero (la tabla STUDIO_HOURS usa 0 = domingo).
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;

const DAY_NAMES: Record<number, { label: string; short: string; schema: string }> = {
  0: { label: "Domingo", short: "Dom", schema: "Sunday" },
  1: { label: "Lunes", short: "L", schema: "Monday" },
  2: { label: "Martes", short: "M", schema: "Tuesday" },
  3: { label: "Miércoles", short: "X", schema: "Wednesday" },
  4: { label: "Jueves", short: "J", schema: "Thursday" },
  5: { label: "Viernes", short: "V", schema: "Friday" },
  6: { label: "Sábado", short: "Sáb", schema: "Saturday" },
};

interface DayGroup {
  days: number[];
  schedule: DaySchedule;
}

/** Agrupa los días consecutivos (de lunes a domingo) que comparten horario. */
function groupOpenDays(): DayGroup[] {
  const groups: DayGroup[] = [];
  for (const day of WEEK_ORDER) {
    const schedule = STUDIO_HOURS[day];
    if (!schedule) continue;
    const last = groups[groups.length - 1];
    const prevDay = last?.days[last.days.length - 1];
    const isConsecutive = prevDay !== undefined && WEEK_ORDER.indexOf(day) === WEEK_ORDER.indexOf(prevDay as (typeof WEEK_ORDER)[number]) + 1;
    if (last && isConsecutive && last.schedule.open === schedule.open && last.schedule.close === schedule.close) {
      last.days.push(day);
    } else {
      groups.push({ days: [day], schedule });
    }
  }
  return groups;
}

export interface OpeningHoursRow {
  label: string;
  short: string;
  open: string;
  close: string;
}

/** Filas del horario para mostrar: "Lunes a viernes · 16:00–22:00". */
export function openingHoursRows(): OpeningHoursRow[] {
  return groupOpenDays().map(({ days, schedule }) => {
    const first = DAY_NAMES[days[0]];
    const last = DAY_NAMES[days[days.length - 1]];
    const multi = days.length > 1;
    return {
      label: multi ? `${first.label} a ${last.label.toLowerCase()}` : first.label,
      short: multi ? `${first.short}–${last.short}` : first.short,
      open: formatTime(schedule.open),
      close: formatTime(schedule.close),
    };
  });
}

/** Horario en una línea: "L–V 16–22 · Sáb 10–00 · Dom 15–22". */
export function openingHoursCompact(): string {
  const hour = (time: string) => (time.endsWith(":00") ? time.slice(0, 2) : time);
  return openingHoursRows()
    .map((row) => `${row.short} ${hour(row.open)}–${hour(row.close)}`)
    .join(" · ");
}

/**
 * `openingHoursSpecification` de schema.org, generado desde STUDIO_HOURS.
 * Un solo día se emite como cadena y varios como lista (igual que el JSON-LD
 * escrito a mano que sustituye).
 */
export function openingHoursJsonLd() {
  return groupOpenDays().map(({ days, schedule }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days.length === 1 ? DAY_NAMES[days[0]].schema : days.map((d) => DAY_NAMES[d].schema),
    opens: formatTime(schedule.open),
    closes: formatTime(schedule.close),
  }));
}
