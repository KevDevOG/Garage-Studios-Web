import type { Metadata } from "next";
import Link from "next/link";
import { getActiveServices } from "@/app/actions/services";
import { extraDescription, groupServicesBySection, isInformativeExtra, serviceDurationLabel } from "@/lib/service-catalog";
import { formatServicePrice } from "@/lib/home-catalog";
import { STUDIO_CONTACT } from "@/lib/studio-info";
import { container, sectionY, titleH2, titleSection, btnPrimaryLg, btnOutline } from "@/components/site/styles";
import PageHeader from "@/components/site/PageHeader";
import PriceRows, { cleanDescription, type PriceRow } from "@/components/site/PriceRows";
import MobileBookingBar from "@/components/site/MobileBookingBar";

export const metadata: Metadata = {
  alternates: { canonical: "/servicios" },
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

  if (dbServices.length === 0) {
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

  // Todos los servicios activos, agrupados por sección (src/lib/service-catalog.ts):
  // las categorías sin sección propia van a «Otros servicios».
  const groups = groupServicesBySection(dbServices);

  return (
    <>
      <PageHeader eyebrow="Catálogo" title="Servicios" intro={INTRO} actions={headerActions} />

      <div className="bg-hueso text-tinta">
        <div className={`${container} ${sectionY} pb-28 lg:pb-24`}>
          {groups.map(({ section, services }) => {
            const rows: PriceRow[] = services.map((s) => {
              // Los extras informativos (edición de fotografía) se ven igual que en
              // /visuals: «Extra disponible…» y sin botón de reserva propio.
              const extra = isInformativeExtra(s);
              return {
                id: s.id,
                name: s.nombre,
                description: cleanDescription(extra ? extraDescription(s) : s.descripcion),
                duration: serviceDurationLabel(s),
                price: formatServicePrice(s.precio),
                reserveHref: extra ? null : `/reservas?servicio=${s.id}`,
              };
            });
            const label = section.label;

            return (
              <section
                key={section.id}
                aria-labelledby={`cat-${section.id}`}
                className="grid gap-6 border-t border-tinta/20 py-10 first:border-t-0 first:pt-0 lg:grid-cols-12"
              >
                <div className="@container lg:col-span-4">
                  <h2 id={`cat-${section.id}`} className={titleSection}>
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
