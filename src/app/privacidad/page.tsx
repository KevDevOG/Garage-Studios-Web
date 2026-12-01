import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import { container, sectionY } from "@/components/site/styles";

export const metadata: Metadata = {
  alternates: { canonical: "/privacidad" },
  title: "Política de Privacidad | Garage Studios",
  description: "Información sobre cómo Garage Studios trata tus datos personales.",
};

export default function PrivacidadPage() {
  return (
    <>
    <PageHeader eyebrow="Legal" title="Política de Privacidad" />
    <section className={`${container} ${sectionY}`}>
      <div className="max-w-3xl space-y-10 text-base leading-relaxed text-hueso/85">
        <p>
          Esta Política de Privacidad describe cómo <strong>Garage Studios</strong> (ubicado en Las Palmas de Gran Canaria) recoge, utiliza y protege los datos personales de los usuarios de nuestro sitio web, en cumplimiento con el Reglamento General de Protección de Datos (RGPD) y la LOPDGDD.
        </p>

        <section className="border-t border-filete pt-8">
          <h2 className="mb-4 font-display text-[1.75rem] leading-none font-extrabold uppercase text-hueso">1. Qué datos se recogen</h2>
          <p>
            A través de los formularios de nuestra web (por ejemplo, el formulario de contacto o el de reservas), podemos recopilar datos como:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Nombre y apellidos</li>
            <li>Dirección de correo electrónico</li>
            <li>Número de teléfono</li>
            <li>Información relevante sobre tu proyecto musical (descripciones, enlaces).</li>
          </ul>
        </section>

        <section className="border-t border-filete pt-8">
          <h2 className="mb-4 font-display text-[1.75rem] leading-none font-extrabold uppercase text-hueso">2. Finalidad del tratamiento</h2>
          <p>
            Los datos proporcionados se utilizarán única y exclusivamente para:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Gestionar las reservas de sesiones en nuestro estudio.</li>
            <li>Enviar notificaciones y confirmaciones sobre tus reservas mediante correo electrónico o WhatsApp.</li>
            <li>Responder a consultas o peticiones enviadas mediante el formulario de contacto.</li>
            <li>Coordinar proyectos de grabación y producción audiovisual.</li>
            <li>Mantener un historial interno de atención al cliente para mejorar el servicio ofrecido.</li>
            <li>Seguimiento interno de reservas y preferencias para ofrecer una mejor experiencia personalizada.</li>
          </ul>
        </section>

        <section className="border-t border-filete pt-8">
          <h2 className="mb-4 font-display text-[1.75rem] leading-none font-extrabold uppercase text-hueso">3. Base legal</h2>
          <p>
            La base legal para el tratamiento de tus datos es tu <strong>consentimiento explícito</strong>, que otorgas al marcar la casilla de aceptación y enviar cualquiera de nuestros formularios.
          </p>
        </section>

        <section className="border-t border-filete pt-8">
          <h2 className="mb-4 font-display text-[1.75rem] leading-none font-extrabold uppercase text-hueso">4. Conservación de datos</h2>
          <p>
            Los datos personales proporcionados se conservarán mientras se mantenga la relación comercial o durante los años necesarios para cumplir con las obligaciones legales, y siempre que el Usuario no solicite su supresión. Los datos de contacto pueden conservarse para la gestión de futuras reservas y la atención al cliente, salvo que el usuario solicite expresamente su eliminación.
          </p>
        </section>

        <section className="border-t border-filete pt-8">
          <h2 className="mb-4 font-display text-[1.75rem] leading-none font-extrabold uppercase text-hueso">5. Cesión de datos</h2>
          <p>
            Los datos personales <strong>no se cederán a terceros</strong>, salvo obligación legal o para la prestación de servicios técnicos necesarios para el funcionamiento de la plataforma (como el proveedor de alojamiento web). En ningún caso se utilizarán con fines comerciales externos.
          </p>
        </section>

        <section className="border-t border-filete pt-8">
          <h2 className="mb-4 font-display text-[1.75rem] leading-none font-extrabold uppercase text-hueso">6. Derechos del Usuario</h2>
          <p>
            Como usuario, tienes derecho a acceder, rectificar o solicitar la supresión de tus datos. También puedes solicitar la limitación del tratamiento o la portabilidad de los mismos. Para ejercer estos derechos, puedes enviar un correo electrónico a: <strong className="text-hueso">garagestudioslp@gmail.com</strong> adjuntando una copia de tu documento de identidad e indicando el derecho que deseas ejercer.
          </p>
        </section>
      </div>
    </section>
    </>
  );
}
