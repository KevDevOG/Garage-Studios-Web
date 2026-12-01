// ── Sistema visual compartido de la web pública («Sesión en curso») ──────
// Una sola fuente para las clases repetidas de la portada y las páginas
// interiores (ver docs/DESIGN-portada.md). Antes de añadir un estilo nuevo a
// una página, mira si ya está aquí; si cambias uno, revisa también la portada.

/** Contenedor de 1320 px con márgenes laterales de la retícula. */
export const container = "mx-auto max-w-[1320px] px-4 sm:px-6";

/** Ritmo vertical de una sección. */
export const sectionY = "py-16 lg:py-24";

/** Antetítulo en mono (añadir el color: text-muted, text-accent o text-tinta-suave). */
export const eyebrow = "font-mono text-xs uppercase tracking-[0.08em]";

/** Titular de página (h1 de las páginas interiores). */
export const titleH1 = "font-display text-[clamp(2.75rem,8vw,6rem)] leading-[0.9] font-extrabold uppercase";

/** Titular de sección (h2). */
export const titleH2 = "font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] font-extrabold uppercase";

/** Titular pequeño (h3 de tarjetas o bloques). */
/**
 * Titular de sección que vive en una columna (p. ej. junto a una tabla): el
 * tamaño es el de titleH2 pero nunca más de 14 % del ancho de su contenedor,
 * así la palabra más larga («INSTRUMENTALES», 6,8 em) cabe siempre en la
 * columna. El elemento padre debe llevar la clase `@container`. Si aun así no
 * cupiera (un nombre nuevo más largo), parte la palabra con guion.
 */
export const titleSection =
  "font-display text-[length:min(clamp(2.25rem,6vw,4.5rem),14cqi)] leading-[0.95] font-extrabold uppercase hyphens-auto [overflow-wrap:break-word]";
export const titleH3 = "font-display text-2xl leading-none font-extrabold uppercase sm:text-3xl";

/** Pie de foto y metadatos en mono. */
export const caption = "font-mono text-[11px] uppercase tracking-[0.06em]";

/** Etiqueta de dato (dt, títulos de bloque de contacto…). Añadir el color. */
export const dataLabel = "font-mono text-[11px] font-bold uppercase tracking-[0.08em]";

/** Texto de lectura sobre negro. */
export const bodyOnDark = "text-base leading-relaxed text-hueso/85";

/** Enlace de texto sobre negro. */
export const linkOnDark = "text-hueso underline underline-offset-4 hover:text-accent";

// ── Botones (2 px de radio, mono, mayúsculas; objetivo táctil ≥ 48 px) ──

const btnBase =
  "inline-flex min-h-12 items-center justify-center rounded-[2px] px-6 font-mono text-xs font-bold uppercase tracking-[0.06em] transition-colors";

/** Acción principal: ámbar sobre cualquier fondo. */
export const btnPrimary = `${btnBase} bg-accent text-[#050505] hover:bg-ambar-hover`;

/** Acción principal grande (hero y cabeceras de página). */
export const btnPrimaryLg =
  "inline-flex min-h-[52px] items-center justify-center rounded-[2px] bg-accent px-6 font-mono text-sm font-bold uppercase tracking-[0.04em] text-[#050505] transition-colors hover:bg-ambar-hover active:translate-y-px";

/** Acción secundaria sobre negro: contorno hueso. */
export const btnOutline = `${btnBase} border border-hueso text-hueso hover:bg-hueso hover:text-[#050505]`;

/** Acción sobre papel o fondo claro: tinta. */
export const btnInk = `${btnBase} bg-tinta text-visuals-bg hover:bg-[#2a2a2a]`;

/** Botón compacto de fila de tabla sobre papel. */
export const btnInkSm =
  "inline-flex min-h-11 items-center rounded-[2px] bg-tinta px-4 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-hueso transition-colors hover:bg-[#2a2a2a]";
