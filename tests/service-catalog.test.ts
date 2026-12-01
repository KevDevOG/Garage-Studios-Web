import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  groupServicesBySection,
  sectionFor,
  isTimeBased,
  serviceDurationLabel,
  isInformativeExtra,
  extraDescription,
} from "@/lib/service-catalog";
import type { DBService } from "@/app/actions/services";

// Los 16 servicios activos de producción (1-dic-2026): nombre, categoría,
// subcategoría, pack, orden y duración tal como están en la BD.
const RAW: [number, string, string | null, boolean, number, string][] = [
  [1, "Sonido", "Packs Sonido", true, 60, "1 canción + producción"],
  [2, "Sonido", "Packs Sonido", true, 60, "2 canciones + producción"],
  [3, "Sonido", "Packs Sonido", true, 120, "3 canciones + producción"],
  [4, "Grabación", null, false, 60, "Hora extra en pack canción + producción"],
  [5, "Grabación", null, false, 60, "Grabación por hora"],
  [6, "Beats", null, false, 30, "Beat licencia básica"],
  [7, "Sonido", null, true, 1, "Beat licencia premium"],
  [8, "Beats", null, false, 30, "Beat licencia exclusiva"],
  [9, "Fotografía y vídeo", null, true, 60, "Sesión de fotos 1 hora"],
  [10, "Fotografía", null, false, 120, "Sesión de fotos 2 horas"],
  [12, "Fotografía", null, false, 30, "Edición de fotografía"],
  [13, "Videoclips", null, false, 60, "Grabación de videoclip"],
  [14, "Videoclips", null, false, 120, "Edición de videoclip"],
  [15, "Fotografía y vídeo", null, true, 60, "Pack grabación + edición de videoclip 1h"],
  [999, "Sonido", null, false, 60, "Producción (mezcla + masterización)"],
  [999, "Sonido", null, false, 360, "EVENTO"],
];

const SERVICES: DBService[] = RAW.map(([orden, categoria, subcategoria, es_pack, duracion_minutos, nombre]) => ({
  id: `id-${nombre}`,
  nombre,
  descripcion: "",
  precio: 10,
  duracion_minutos,
  categoria,
  subcategoria,
  icono: "",
  icono_url: null,
  es_pack,
  orden,
}));

const byName = (n: string) => SERVICES.find((s) => s.nombre === n)!;

describe("groupServicesBySection", () => {
  const groups = groupServicesBySection(SERVICES);

  it("muestra todos los servicios activos, sin perder ninguno", () => {
    const shown = groups.flatMap((g) => g.services.map((s) => s.nombre));
    assert.equal(shown.length, SERVICES.length);
    assert.deepEqual([...shown].sort(), SERVICES.map((s) => s.nombre).sort());
  });

  it("ordena las secciones: grabación, beats, fotografía, videoclips y otros", () => {
    assert.deepEqual(
      groups.map((g) => g.section.id),
      ["grabacion", "beats", "fotografia", "videoclips", "otros"],
    );
  });

  it("pone primero los packs de 1, 2 y 3 canciones en grabación y producción", () => {
    const grabacion = groups[0].services.map((s) => s.nombre);
    assert.deepEqual(grabacion.slice(0, 3), [
      "1 canción + producción",
      "2 canciones + producción",
      "3 canciones + producción",
    ]);
    assert.ok(grabacion.includes("Producción (mezcla + masterización)"));
    assert.ok(grabacion.includes("EVENTO"));
  });

  it("lleva a «Otros servicios» las categorías sin sección (p. ej. «Fotografía y vídeo»)", () => {
    const otros = groups.find((g) => g.section.id === "otros")!;
    assert.equal(otros.section.label, "Otros servicios");
    assert.deepEqual(otros.services.map((s) => s.nombre), [
      "Sesión de fotos 1 hora",
      "Pack grabación + edición de videoclip 1h",
    ]);
  });

  it("una categoría nueva desconocida no se pierde", () => {
    const nuevo = { ...SERVICES[0], id: "x", nombre: "Masterclass", categoria: "Formación", es_pack: false };
    const g = groupServicesBySection([...SERVICES, nuevo]);
    assert.ok(g.find((x) => x.section.id === "otros")!.services.some((s) => s.nombre === "Masterclass"));
  });

  it("no distingue mayúsculas ni tildes en la categoría", () => {
    assert.equal(sectionFor({ categoria: "fotografia" }).id, "fotografia");
    assert.equal(sectionFor({ categoria: "GRABACIÓN" }).id, "grabacion");
  });

  it("omite las secciones vacías", () => {
    const g = groupServicesBySection([byName("Grabación por hora")]);
    assert.deepEqual(g.map((x) => x.section.id), ["grabacion"]);
  });
});

describe("isTimeBased / serviceDurationLabel", () => {
  it("beats y licencias no son por tiempo", () => {
    for (const n of ["Beat licencia básica", "Beat licencia premium", "Beat licencia exclusiva"]) {
      assert.equal(isTimeBased(byName(n)), false, n);
      assert.equal(serviceDurationLabel(byName(n)), null, n);
    }
  });

  it("la edición sin sesión no es por tiempo", () => {
    assert.equal(isTimeBased(byName("Edición de fotografía")), false);
    assert.equal(isTimeBased(byName("Edición de videoclip")), false);
  });

  it("las sesiones, horas y packs con grabación sí son por tiempo", () => {
    for (const n of [
      "1 canción + producción",
      "Grabación por hora",
      "Hora extra en pack canción + producción",
      "Sesión de fotos 2 horas",
      "Grabación de videoclip",
      "Pack grabación + edición de videoclip 1h",
    ]) {
      assert.equal(isTimeBased(byName(n)), true, n);
    }
    assert.equal(serviceDurationLabel(byName("3 canciones + producción")), "120 min");
  });

  it("sin duración en la BD no muestra minutos", () => {
    assert.equal(serviceDurationLabel({ ...byName("Grabación por hora"), duracion_minutos: 0 }), null);
  });
});

describe("isInformativeExtra", () => {
  it("solo la edición de fotografía es un extra informativo", () => {
    assert.deepEqual(SERVICES.filter(isInformativeExtra).map((s) => s.nombre), ["Edición de fotografía"]);
  });

  it("describe el extra igual en todas las páginas", () => {
    assert.equal(extraDescription({ descripcion: "Retoque." }), "Extra disponible. Retoque.");
  });
});
