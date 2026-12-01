import type { Metadata, Viewport } from "next";
import { Archivo, Big_Shoulders, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PublicChrome from "@/components/PublicChrome";
import { Toaster } from "sonner";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { STUDIO_CONTACT, openingHoursJsonLd } from "@/lib/studio-info";

// Sistema tipográfico de la web pública (ver docs/DESIGN-portada.md). Todas
// autoalojadas por next/font (sin peticiones a Google), solo subconjunto latin
// y display: swap (el texto se pinta enseguida con la fuente de respaldo).
// - Archivo: lectura (sustituye a Inter). Variable: un archivo para todos los pesos.
// - JetBrains Mono: datos, etiquetas, precios y pies de foto.
// - Big Shoulders: titulares (h1/h2) de todas las páginas públicas.
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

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

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-gs-mono",
  display: "swap",
  // Solo etiquetas y datos: no compite por la precarga con la fuente del h1.
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://garagestudios.es"),
  title: "Estudio de Grabación y Producción Musical en Las Palmas | Garage Studios",
  applicationName: "Garage Studios",
  alternates: { canonical: "/" },
  description:
    "Garage Studios: tu estudio musical en Las Palmas de Gran Canaria. Grabación profesional, producción musical, mezcla, masterización y videoclips de alta calidad.",
  keywords: [
    "estudio grabacion las palmas",
    "estudio de grabacion las palmas",
    "estudio musical las palmas",
    "produccion musical las palmas",
    "mezcla y masterizacion las palmas",
    "videoclips las palmas",
    "estudio de grabacion gran canaria",
  ],
  openGraph: {
    title: "Estudio de Grabación y Producción Musical en Las Palmas | Garage Studios",
    description:
      "Garage Studios: tu estudio musical en Las Palmas de Gran Canaria. Grabación profesional, producción musical, mezcla, masterización y videoclips de alta calidad.",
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
      "Garage Studios: tu estudio musical en Las Palmas de Gran Canaria. Grabación profesional, producción musical, mezcla, masterización y videoclips de alta calidad.",
    images: ["/og-garage-studios.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicRecordingStudio",
    name: "Garage Studios",
    logo: "https://garagestudios.es/icon-512.png",
    image: "https://garagestudios.es/og-garage-studios.png",
    description: "Estudio de grabación, producción musical, mezcla, masterización y videoclips profesionales en Las Palmas de Gran Canaria.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "C. Drago",
      postalCode: "35010",
      addressLocality: "Las Palmas de Gran Canaria",
      addressRegion: "Las Palmas",
      addressCountry: "ES",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.1097266,
      longitude: -15.4543178
    },
    hasMap: STUDIO_CONTACT.mapsUrl,
    telephone: "+34 661 65 26 38",
    email: STUDIO_CONTACT.email,
    url: "https://garagestudios.es",
    priceRange: "$$",
    // Generado desde STUDIO_HOURS: el mismo horario que usa el motor de reservas.
    openingHoursSpecification: openingHoursJsonLd(),
    sameAs: [STUDIO_CONTACT.instagram.url, STUDIO_CONTACT.tiktok.url],
  };

  return (
    <html
      lang="es"
      className={`${archivo.variable} ${bigShoulders.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <Toaster position="top-right" richColors theme="dark" closeButton />
        {/* La web pública conserva Navbar, <main id="contenido"> y Footer;
            en /admin el marco lo aporta el layout del panel. */}
        <PublicChrome navbar={<Navbar />} footer={<Footer />}>
          {children}
        </PublicChrome>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
