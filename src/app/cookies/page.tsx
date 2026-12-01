import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import { container, sectionY } from "@/components/site/styles";

export const metadata: Metadata = {
  alternates: { canonical: "/cookies" },
  title: "Política de Cookies | Garage Studios",
  description: "Información sobre el uso de cookies en Garage Studios.",
};

export default function CookiesPage() {
  return (
    <>
    <PageHeader eyebrow="Legal" title="Política de Cookies" />
    <section className={`${container} ${sectionY}`}>
      <div className="max-w-3xl space-y-10 text-base leading-relaxed text-hueso/85">
        <section className="border-t border-filete pt-8 first:border-t-0 first:pt-0">
          <h2 className="mb-4 font-display text-[1.75rem] leading-none font-extrabold uppercase text-hueso">1. Uso actual de cookies</h2>
          <div className="border border-filete bg-hueso/5 p-6">
            <p className="font-medium text-hueso">
              Actualmente, el sitio web de Garage Studios <strong>NO utiliza cookies propias ni de terceros</strong> para rastrear, analizar ni almacenar información de los usuarios en su navegador.
            </p>
          </div>
        </section>

        <section className="border-t border-filete pt-8 first:border-t-0 first:pt-0">
          <h2 className="mb-4 font-display text-[1.75rem] leading-none font-extrabold uppercase text-hueso">2. ¿Qué son las cookies?</h2>
          <p>
            Una cookie es un pequeño archivo de texto que un sitio web guarda en tu ordenador o dispositivo móvil cuando visitas el sitio. Las cookies se utilizan ampliamente para hacer que los sitios web funcionen, o funcionen de manera más eficiente, así como para proporcionar información a los propietarios del sitio.
          </p>
        </section>

        <section className="border-t border-filete pt-8 first:border-t-0 first:pt-0">
          <h2 className="mb-4 font-display text-[1.75rem] leading-none font-extrabold uppercase text-hueso">3. Actualizaciones futuras</h2>
          <p>
            Si en el futuro Garage Studios implementara herramientas de análisis web, pasarelas de pago o cualquier tecnología que requiera el uso de cookies para su funcionamiento, esta Política será actualizada de inmediato. 
          </p>
          <p className="mt-2">
            En dicho caso, se habilitará un banner de consentimiento explícito para que el Usuario pueda aceptar o rechazar el uso de cookies no esenciales, de conformidad con el Reglamento General de Protección de Datos (RGPD).
          </p>
        </section>
      </div>
    </section>
    </>
  );
}
