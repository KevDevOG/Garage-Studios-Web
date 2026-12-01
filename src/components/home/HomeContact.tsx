import ContactBlock from "@/components/site/ContactBlock";
import { eyebrow, titleH2 } from "@/components/site/styles";

/** Contacto (id="contacto": el FAQ y otras páginas enlazan a /#contacto). */
export default function HomeContact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="scroll-mt-24 border-t border-filete bg-card-bg">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:py-24">
        <p className={`${eyebrow} text-accent`}>Contacto</p>
        <h2 id="contacto-title" className={`mt-3 ${titleH2} text-hueso`}>
          Cuéntanos qué quieres grabar
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-hueso/85">
          Te respondemos en menos de 24 horas con un presupuesto de producción musical, mezcla, masterización o videoclips
          a tu medida.
        </p>

        <ContactBlock />
      </div>
    </section>
  );
}
