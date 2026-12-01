import type { ReactNode } from "react";
import { STUDIO_CONTACT } from "@/lib/studio-info";

interface FAQItem {
  question: string;
  answer: ReactNode;
}

const inlineLink = "font-semibold text-hueso underline underline-offset-4 hover:text-accent";

const FAQS: FAQItem[] = [
  {
    question: "¿Cómo puedo reservar una sesión?",
    answer: (
      <>
        Es muy sencillo. Puedes usar el formulario de reserva en esta web,{" "}
        <a href={STUDIO_CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className={inlineLink}>
          escribirnos por WhatsApp al {STUDIO_CONTACT.phoneDisplay}
          <span className="sr-only"> (se abre en otra pestaña)</span>
        </a>{" "}
        o enviarnos un mensaje directo por Instagram. Una vez recibamos tu solicitud, revisaremos la disponibilidad del
        estudio y te confirmaremos la fecha y hora lo antes posible.
      </>
    ),
  },
  {
    question: "¿Tengo que pagar antes de ir al estudio?",
    answer: "Generalmente solicitamos una pequeña señal para bloquear la fecha en el calendario. El resto del pago se realiza el día de la sesión. Aceptamos pagos en efectivo, Bizum o transferencia bancaria."
  },
  {
    question: "¿Cuánto dura una sesión de grabación?",
    answer: "Depende del servicio contratado. Las sesiones individuales suelen tener una duración mínima recomendada de 1 o 2 horas para asegurar que sacamos el máximo partido a tu voz o instrumento. En el catálogo de servicios puedes ver las duraciones estimadas de cada pack."
  },
  {
    question: "¿Puedo llevar mi propia instrumental?",
    answer: "¡Por supuesto! Puedes traerla en un pendrive o enviárnosla previamente por email o WeTransfer. Recomendamos que sea en formato .WAV de alta calidad para obtener el mejor resultado final."
  },
  {
    question: "¿Hacéis mezcla y masterización?",
    answer: "Sí, es una de nuestras especialidades. Trabajamos tanto con grabaciones realizadas en nuestro estudio como con pistas externas que nos envíes para mezclar. Buscamos siempre un sonido competitivo y profesional adaptado a los estándares actuales."
  },
  {
    question: "¿También hacéis videoclips y sesiones de fotos?",
    answer: "Así es. A través de nuestra división 'Garage Visuals' ofrecemos servicios integrales de imagen: desde videoclips en 4K hasta contenido estratégico para tus redes sociales y sesiones fotográficas de artista."
  },
  {
    question: "¿Dónde está ubicado el estudio?",
    answer: "Estamos situados en Las Palmas de Gran Canaria, concretamente en C. Drago (35010). Es una ubicación de fácil acceso para que puedas venir cómodamente a trabajar en tu música."
  },
  {
    question: "¿Puedo pedir presupuesto para un proyecto completo?",
    answer: "Claro que sí. Si tienes en mente un EP, un álbum completo o un proyecto audiovisual a medida, contáctanos directamente. Estudiaremos tu caso y te ofreceremos un presupuesto personalizado con un descuento por volumen de trabajo."
  }
];

/**
 * «Antes de venir»: preguntas frecuentes con <details> nativos (funcionan sin
 * JavaScript y con teclado). id="preguntas" es un ancla nueva de la portada.
 */
export default function FAQ() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-title" className="gs-faq scroll-mt-24 border-t border-filete bg-[#050505]">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:py-24">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">Preguntas frecuentes</p>
            <h2 id="preguntas-title" className="mt-3 font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] font-extrabold uppercase text-hueso">
              Antes de venir
            </h2>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="border-t border-filete">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group border-b border-filete">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-semibold text-hueso transition-colors hover:text-accent">
                  <span>{faq.question}</span>
                  <span className="font-mono text-xl text-accent" aria-hidden="true">
                    <span className="gs-faq-sign-closed">+</span>
                    <span className="gs-faq-sign-open">−</span>
                  </span>
                </summary>
                <div className="pb-6 text-base leading-relaxed text-hueso/85">{faq.answer}</div>
              </details>
            ))}
          </div>

          <p className="mt-8 text-sm text-muted">
            ¿No encuentras lo que buscas?{" "}
            <a href="#contacto" className="font-semibold text-accent underline-offset-4 hover:underline">
              Escríbenos directamente
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
