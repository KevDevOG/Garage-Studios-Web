import type { Metadata } from "next";
import { getActiveServices } from "@/app/actions/services";
import {
  HOURLY_SERVICE_NAME,
  VISUALS_TEASER_NAMES,
  findServiceByName,
  formatServicePrice,
  minPriceInCategory,
  selectByNames,
  selectSessionSheet,
} from "@/lib/home-catalog";
import ScheduleStrip from "@/components/home/ScheduleStrip";
import HomeHero from "@/components/home/HomeHero";
import SessionSheet from "@/components/home/SessionSheet";
import ProductionsSection from "@/components/home/ProductionsSection";
import StudioRoom from "@/components/home/StudioRoom";
import VisualsTeaser from "@/components/home/VisualsTeaser";
import FAQ from "@/components/FAQ";
import HomeContact from "@/components/home/HomeContact";
import MobileBookingBar from "@/components/home/MobileBookingBar";

export const metadata: Metadata = {
  title: "Estudio de Grabación y Producción Musical en Las Palmas | Garage Studios",
  description:
    "Garage Studios: tu estudio musical en Las Palmas de Gran Canaria. Grabación profesional, producción musical, mezcla y masterización, y videoclips de alta calidad.",
  openGraph: {
    title: "Estudio de Grabación y Producción Musical en Las Palmas | Garage Studios",
    description:
      "Garage Studios: tu estudio musical en Las Palmas de Gran Canaria. Grabación profesional, producción musical, mezcla y masterización, y videoclips de alta calidad.",
    url: "https://garagestudios.es",
    siteName: "Garage Studios",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-garage-studios.png",
        width: 1200,
        height: 630,
        alt: "Garage Studios - Estudio de Grabación en Las Palmas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Estudio de Grabación y Producción Musical en Las Palmas | Garage Studios",
    description:
      "Garage Studios: tu estudio musical en Las Palmas de Gran Canaria. Grabación profesional, producción musical, mezcla y masterización, y videoclips de alta calidad.",
    images: ["/og-garage-studios.png"],
  },
};

// Página estática con revalidación cada hora (ISR). Las lecturas no usan
// cookies, así que Next puede prerenderizarla; el panel admin la invalida
// con revalidatePath("/") al cambiar servicios.
export const revalidate = 3600;

const HERO_CTA_ID = "hero-cta";

/**
 * Portada «Sesión en curso» (docs/DESIGN-portada.md): horario, hero, hoja de
 * precios, producciones, el cuarto, Garage Visuals, preguntas y contacto.
 */
export default async function HomePage() {
  const services = await getActiveServices();

  const hourly = findServiceByName(services, HOURLY_SERVICE_NAME);
  const hourlyPrice = hourly ? formatServicePrice(hourly.precio) : null;
  const beatsMin = minPriceInCategory(services, "Beats");

  return (
    <>
      <ScheduleStrip />
      <HomeHero ctaId={HERO_CTA_ID} hourlyPrice={hourlyPrice} />
      <SessionSheet rows={selectSessionSheet(services)} beatsFrom={beatsMin !== null ? formatServicePrice(beatsMin) : null} />
      <ProductionsSection />
      <StudioRoom />
      <VisualsTeaser rows={selectByNames(services, VISUALS_TEASER_NAMES)} />
      <FAQ />
      <HomeContact />
      <MobileBookingBar heroCtaId={HERO_CTA_ID} hourlyPrice={hourlyPrice} />
    </>
  );
}
