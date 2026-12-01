import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  STUDIO_CONTACT,
  openingHoursRows,
  openingHoursCompact,
  openingHoursJsonLd,
} from "@/lib/studio-info";
import {
  HOME_SERVICE_IDS,
  selectByIds,
  selectSessionSheet,
  selectVisualsTeaser,
  findServiceById,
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

describe("home-catalog: selección por id (no por nombre)", () => {
  const ids = HOME_SERVICE_IDS;
  // Ids reales de producción; el orden de la BD es distinto al de la hoja.
  const catalog = [
    service({ id: "beats-1", nombre: "Beat licencia básica", categoria: "Beats", precio: 30 }),
    service({ id: ids.extraHour, nombre: "Hora extra en pack canción + producción", precio: 10 }),
    service({ id: ids.pack3, nombre: "3 canciones + producción", precio: 150, duracion_minutos: 120, es_pack: true }),
    service({ id: ids.hourly, nombre: "Grabación por hora", precio: "20" }),
    service({ id: ids.pack1, nombre: "1 canción + producción", precio: 58, es_pack: true }),
    service({ id: "beats-2", nombre: "Beat licencia exclusiva", categoria: "Beats", precio: 80 }),
    service({ id: ids.videoEdit, nombre: "Edición de videoclip", categoria: "Videoclips", precio: 75 }),
    service({ id: ids.photos2h, nombre: "Sesión de fotos 2 horas", categoria: "Fotografía", precio: 50 }),
    service({ id: ids.videoShoot, nombre: "Grabación de videoclip", categoria: "Videoclips", precio: 90 }),
  ];

  it("ordena las filas de la hoja según la portada y omite las que no están activas", () => {
    assert.deepEqual(
      selectSessionSheet(catalog).map((r) => r.id),
      [ids.pack1, ids.pack3, ids.hourly, ids.extraHour],
    );
  });

  it("renombrar un servicio en el panel NO hace desaparecer su fila (hoja, Visuals y precio por hora)", () => {
    const renamed = catalog.map((s) => ({ ...s, nombre: `${s.nombre} (nuevo nombre)` }));
    const sheet = selectSessionSheet(renamed);
    assert.equal(sheet.length, 4);
    assert.ok(sheet.every((s) => s.nombre.endsWith("(nuevo nombre)")), "debe mostrar el nombre nuevo");

    const visuals = selectVisualsTeaser(renamed);
    assert.deepEqual(visuals.map((s) => s.id), [ids.photos2h, ids.videoShoot, ids.videoEdit]);

    assert.equal(findServiceById(renamed, ids.hourly)?.precio, "20");
  });

  it("selecciona los servicios de Visuals en el orden de la portada", () => {
    assert.deepEqual(
      selectVisualsTeaser(catalog).map((s) => s.nombre),
      ["Sesión de fotos 2 horas", "Grabación de videoclip", "Edición de videoclip"],
    );
    assert.deepEqual(selectVisualsTeaser([]), []);
  });

  it("los ids configurados son UUID distintos", () => {
    const all = Object.values(ids);
    assert.equal(new Set(all).size, all.length);
    for (const id of all) assert.match(id, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });

  it("selectByIds ignora ids desconocidos y conserva el orden pedido", () => {
    assert.deepEqual(
      selectByIds(catalog, [ids.hourly, "no-existe", ids.pack1]).map((s) => s.id),
      [ids.hourly, ids.pack1],
    );
  });

  it("encuentra servicios por id", () => {
    assert.equal(findServiceById(catalog, ids.hourly)?.nombre, "Grabación por hora");
    assert.equal(findServiceById(catalog, "no-existe"), undefined);
  });

  it("calcula el precio mínimo de una categoría (precios en texto o número)", () => {
    assert.equal(minPriceInCategory(catalog, "Beats"), 30);
    assert.equal(minPriceInCategory(catalog, "Fotografía"), 50);
    assert.equal(minPriceInCategory(catalog, "Categoría inexistente"), null);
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
