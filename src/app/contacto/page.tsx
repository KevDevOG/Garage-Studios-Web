import type { Metadata } from "next";
import ContactBlock from "@/components/site/ContactBlock";
import PageHeader from "@/components/site/PageHeader";
import { STUDIO_CONTACT } from "@/lib/studio-info";
import { btnOutline, btnPrimaryLg, container, sectionY } from "@/components/site/styles";

export const metadata: Metadata = {
  alternates: { canonical: "/contacto" },
  title: "Contacto con tu Estudio de Grabación en Las Palmas | Garage Studios",
  description:
    "¿Listo para grabar o producir tus canciones? Contacta con Garage Studios, tu estudio musical en Las Palmas de Gran Canaria. Escríbenos o visítanos hoy mismo.",
  openGraph: {
    title: "Contacto con tu Estudio de Grabación en Las Palmas | Garage Studios",
    description:
      "¿Listo para grabar o producir tus canciones? Contacta con Garage Studios, tu estudio musical en Las Palmas de Gran Canaria. Escríbenos o visítanos hoy mismo.",
    url: "https://garagestudios.es/contacto",
    siteName: "Garage Studios",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-garage-studios.png",
        width: 1200,
        height: 630,
        alt: "Contacto con Garage Studios - Estudio de Grabación en Las Palmas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contacto con tu Estudio de Grabación en Las Palmas | Garage Studios",
    description:
      "¿Listo para grabar o producir tus canciones? Contacta con Garage Studios, tu estudio musical en Las Palmas de Gran Canaria. Escríbenos o visítanos hoy mismo.",
    images: ["/og-garage-studios.png"],
  },
};


export default function ContactoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contacto"
        title="Hablemos de tu sonido"
        intro="¿Listo para trabajar en tus canciones? Cuéntanos tu proyecto y dale a tu música la calidad de un estudio de grabación profesional en Las Palmas de Gran Canaria."
        actions={
          <>
            <a href={STUDIO_CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className={btnPrimaryLg}>
              Escribir por WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
            <a href={STUDIO_CONTACT.phoneHref} className={btnOutline}>
              Llamar
            </a>
          </>
        }
      />
      <section className="bg-card-bg">
        <div className={`${container} ${sectionY}`}>
          <ContactBlock />
        </div>
      </section>
    </>
  );
}
