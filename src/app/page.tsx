import type { Metadata } from "next";
import { Big_Shoulders } from "next/font/google";
import { getActiveServices } from "@/app/actions/services";
import {
  HOME_SERVICE_IDS,
  findServiceById,
  formatServicePrice,
  minPriceInCategory,
  selectSessionSheet,
  selectVisualsTeaser,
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

// Titulares condensados. Solo los usa la portada: declarada aquí, next/font
// la precarga únicamente en "/" (la utilidad font-display la toma de
// --font-gs-display, que se define en el contenedor de abajo).
const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-gs-display",
  display: "swap",
  // Next no tiene métricas de sustitución para Big Shoulders: respaldo
  // condensado del sistema para que el cambio de fuente apenas mueva el texto.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "Bahnschrift", "Impact", "sans-serif"],
});

/**
 * Portada «Sesión en curso» (docs/DESIGN-portada.md): horario, hero, hoja de
 * precios, producciones, el cuarto, Garage Visuals, preguntas y contacto.
 */
export default async function HomePage() {
  const services = await getActiveServices();

  const hourly = findServiceById(services, HOME_SERVICE_IDS.hourly);
  const hourlyPrice = hourly ? formatServicePrice(hourly.precio) : null;
  const beatsMin = minPriceInCategory(services, "Beats");

  return (
    <div className={bigShoulders.variable}>
      <ScheduleStrip />
      <HomeHero ctaId={HERO_CTA_ID} hourlyPrice={hourlyPrice} />
      <SessionSheet rows={selectSessionSheet(services)} beatsFrom={beatsMin !== null ? formatServicePrice(beatsMin) : null} />
      <ProductionsSection />
      <StudioRoom />
      <VisualsTeaser rows={selectVisualsTeaser(services)} />
      <FAQ />
      <HomeContact />
      <MobileBookingBar heroCtaId={HERO_CTA_ID} hourlyPrice={hourlyPrice} />
    </div>
  );
}
