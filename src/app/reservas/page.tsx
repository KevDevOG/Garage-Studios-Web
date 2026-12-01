import type { Metadata } from "next";
import { Suspense } from "react";
import ReservationForm from "@/components/ReservationForm";
import { getActiveServices } from "@/app/actions/services";
import PageHeader from "@/components/site/PageHeader";
import { STUDIO_CONTACT } from "@/lib/studio-info";
import { container, dataLabel, eyebrow, sectionY } from "@/components/site/styles";

const STEPS = [
  "Rellena el formulario con tus datos y el servicio que necesitas.",
  "Nuestro equipo revisará tu solicitud y comprobará disponibilidad.",
  "Te contactaremos para confirmar la reserva y acordar los detalles.",
  "¡Ven al estudio y disfruta de la sesión!",
];

export const metadata: Metadata = {
  alternates: { canonical: "/reservas" },
  title: "Reservas y Sesiones en el Estudio de Grabación | Garage Studios",
  description:
    "Reserva tu sesión de grabación, producción musical, o mezcla y masterización en Las Palmas online. Elige tu fecha y hora en Garage Studios.",
  openGraph: {
    title: "Reservas y Sesiones en el Estudio de Grabación | Garage Studios",
    description:
      "Reserva tu sesión de grabación, producción musical, o mezcla y masterización en Las Palmas online. Elige tu fecha y hora en Garage Studios.",
    url: "https://garagestudios.es/reservas",
    siteName: "Garage Studios",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-garage-studios.png",
        width: 1200,
        height: 630,
        alt: "Reservas y Sesiones en Garage Studios - Estudio de Grabación en Las Palmas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reservas y Sesiones en el Estudio de Grabación | Garage Studios",
    description:
      "Reserva tu sesión de grabación, producción musical, o mezcla y masterización en Las Palmas online. Elige tu fecha y hora en Garage Studios.",
    images: ["/og-garage-studios.png"],
  },
};


// El catálogo del selector es estático con revalidación horaria; la
// disponibilidad real se consulta en cliente mediante getAvailableSlots.
export const revalidate = 3600;

export default async function ReservasPage() {
  const servicesList = await getActiveServices();

  return (
    <>
      <PageHeader
        eyebrow="Reservas"
        title="Tu próxima sesión"
        intro="Reserva tu sesión en nuestro estudio musical de Las Palmas. Elige tu servicio y nos pondremos en contacto contigo para coordinar y planificar tu grabación."
      />
      <section>
        <div className={`${container} ${sectionY}`}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              {/* Formulario con Suspense para useSearchParams. El aviso de carga
                  reserva el alto del formulario (908–1015 px medidos) para que el
                  lateral no salte al hidratarse (CLS en móvil). */}
              <Suspense
                fallback={<div className="min-h-[960px] text-center text-muted sm:min-h-[900px]">Cargando formulario...</div>}
              >
                <ReservationForm servicesList={servicesList} />
              </Suspense>
            </div>

            <aside className="lg:col-span-5">
              <div className="bg-hueso p-6 text-tinta sm:p-8 lg:sticky lg:top-24">
                <h2 className={`${eyebrow} text-tinta-suave`}>¿Cómo funciona?</h2>
                <ol className="mt-5 border-t-2 border-tinta">
                  {STEPS.map((step, i) => (
                    <li key={step} className="flex gap-4 border-b border-tinta/20 py-4">
                      <span className="font-mono text-sm font-bold text-tinta" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed text-tinta-suave">{step}</span>
                    </li>
                  ))}
                </ol>
                <dl className="mt-6 space-y-3">
                  <div>
                    <dt className={`${dataLabel} text-tinta-suave`}>Teléfono</dt>
                    <dd>
                      <a href={STUDIO_CONTACT.phoneHref} className="inline-flex min-h-11 items-center font-mono text-sm text-tinta underline underline-offset-4 hover:no-underline">
                        {STUDIO_CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className={`${dataLabel} text-tinta-suave`}>WhatsApp</dt>
                    <dd>
                      <a
                        href={STUDIO_CONTACT.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center font-mono text-sm text-tinta underline underline-offset-4 hover:no-underline"
                      >
                        {STUDIO_CONTACT.phoneDisplay}
                        <span className="sr-only"> (se abre en otra pestaña)</span>
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
