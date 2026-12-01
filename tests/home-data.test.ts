import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  STUDIO_CONTACT,
  openingHoursRows,
  openingHoursCompact,
  openingHoursJsonLd,
} from "@/lib/studio-info";
import {
  SESSION_SHEET_NAMES,
  VISUALS_TEASER_NAMES,
  HOURLY_SERVICE_NAME,
  selectByNames,
  selectSessionSheet,
  findServiceByName,
  minPriceInCategory,
  formatServicePrice,
} from "@/lib/home-catalog";
import type { DBService } from "@/app/actions/services";

function service(partial: Partial<DBService> & { nombre: string }): DBService {
  return {
    id: partial.id ?? `id-${partial.nombre}`,
    descripcion: "",
    precio: 0,
    duracion_minutos: 60,
    categoria: "Grabación",
    subcategoria: null,
    icono: "",
    icono_url: null,
    es_pack: false,
    orden: 0,
    ...partial,
  };
}

describe("studio-info: contacto", () => {
  it("WhatsApp usa el mismo teléfono publicado", () => {
    const digits = STUDIO_CONTACT.phoneHref.replace(/\D/g, "");
    assert.equal(STUDIO_CONTACT.whatsappHref, `https://wa.me/${digits}`);
    assert.equal(STUDIO_CONTACT.phoneHref, "tel:+34661652638");
  });
});

describe("studio-info: horario derivado de STUDIO_HOURS", () => {
  it("agrupa los días consecutivos con el mismo horario", () => {
    assert.deepEqual(openingHoursRows(), [
      { label: "Lunes a viernes", short: "L–V", open: "16:00", close: "22:00" },
      { label: "Sábado", short: "Sáb", open: "10:00", close: "00:00" },
      { label: "Domingo", short: "Dom", open: "15:00", close: "22:00" },
    ]);
  });

  it("resume el horario en una línea compacta", () => {
    assert.equal(openingHoursCompact(), "L–V 16–22 · Sáb 10–00 · Dom 15–22");
  });

  it("genera exactamente el mismo JSON-LD de horario que estaba escrito a mano en layout.tsx", () => {
    // Literal anterior (commit 28dc144): no debe cambiar para los buscadores.
    const previous = [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "16:00",
        closes: "22:00",
      },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "00:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "15:00", closes: "22:00" },
    ];
    assert.deepEqual(openingHoursJsonLd(), previous);
    assert.equal(JSON.stringify(openingHoursJsonLd()), JSON.stringify(previous));
  });
});

describe("home-catalog: hoja de sesión", () => {
  const catalog = [
    service({ nombre: "Licencia básica", categoria: "Beats", precio: 30 }),
    service({ nombre: "Hora extra en pack canción + producción", precio: 10 }),
    service({ nombre: "3 canciones + producción", precio: 150, duracion_minutos: 120, es_pack: true }),
    service({ nombre: "Grabación por hora", precio: "20" }),
    service({ nombre: "1 canción + producción", precio: 58, es_pack: true }),
    service({ nombre: "Licencia premium", categoria: "Beats", precio: 50 }),
  ];

  it("ordena las filas según la hoja, no según la BD, y omite las que faltan", () => {
    const rows = selectSessionSheet(catalog);
    assert.deepEqual(
      rows.map((r) => r.nombre),
      [
        "1 canción + producción",
        "3 canciones + producción",
        "Grabación por hora",
        "Hora extra en pack canción + producción",
      ],
    );
    assert.equal(SESSION_SHEET_NAMES.length, 5);
  });

  it("selecciona los servicios de Visuals en el orden de la portada", () => {
    const visuals = [
      service({ nombre: "Edición de videoclip", categoria: "Videoclips", precio: 75 }),
      service({ nombre: "Sesión de fotos 1 hora", categoria: "Fotografía", precio: 30 }),
      service({ nombre: "Sesión de fotos 2 horas", categoria: "Fotografía", precio: 50 }),
      service({ nombre: "Grabación de videoclip", categoria: "Videoclips", precio: 90 }),
    ];
    assert.deepEqual(
      selectByNames(visuals, VISUALS_TEASER_NAMES).map((s) => s.nombre),
      ["Sesión de fotos 2 horas", "Grabación de videoclip", "Edición de videoclip"],
    );
    assert.deepEqual(selectByNames([], VISUALS_TEASER_NAMES), []);
  });

  it("los nombres de la portada coinciden con los del catálogo de servicios (migración 009)", () => {
    // Si se renombra un servicio en el panel, su fila desaparece de la portada:
    // esta prueba deja constancia de los nombres de los que depende.
    const catalogNames = [
      "1 canción + producción",
      "2 canciones + producción",
      "3 canciones + producción",
      "Grabación por hora",
      "Hora extra en pack canción + producción",
      "Sesión de fotos 2 horas",
      "Grabación de videoclip",
      "Edición de videoclip",
    ];
    for (const name of [...SESSION_SHEET_NAMES, ...VISUALS_TEASER_NAMES, HOURLY_SERVICE_NAME]) {
      assert.ok(catalogNames.includes(name), `nombre desconocido: ${name}`);
    }
  });

  it("encuentra servicios por nombre exacto", () => {
    assert.equal(findServiceByName(catalog, "Grabación por hora")?.precio, "20");
    assert.equal(findServiceByName(catalog, "No existe"), undefined);
  });

  it("calcula el precio mínimo de una categoría (precios en texto o número)", () => {
    assert.equal(minPriceInCategory(catalog, "Beats"), 30);
    assert.equal(minPriceInCategory(catalog, "Fotografía"), null);
  });

  it("formatea precios sin céntimos y con céntimos cuando los hay", () => {
    // Intl separa el símbolo con un espacio de no separación (no se parte la línea).
    const plain = (s: string) => s.replace(/ /g, " ");
    assert.equal(plain(formatServicePrice(58)), "58 €");
    assert.equal(plain(formatServicePrice("20")), "20 €");
    assert.equal(plain(formatServicePrice("12.5")), "12,50 €");
    assert.equal(formatServicePrice("abc"), "—");
  });
});
