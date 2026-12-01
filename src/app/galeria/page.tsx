import type { Metadata } from "next";
import Link from "next/link";
import GalleryCard from "@/components/GalleryCard";
import PageHeader from "@/components/site/PageHeader";
import MobileBookingBar from "@/components/site/MobileBookingBar";
import { btnOutline, btnPrimary, btnPrimaryLg, caption, container, eyebrow, sectionY } from "@/components/site/styles";
import { getPublicGalleryImages } from "@/app/actions/gallery-public";

export const metadata: Metadata = {
  title: "Galería del Estudio de Grabación en Las Palmas | Garage Studios",
  description:
    "Explora Garage Studios por dentro: sala de grabación, equipamiento profesional y el ambiente donde grabamos en Las Palmas de Gran Canaria.",
  alternates: { canonical: "/galeria" },
  openGraph: {
    title: "Galería del Estudio | Garage Studios",
    description:
      "Explora Garage Studios por dentro: sala de grabación, equipamiento profesional y el ambiente donde grabamos en Las Palmas de Gran Canaria.",
    url: "https://garagestudios.es/galeria",
    siteName: "Garage Studios",
    locale: "es_ES",
    type: "website",
    images: [{ url: "/og-garage-studios.png", width: 1200, height: 630, alt: "Garage Studios" }],
  },
};

// Página estática con revalidación cada hora; las subidas desde el panel
// llaman a revalidatePath("/galeria").
export const revalidate = 3600;

export default async function GaleriaPage() {
  const imagenes = await getPublicGalleryImages();

  return (
    <div className="bg-[#050505]">
      <PageHeader
        eyebrow="El estudio"
        title="Nuestro estudio"
        intro="Un vistazo al equipo, la técnica y la atmósfera donde el talento local se transforma en sonido profesional."
        actions={
          <Link id="galeria-cta" href="/reservas" className={btnPrimaryLg}>
            Reservar sesión
          </Link>
        }
      />

      <section aria-label="Fotos del estudio" className={`${container} ${sectionY}`}>
        {imagenes.length === 0 ? (
          <div className="border-t border-filete py-12">
            <p className={`${caption} text-muted`}>Estamos preparando nuestra galería. ¡Vuelve pronto!</p>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {imagenes.map((item, idx) => (
              <GalleryCard key={item.id} item={item} preload={idx === 0} />
            ))}
          </div>
        )}
      </section>

      <section aria-label="Reservar" className="border-t border-filete pb-24 lg:pb-0">
        <div className={`${container} flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between lg:py-16`}>
          <p className={`${eyebrow} text-muted`}>¿Te gusta lo que ves?</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/reservas" className={btnPrimary}>
              Reservar sesión
            </Link>
            <Link href="/servicios" className={btnOutline}>
              Ver servicios
            </Link>
          </div>
        </div>
      </section>

      <MobileBookingBar heroCtaId="galeria-cta" />
    </div>
  );
}
