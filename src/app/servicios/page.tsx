import type { Metadata } from "next";
import Link from "next/link";
import type { ServiceDisplay } from "@/components/ServiceCard";
import { getActiveServices } from "@/app/actions/services";
import { STUDIO_CONTACT } from "@/lib/studio-info";
import { container, sectionY, titleH2, titleSection, btnPrimaryLg, btnOutline } from "@/components/site/styles";
import PageHeader from "@/components/site/PageHeader";
import PriceRows, { cleanDescription, type PriceRow } from "@/components/site/PriceRows";
import MobileBookingBar from "@/components/site/MobileBookingBar";

export const metadata: Metadata = {
  title: "Servicios de Grabación y Producción Musical en Las Palmas | Garage Studios",
  description:
    "Descubre nuestros servicios profesionales de estudio de grabación en Las Palmas: grabación de voz, producción musical, mezcla y masterización, y videoclips de calidad.",
  openGraph: {
    title: "Servicios de Grabación y Producción Musical en Las Palmas | Garage Studios",
    description:
      "Descubre nuestros servicios profesionales de estudio de grabación en Las Palmas: grabación de voz, producción musical, mezcla y masterización, y videoclips de calidad.",
    url: "https://garagestudios.es/servicios",
    siteName: "Garage Studios",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-garage-studios.png",
        width: 1200,
        height: 630,
        alt: "Servicios de Grabación y Producción Musical en Las Palmas - Garage Studios",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicios de Grabación y Producción Musical en Las Palmas | Garage Studios",
    description:
      "Descubre nuestros servicios profesionales de estudio de grabación en Las Palmas: grabación de voz, producción musical, mezcla y masterización, y videoclips de calidad.",
    images: ["/og-garage-studios.png"],
  },
};


// Estática con revalidación horaria; el panel invalida la ruta al editar servicios.
export const revalidate = 3600;

// Definición de categorías: orden y título visual
const CATEGORIES = [
  { key: "Grabación",    label: "Grabación & Producción" },
  { key: "Beats",        label: "Beats / Instrumentales" },
  { key: "Packs Sonido", label: "Packs de Sonido" },
  { key: "Fotografía",   label: "Fotografía" },
  { key: "Videoclips",   label: "Videoclips" },
  { key: "Packs",        label: "Packs Especiales" },
];

const INTRO =
  "Servicios profesionales de grabación de voz e instrumentos, producción musical, creación de beats, mezcla, masterización y videoclips en Las Palmas. Todo lo que tu música necesita.";

const headerActions = (
  <>
    <Link id="servicios-cta" href="/reservas" className={btnPrimaryLg}>
      Reservar sesión
    </Link>
    <a href={STUDIO_CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className={btnOutline}>
      Escribir por WhatsApp
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  </>
);

export default async function ServiciosPage() {
  const dbServices = await getActiveServices();

  // Mapear de la base de datos al formato visual del componente ServiceCard
  const mappedServices: ServiceDisplay[] = dbServices.map(s => ({
    id: s.id,
    name: s.nombre,
    description: s.descripcion,
    price: s.precio + " €",
    duration: s.duracion_minutos ? s.duracion_minutos + " min" : undefined,
    icon: s.icono,
    iconUrl: s.icono_url,
    category: s.categoria,
    subcategory: s.subcategoria,
    isPack: s.es_pack,
  }));

  if (mappedServices.length === 0) {
    return (
      <>
        <PageHeader eyebrow="Catálogo" title="Servicios" intro={INTRO} actions={headerActions} />
        <section aria-labelledby="catalogo-vacio" className="bg-hueso text-tinta">
          <div className={`${container} ${sectionY} pb-28 lg:pb-24`}>
            <h2 id="catalogo-vacio" className={titleH2}>
              Estamos actualizando nuestro catálogo
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-tinta-suave">
              Vuelve pronto para descubrir todos los servicios, packs y promociones que estamos preparando para tu música.
              Mientras tanto, reserva en la{" "}
              <Link href="/reservas" className="font-semibold text-tinta underline underline-offset-4">
                web
              </Link>{" "}
              o escríbenos al{" "}
              <a href={STUDIO_CONTACT.phoneHref} className="font-semibold text-tinta underline underline-offset-4">
                {STUDIO_CONTACT.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </section>
        <MobileBookingBar heroCtaId="servicios-cta" />
      </>
    );
  }

  const getByCategory = (cat: string) =>
    mappedServices.filter(s => s.category === cat);

  return (
    <>
      <PageHeader eyebrow="Catálogo" title="Servicios" intro={INTRO} actions={headerActions} />

      <div className="bg-hueso text-tinta">
        <div className={`${container} ${sectionY} pb-28 lg:pb-24`}>
          {/* Una sección por cada categoría oficial */}
          {CATEGORIES.map(({ key, label }) => {
            const items = getByCategory(key);
            if (items.length === 0) return null;

            // Packs primero, después los servicios individuales
            const packs   = items.filter(s => s.isPack);
            const singles = items.filter(s => !s.isPack);

            let packNumber = 0;
            const rows: PriceRow[] = [...packs, ...singles].map(s => ({
              id: s.id,
              number: s.isPack ? String(++packNumber).padStart(2, "0") : "—",
              name: s.name,
              description: cleanDescription(s.description),
              duration: s.duration ?? null,
              price: s.price,
              reserveHref: `/reservas?servicio=${s.id}`,
            }));

            return (
              <section
                key={key}
                aria-labelledby={`cat-${key.replace(/\s+/g, "-")}`}
                className="grid gap-6 border-t border-tinta/20 py-10 first:border-t-0 first:pt-0 lg:grid-cols-12"
              >
                <div className="@container lg:col-span-4">
                  <h2 id={`cat-${key.replace(/\s+/g, "-")}`} className={titleSection}>
                    {label}
                  </h2>
                </div>
                <div className="lg:col-span-8">
                  <PriceRows
                    rows={rows}
                    caption={`Precios y duración: ${label}`}
                    nameHeader="Servicio"
                    descriptionHeader="Descripción"
                  />
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <MobileBookingBar heroCtaId="servicios-cta" />
    </>
  );
}
